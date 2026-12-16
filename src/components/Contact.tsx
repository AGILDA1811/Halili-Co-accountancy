import { headers } from "next/headers";
import Link from "next/link";
import type { ReactNode } from "react";

import { ContactForm } from "@/components/ContactForm";
import {
  ArrowRightIcon,
  ClockIcon,
  MailIcon,
  PhoneIcon,
  PinIcon,
} from "@/components/icons";
import { contactFormReady } from "@/lib/form-ready";
import { company, openingHours, publicPhone } from "@/lib/site";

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

/**
 * The contact panel. On the home page it shows contact details and a button to
 * the booking page; on /book it holds the consultation form itself.
 */
export async function Contact({ variant = "home" }: { variant?: "home" | "book" }) {
  const nonce = (await headers()).get("x-nonce") ?? undefined;
  const phone = publicPhone();
  const formReady = contactFormReady();

  return (
    <section
      id={variant === "home" ? "contact" : undefined}
      className="scroll-mt-24 pb-24 md:pb-32"
    >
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
              {phone ? (
                <InfoRow icon={<PhoneIcon size={19} />} label="PHONE">
                  <a className="link-underline" href={`tel:${phone.replace(/\s/g, "")}`}>
                    {phone}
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
            {variant === "home" ? (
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
            ) : (
              <>
                <h2 className="font-serif text-[30px] leading-tight font-medium">
                  Tell us about your business
                </h2>
                <p className="mt-2 mb-8 text-[15px] leading-relaxed font-light text-muted">
                  It takes about two minutes. No obligation.
                </p>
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
                  <div className="rounded-2xl border border-line bg-cream px-7 py-9 md:px-9">
                    <p className="text-[16.5px] leading-relaxed font-light text-muted">
                      Email us a few lines about your business — who you are, what you
                      need help with and the best way to reach you. We reply within one
                      working day.
                    </p>
                    <a
                      className="btn btn-primary mt-7"
                      href={`mailto:${company.email}?subject=${encodeURIComponent("Free consultation enquiry")}`}
                    >
                      Email {company.email}
                      <ArrowRightIcon size={17} />
                    </a>
                    <p className="mt-6 text-[14px] font-light text-label">
                      Or call in at {company.street}, {company.locality} during opening
                      hours.
                    </p>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
