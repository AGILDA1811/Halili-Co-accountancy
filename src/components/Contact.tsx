import { headers } from "next/headers";
import type { ReactNode } from "react";

import { ContactForm } from "@/components/ContactForm";
import { ClockIcon, MailIcon, PhoneIcon, PinIcon } from "@/components/icons";
import { company, publicOpeningHours, publicPhone } from "@/lib/site";

function InfoRow({
  icon,
  label,
  children,
}: {
  icon: ReactNode;
  label: string;
  children: ReactNode;
}) {
  return (
    <div className="flex gap-4">
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-blush">
        {icon}
      </span>
      <div>
        <p className="mb-1 text-[11px] tracking-[0.25em] text-paper/55">{label}</p>
        <div className="text-[15.5px] leading-relaxed text-paper">{children}</div>
      </div>
    </div>
  );
}

export async function Contact() {
  const nonce = (await headers()).get("x-nonce") ?? undefined;
  const phone = publicPhone();
  const hours = publicOpeningHours();

  return (
    <section id="contact" className="scroll-mt-24 pb-24 md:pb-32">
      <div className="page">
        <div className="grid overflow-hidden rounded-[2rem] border border-line bg-white shadow-[0_40px_90px_-50px_rgb(60_40_30/0.5)] lg:grid-cols-[0.85fr_1.15fr]">
          <div
            className="dark-glow flex flex-col bg-night p-8 text-paper md:p-12"
            data-reveal
          >
            <p className="eyebrow eyebrow-light">Contact</p>
            <h2 className="display text-[46px] md:text-[64px]">
              Let&apos;s talk <span className="text-gradient-light italic">numbers.</span>
            </h2>
            <p className="mt-6 mb-12 max-w-md text-[16.5px] leading-relaxed font-light text-paper/75">
              Tell us a little about your business and we&apos;ll come back within one
              working day with next steps.
            </p>
            <div className="mt-auto flex flex-col gap-7">
              <InfoRow icon={<MailIcon size={19} />} label="EMAIL">
                <a className="link-underline" href={`mailto:${company.email}`}>
                  {company.email}
                </a>
              </InfoRow>
              <InfoRow icon={<PhoneIcon size={19} />} label="PHONE">
                {phone ? (
                  <a className="link-underline" href={`tel:${phone.replace(/\s/g, "")}`}>
                    {phone}
                  </a>
                ) : (
                  <p>To be confirmed</p>
                )}
              </InfoRow>
              <InfoRow icon={<PinIcon size={19} />} label="VISIT">
                <p>
                  {company.street}, {company.locality} {company.postcode}
                </p>
              </InfoRow>
              <InfoRow icon={<ClockIcon size={19} />} label="HOURS">
                <p>{hours || "Opening hours to be confirmed"}</p>
              </InfoRow>
            </div>
          </div>
          <div className="p-6 sm:p-8 md:p-12" data-reveal="2">
            <h3 className="font-serif text-[30px] leading-tight font-medium">
              Book your free consultation
            </h3>
            <p className="mt-2 mb-8 text-[15px] font-light text-muted">
              No obligation. A clear fixed-fee quote follows.
            </p>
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
        </div>
      </div>
    </section>
  );
}
