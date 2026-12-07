import { headers } from "next/headers";

import { ContactForm } from "@/components/ContactForm";
import { company, publicOpeningHours, publicPhone } from "@/lib/site";

export async function Contact() {
  const nonce = (await headers()).get("x-nonce") ?? undefined;
  const phone = publicPhone();
  const hours = publicOpeningHours();

  return (
    <section id="contact" className="page flex scroll-mt-24 flex-wrap gap-14 py-20 md:py-28">
      <div className="min-w-[min(100%,22rem)] flex-1">
        <p className="eyebrow">Contact</p>
        <h2 className="display text-5xl md:text-7xl">Let&apos;s talk numbers.</h2>
        <p className="mt-7 mb-10 max-w-md text-[17px] leading-relaxed font-light">
          Tell us a little about your business and we&apos;ll come back within one working day
          with next steps.
        </p>
        <div className="flex flex-col gap-6 text-base">
          <div>
            <p className="mb-1 text-xs tracking-[0.25em] text-label">EMAIL</p>
            <a className="hover:text-clay-deep" href={`mailto:${company.email}`}>
              {company.email}
            </a>
          </div>
          <div>
            <p className="mb-1 text-xs tracking-[0.25em] text-label">PHONE</p>
            {phone ? (
              <a className="hover:text-clay-deep" href={`tel:${phone.replace(/\s/g, "")}`}>
                {phone}
              </a>
            ) : (
              <p>To be confirmed</p>
            )}
          </div>
          <div>
            <p className="mb-1 text-xs tracking-[0.25em] text-label">VISIT</p>
            <p className="leading-relaxed">
              {company.street}, {company.locality} {company.postcode}
              <br />
              {hours || "Opening hours to be confirmed"}
            </p>
          </div>
        </div>
      </div>
      <div className="min-w-[min(100%,28rem)] flex-1">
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
      </div>
    </section>
  );
}
