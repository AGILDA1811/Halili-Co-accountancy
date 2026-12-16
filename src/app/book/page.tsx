import type { Metadata } from "next";
import Link from "next/link";

import { Contact } from "@/components/Contact";

export const metadata: Metadata = {
  title: "Book a free consultation",
  description:
    "Tell Halili & Co Accountancy about your business and what support you need. Marsela reviews every enquiry personally.",
  alternates: { canonical: "/book" },
};

export default function BookPage() {
  return (
    <main id="main">
      <div className="relative isolate -mt-[84px] pt-[84px]">
        <div className="hero-bg" />
        <div className="page pt-16 pb-14 md:pt-24 md:pb-16">
          <nav aria-label="Breadcrumb" className="mb-8 text-[13px] text-label">
            <Link href="/" className="link-underline hover:text-ink">
              Home
            </Link>
            <span className="mx-2" aria-hidden="true">
              /
            </span>
            <span>Book a free consultation</span>
          </nav>
          <p className="eyebrow">Free consultation</p>
          <h1 className="display max-w-3xl text-[52px] md:text-[72px]">
            Interested in working <span className="text-gradient italic">together?</span>
          </h1>
          <p className="mt-6 max-w-2xl text-[17px] leading-[1.75] font-light text-muted">
            Tell us a little about your business and what support you&apos;re looking for.
            Marsela reviews every enquiry personally, and if we&apos;re a good fit
            she&apos;ll be in touch with the next step.
          </p>
        </div>
      </div>
      <Contact variant="book" />
    </main>
  );
}
