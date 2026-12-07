import Link from "next/link";

import { CookieSettingsButton } from "@/components/CookieSettingsButton";
import { LogoMark } from "@/components/Logo";
import { company, publicPhone } from "@/lib/site";

const explore = [
  { href: "/#services", label: "Services" },
  { href: "/#how", label: "How we work" },
  { href: "/#print", label: "Print & stationery" },
  { href: "/#about", label: "About" },
  { href: "/#contact", label: "Contact" },
];

export function Footer() {
  const phone = publicPhone();
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line bg-sand">
      <div className="page flex flex-wrap justify-between gap-12 pt-16 pb-10">
        <div className="flex max-w-sm flex-col gap-4">
          <LogoMark className="h-14 w-11" />
          <p className="font-serif text-[22px] leading-snug">
            Accounting, tax and payroll for small businesses in Bedford and across the UK.
          </p>
        </div>
        <nav aria-label="Explore" className="flex min-w-40 flex-col gap-3 text-[15px]">
          <p className="mb-1 text-xs tracking-[0.25em] text-label">EXPLORE</p>
          {explore.map((item) => (
            <Link key={item.href} href={item.href} className="hover:text-clay-deep">
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="flex max-w-xs flex-col gap-3 text-[15px] leading-relaxed">
          <p className="mb-1 text-xs tracking-[0.25em] text-label">OFFICE</p>
          <p>
            {company.street}
            <br />
            {company.locality} {company.postcode}
          </p>
          <a className="hover:text-clay-deep" href={`mailto:${company.email}`}>
            {company.email}
          </a>
          {phone ? (
            <a className="hover:text-clay-deep" href={`tel:${phone.replace(/\s/g, "")}`}>
              {phone}
            </a>
          ) : null}
        </div>
      </div>
      <div className="page flex flex-wrap items-start justify-between gap-4 border-t border-line py-6 text-[13px] leading-relaxed text-stone">
        <p className="max-w-3xl">
          © {year} {company.legalName}. Registered in England and Wales, company no.{" "}
          {company.companyNumber}. Registered office: {company.street}, {company.locality}{" "}
          {company.postcode}.
        </p>
        <nav aria-label="Legal" className="flex flex-wrap gap-x-6 gap-y-2">
          <Link href="/privacy" className="hover:text-ink">
            Privacy policy
          </Link>
          <Link href="/terms" className="hover:text-ink">
            Terms
          </Link>
          <Link href="/cookies" className="hover:text-ink">
            Cookies
          </Link>
          <CookieSettingsButton />
        </nav>
      </div>
    </footer>
  );
}
