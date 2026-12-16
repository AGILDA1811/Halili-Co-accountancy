import type { Metadata } from "next";
import { headers } from "next/headers";

import { ContactForm } from "@/components/ContactForm";
import { ArrowRightIcon } from "@/components/icons";
import { Logo } from "@/components/Logo";
import { contactFormReady } from "@/lib/form-ready";
import { company, publicPhone, whatsappUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Book a free consultation",
  description:
    "Tell Halili & Co Accountancy about your business and what support you need. Marsela reviews every enquiry personally.",
  alternates: { canonical: "/book" },
};

export default async function BookPage() {
  const nonce = (await headers()).get("x-nonce") ?? undefined;
  const formReady = contactFormReady();
  const phone = publicPhone();

  return (
    <main id="main" className="bg-night px-4 py-10 md:py-14">
      <div className="mx-auto w-full max-w-[460px] overflow-hidden rounded-lg shadow-[0_30px_70px_-30px_rgb(0_0_0/0.6)]">
        <div className="flex justify-center bg-night px-6 py-7 text-paper">
          <Logo variant="light" />
        </div>
        <div className="bg-paper px-6 pt-7 pb-8 sm:px-8">
          <h1 className="font-serif text-[34px] leading-[1.15] font-medium">
            Interested in working together?
          </h1>
          <p className="mt-4 text-[15px] leading-relaxed text-ink">
            Tell us a little about your business and what support you&apos;re looking for.
          </p>
          <p className="mt-3 mb-7 text-[15px] leading-relaxed text-ink">
            Marsela reviews every enquiry personally, and if we&apos;re a good fit
            she&apos;ll be in touch with the next step.
          </p>
          {phone ? (
            <p className="-mt-3 mb-7 text-[14.5px] leading-relaxed text-muted">
              Prefer to chat?{" "}
              <a
                className="font-medium text-clay-deep underline underline-offset-2"
                href={whatsappUrl(phone)}
                target="_blank"
                rel="noopener noreferrer"
              >
                Message us on WhatsApp
              </a>{" "}
              or call{" "}
              <a
                className="font-medium text-clay-deep underline underline-offset-2"
                href={`tel:${phone.replace(/\s/g, "")}`}
              >
                {phone}
              </a>
              .
            </p>
          ) : null}
          {formReady ? (
            <>
              <noscript>
                <p className="mb-4 text-base leading-relaxed">
                  This form needs JavaScript. Email{" "}
                  <a className="underline" href={`mailto:${company.email}`}>
                    {company.email}
                  </a>
                  .
                </p>
              </noscript>
              <ContactForm nonce={nonce} />
            </>
          ) : (
            <div>
              <p className="text-[15px] leading-relaxed text-ink">
                Email us a few lines about your business: who you are, what you need help
                with and the best way to reach you.
              </p>
              <a
                className="btn btn-primary mt-6 w-full justify-center"
                href={`mailto:${company.email}?subject=${encodeURIComponent("Free consultation enquiry")}`}
              >
                Email {company.email}
                <ArrowRightIcon size={17} />
              </a>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
