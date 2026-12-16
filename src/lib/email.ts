import { company } from "@/lib/site";
import { oneLine } from "@/lib/sanitize";
import type { EnquiryInput } from "@/lib/enquiry";

export class EmailDeliveryError extends Error {
  constructor(readonly code: "NOT_CONFIGURED" | "SEND_FAILED") {
    super(code);
  }
}

/** True when Resend has everything it needs to deliver an enquiry. */
export function emailConfigured(): boolean {
  return Boolean(process.env.RESEND_API_KEY?.trim() && safeFrom() && practiceInbox());
}

function safeFrom(): string | null {
  const from = process.env.EMAIL_FROM?.trim();
  if (!from || /[\r\n]/.test(from) || from.length > 200) {
    return null;
  }
  return from;
}

function practiceInbox(): string | null {
  const to = oneLine(process.env.CONTACT_TO?.trim() || company.email);
  return /^[^\s@]+@[^\s@]+$/.test(to) ? to : null;
}

function londonStamp(): string {
  return new Intl.DateTimeFormat("en-GB", {
    dateStyle: "full",
    timeStyle: "short",
    timeZone: "Europe/London",
  }).format(new Date());
}

export async function sendEnquiryEmails(
  enquiry: Pick<
    EnquiryInput,
    | "name"
    | "email"
    | "businessName"
    | "businessType"
    | "companyRegistered"
    | "hasAccountant"
    | "helpWith"
    | "message"
    | "updatesOptIn"
  >,
): Promise<{ delivered: true }> {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const from = safeFrom();
  const to = practiceInbox();
  if (!apiKey || !from || !to) {
    throw new EmailDeliveryError("NOT_CONFIGURED");
  }

  const { Resend } = await import("resend");
  const resend = new Resend(apiKey);
  const businessName = enquiry.businessName ? enquiry.businessName : "Not provided";
  const message = enquiry.message ? enquiry.message : "Not provided";

  const notification = await resend.emails.send({
    from,
    to: [to],
    replyTo: enquiry.email,
    subject: `Website enquiry — ${enquiry.businessType}`,
    text: [
      "New website enquiry",
      "",
      `Received: ${londonStamp()}`,
      `Name: ${enquiry.name}`,
      `Email: ${enquiry.email}`,
      `Business name: ${businessName}`,
      `What best describes them: ${enquiry.businessType}`,
      `Limited company registered: ${enquiry.companyRegistered}`,
      `Already has an accountant: ${enquiry.hasAccountant}`,
      `Wants tax tips and updates: ${enquiry.updatesOptIn ? "Yes please" : "No"}`,
      "",
      "Looking for help with:",
      enquiry.helpWith,
      "",
      "Anything else:",
      message,
      "",
      "Reply to this message to reach the sender.",
    ].join("\n"),
  });

  if (notification.error) {
    console.error("enquiry_email_failed");
    throw new EmailDeliveryError("SEND_FAILED");
  }

  if (process.env.SEND_AUTOREPLY === "true") {
    const autoReply = await resend.emails.send({
      from,
      to: [enquiry.email],
      replyTo: to,
      subject: "We have received your message — Halili & Co Accountancy",
      text: [
        `Hello ${enquiry.name},`,
        "",
        "Thank you for contacting Halili & Co Accountancy. We have received your message and will come back within one working day.",
        "",
        "This is an automatic confirmation. Please wait until we agree a secure way to share documents before sending tax records or identification.",
        "",
        "Halili & Co Accountancy",
        `${company.street}, ${company.locality} ${company.postcode}`,
        company.email,
      ].join("\n"),
    });
    if (autoReply.error) {
      console.error("enquiry_autoreply_failed");
    }
  }

  return { delivered: true };
}
