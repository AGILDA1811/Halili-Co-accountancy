import Link from "next/link";
import type { ReactNode } from "react";

export function LegalArticle({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <main id="main">
      <div className="relative isolate -mt-[84px] pt-[84px]">
        <div className="hero-bg" />
        <div className="page pt-10 pb-10 md:pt-14 md:pb-12">
          <nav aria-label="Breadcrumb" className="mb-8 text-[13px] text-label">
            <Link href="/" className="link-underline hover:text-ink">
              Home
            </Link>
            <span className="mx-2" aria-hidden="true">
              /
            </span>
            <span>{title}</span>
          </nav>
          <p className="eyebrow">{eyebrow}</p>
          <h1 className="display max-w-3xl text-[52px] md:text-[72px]">{title}</h1>
        </div>
      </div>
      <div className="page pb-16 md:pb-20 lg:pb-24">
        <article className="card max-w-4xl space-y-5 bg-white p-7 text-[16.5px] leading-[1.8] font-light text-muted md:p-12 [&_a]:text-clay-deep [&_a]:underline [&_a]:underline-offset-2 [&_h2]:mt-10 [&_h2]:border-t [&_h2]:border-line [&_h2]:pt-8 [&_h2]:font-serif [&_h2]:text-[32px] [&_h2]:leading-tight [&_h2]:font-medium [&_h2]:text-ink [&_h2:first-of-type]:mt-8 [&_li]:mb-2 [&_li]:pl-1 [&_li::marker]:text-clay [&_ul]:list-disc [&_ul]:pl-5">
          {children}
        </article>
      </div>
    </main>
  );
}
