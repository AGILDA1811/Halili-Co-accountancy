import type { Metadata } from "next";
import { headers } from "next/headers";

import { Contact } from "@/components/Contact";
import {
  About,
  Faq,
  Hero,
  HowWeWork,
  Marquee,
  PrintSection,
  Services,
  Software,
  Statement,
  WhoWeHelp,
} from "@/components/HomeSections";
import { accountingJsonLd } from "@/lib/jsonld";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default async function HomePage() {
  const nonce = (await headers()).get("x-nonce") ?? undefined;

  return (
    <main id="main">
      <script
        type="application/ld+json"
        nonce={nonce}
        dangerouslySetInnerHTML={{ __html: JSON.stringify(accountingJsonLd()) }}
      />
      <Hero />
      <Marquee />
      <Statement />
      <WhoWeHelp />
      <Services />
      <Software />
      <HowWeWork />
      <PrintSection />
      <About />
      <Faq />
      <Contact />
    </main>
  );
}
