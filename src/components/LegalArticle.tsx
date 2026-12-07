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
    <main id="main" className="page py-16 md:py-24">
      <p className="eyebrow">{eyebrow}</p>
      <h1 className="display max-w-3xl text-5xl md:text-6xl">{title}</h1>
      <div className="mt-10 max-w-3xl space-y-5 text-[17px] leading-relaxed font-light text-muted [&_h2]:mt-10 [&_h2]:font-serif [&_h2]:text-3xl [&_h2]:font-medium [&_h2]:text-ink [&_li]:mb-1 [&_ul]:list-disc [&_ul]:pl-5">
        {children}
      </div>
    </main>
  );
}
