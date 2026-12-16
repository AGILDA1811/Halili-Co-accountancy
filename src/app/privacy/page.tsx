import type { Metadata } from "next";

import { LegalArticle } from "@/components/LegalArticle";
import { company } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy policy",
  description: "How Halili & Co Accountancy uses personal information collected through this website.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <LegalArticle eyebrow="Legal" title="Privacy policy">
      <p>
        This policy explains how {company.legalName} (“we”) handles personal information collected
        through this website. It is written for UK GDPR and the Data Protection Act 2018. It should
        be reviewed by the practice before the site goes live. The ICO registration number is not
        published here yet and must be added once the data protection fee is paid.
      </p>
      <h2>Who we are</h2>
      <p>
        The controller is {company.legalName}, company number {company.companyNumber}, registered
        office {company.street}, {company.locality} {company.postcode}. Contact{" "}
        <a className="text-ink underline" href={`mailto:${company.email}`}>
          {company.email}
        </a>
        .
      </p>
      <h2>What we collect</h2>
      <ul>
        <li>Identity and contact details you type into the enquiry form: name, email, business name, your answers about your business and current accountant, what you need help with, anything else you tell us, and whether you asked to receive tax tips and updates.</li>
        <li>A security check from Cloudflare Turnstile, used to block automated submissions.</li>
        <li>Technical data needed to run the site: a short-lived security cookie, your cookie choice, and, if you use rate limiting in production, an IP address kept only for the length of the rate-limit window.</li>
        <li>If you accept analytics, a cookieless page-view measurement via Plausible. That script is not loaded before you accept.</li>
      </ul>
      <p>We do not ask for tax records, identification, or payment card details through this form.</p>
      <h2>Why we use it</h2>
      <ul>
        <li>To reply to your enquiry and take steps toward a possible contract (UK GDPR Article 6(1)(b)).</li>
        <li>To keep the site secure and limit abuse (Article 6(1)(f), legitimate interests). We have balanced this against your rights: the data is limited and short-lived.</li>
        <li>Analytics only if you opt in (Article 6(1)(a)). You can withdraw that choice in Cookie settings.</li>
      </ul>
      <h2>Who we share it with</h2>
      <p>
        Enquiry emails are delivered by Resend, which acts as a processor. Turnstile is provided by
        Cloudflare. If analytics is accepted, Plausible receives the page view. These providers may
        process data outside the UK. Where they do, we rely on the UK extension to the EU-US Data
        Privacy Framework or the UK International Data Transfer Agreement, as applicable to that
        provider. We do not sell personal information.
      </p>
      <h2>How long we keep it</h2>
      <p>
        This website does not store enquiries in a database. Messages sit in the practice mailbox.
        We keep enquiry correspondence for up to 24 months, then delete it, unless it becomes part
        of a client file. Client accounting records are then kept for the period the law requires,
        which is commonly at least six years. Security cookies expire within a few hours. The
        consent cookie lasts six months. Rate-limit records expire within about ten minutes.
      </p>
      <h2>Your rights</h2>
      <p>
        You can ask for access, correction, erasure, restriction, or a copy of your information, and
        you can object to processing based on legitimate interests. Where we rely on consent, you
        can withdraw it at any time. We may need to keep some information where the law requires it.
        To use these rights, email {company.email}. You can also complain to the Information
        Commissioner’s Office at ico.org.uk.
      </p>
      <h2>Children</h2>
      <p>This website is for businesses and adults. It is not aimed at children.</p>
    </LegalArticle>
  );
}
