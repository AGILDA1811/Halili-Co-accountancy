import Link from "next/link";
import type { ReactNode } from "react";

import {
  ArrowRightIcon,
  ChatIcon,
  ClockIcon,
  MailIcon,
  PhoneIcon,
  PinIcon,
} from "@/components/icons";
import { company, openingHours, publicPhone, whatsappUrl } from "@/lib/site";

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

/** Contact details plus a button to the booking page at /book. */
export function Contact() {
  const phone = publicPhone();

  return (
    <section id="contact" className="scroll-mt-24 pb-16 md:pb-20 lg:pb-24">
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
            <p className="mt-5 mb-10 max-w-md text-[16.5px] leading-relaxed font-light text-paper/75">
              Tell us a little about your business and we&apos;ll come back with next
              steps.
            </p>
            <div className="mt-auto flex flex-col gap-7">
              <InfoRow icon={<MailIcon size={19} />} label="EMAIL">
                <a className="link-underline" href={`mailto:${company.email}`}>
                  {company.email}
                </a>
              </InfoRow>
              {phone ? (
                <InfoRow icon={<PhoneIcon size={19} />} label="PHONE">
                  <a className="link-underline" href={`tel:${phone.replace(/\s/g, "")}`}>
                    {phone}
                  </a>
                </InfoRow>
              ) : null}
              {phone ? (
                <InfoRow icon={<ChatIcon size={19} />} label="WHATSAPP">
                  <a
                    className="link-underline"
                    href={whatsappUrl(phone)}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Message us on WhatsApp
                  </a>
                </InfoRow>
              ) : null}
              <InfoRow icon={<PinIcon size={19} />} label="VISIT">
                <p>
                  {company.street}, {company.locality} {company.postcode}
                </p>
              </InfoRow>
              <InfoRow icon={<ClockIcon size={19} />} label="HOURS">
                <dl className="grid grid-cols-[auto_auto] gap-x-6 gap-y-1">
                  {openingHours.map((slot) => (
                    <div key={slot.label} className="contents">
                      <dt className="text-paper/70">{slot.label}</dt>
                      <dd>
                        {slot.opens} – {slot.closes}
                      </dd>
                    </div>
                  ))}
                </dl>
              </InfoRow>
            </div>
          </div>
          <div className="p-6 sm:p-8 md:p-12" data-reveal="2">
            <div className="flex h-full flex-col justify-center">
              <h3 className="font-serif text-[30px] leading-tight font-medium">
                Book your free consultation
              </h3>
              <p className="mt-3 text-[15.5px] leading-relaxed font-light text-muted">
                Interested in working together? Answer a few short questions about your
                business and what support you&apos;re looking for.
              </p>
              <p className="mt-2 text-[15.5px] leading-relaxed font-light text-muted">
                Marsela reviews every enquiry personally, and if we&apos;re a good fit
                she&apos;ll be in touch with the next step. No obligation.
              </p>
              <Link href="/book" className="btn btn-primary mt-8 self-start">
                Book a free consultation
                <ArrowRightIcon size={17} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
