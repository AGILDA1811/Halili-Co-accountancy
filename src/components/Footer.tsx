import Link from "next/link";

import { CookieSettingsButton } from "@/components/CookieSettingsButton";
import { ArrowRightIcon } from "@/components/icons";
import { Logo } from "@/components/Logo";
import { company, openingHours, publicPhone } from "@/lib/site";

const explore = [
  { href: "/#who", label: "Who we help" },
  { href: "/#services", label: "Services" },
  { href: "/#software", label: "Xero & QuickBooks" },
  { href: "/#how", label: "How we work" },
  { href: "/#print", label: "Print & stationery" },
  { href: "/#about", label: "About" },
  { href: "/#faq", label: "FAQ" },
  { href: "/#contact", label: "Contact" },
];

export function Footer() {
  const phone = publicPhone();
  const year = new Date().getFullYear();

  return (
    <footer className="dark-glow bg-night text-paper">
      <div className="page">
        <div className="flex flex-wrap items-end justify-between gap-8 border-b border-white/10 py-16 md:py-20">
          <h2 className="display max-w-2xl text-[40px] md:text-[60px]">
            Ready for <span className="text-gradient-light italic">calmer</span>{" "}
            deadlines?
          </h2>
          <Link href="/#contact" className="btn btn-accent">
            Book a free consultation
            <ArrowRightIcon size={17} />
          </Link>
        </div>

        <div className="grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1.15fr]">
          <div className="flex max-w-sm flex-col gap-6">
            <Logo variant="light" />
            <p className="text-[15.5px] leading-relaxed font-light text-paper/70">
              Accounting, tax and payroll for small businesses in Bedford and across the
              UK.
            </p>
          </div>
          <nav aria-label="Explore" className="flex flex-col gap-3 text-[15px]">
            <p className="mb-2 text-[11px] tracking-[0.25em] text-paper/50">EXPLORE</p>
            {explore.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="self-start text-paper/80 transition-colors hover:text-blush"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="flex flex-col gap-3 text-[15px] leading-relaxed">
            <p className="mb-2 text-[11px] tracking-[0.25em] text-paper/50">OFFICE</p>
            <p className="text-paper/80">
              {company.street}
              <br />
              {company.locality} {company.postcode}
            </p>
            <a
              className="self-start text-paper/80 transition-colors hover:text-blush"
              href={`mailto:${company.email}`}
            >
              {company.email}
            </a>
            {phone ? (
              <a
                className="self-start text-paper/80 transition-colors hover:text-blush"
                href={`tel:${phone.replace(/\s/g, "")}`}
              >
                {phone}
              </a>
            ) : null}
          </div>
          <div className="flex flex-col gap-3 text-[15px] leading-relaxed">
            <p className="mb-2 text-[11px] tracking-[0.25em] text-paper/50">
              OPENING HOURS
            </p>
            <dl className="grid grid-cols-[auto_auto] justify-start gap-x-6 gap-y-1.5">
              {openingHours.map((slot) => (
                <div key={slot.label} className="contents">
                  <dt className="text-paper/60">{slot.label}</dt>
                  <dd className="text-paper/85">
                    {slot.opens} – {slot.closes}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        <div className="flex flex-wrap items-start justify-between gap-4 border-t border-white/10 py-7 text-[13px] leading-relaxed text-paper/55">
          <p className="max-w-3xl">
            © {year} {company.legalName}. Registered in England and Wales, company no.{" "}
            {company.companyNumber}. Registered office: {company.street},{" "}
            {company.locality} {company.postcode}.
          </p>
          <nav aria-label="Legal" className="flex flex-wrap gap-x-6 gap-y-2">
            <Link href="/privacy" className="hover:text-paper">
              Privacy policy
            </Link>
            <Link href="/terms" className="hover:text-paper">
              Terms
            </Link>
            <Link href="/cookies" className="hover:text-paper">
              Cookies
            </Link>
            <CookieSettingsButton />
          </nav>
        </div>
      </div>
    </footer>
  );
}
