import type { Metadata } from "next";
import { Cormorant_Garamond, Jost } from "next/font/google";
import { headers } from "next/headers";

import { CookieBanner } from "@/components/CookieBanner";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { RevealObserver } from "@/components/RevealObserver";
import { canonicalSiteUrl, company } from "@/lib/site";

import "./globals.css";

const serif = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const sans = Jost({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-jost",
  display: "swap",
});

const description =
  "Bookkeeping, VAT returns, Making Tax Digital, payroll and CIS, Self Assessment and year-end accounts for small businesses in Bedford and across the UK.";

export const metadata: Metadata = {
  metadataBase: new URL(canonicalSiteUrl()),
  title: {
    default: "Halili & Co. Accountancy | Accountants in Bedford",
    template: "%s | Halili & Co. Accountancy",
  },
  description,
  applicationName: "Halili & Co. Accountancy",
  authors: [{ name: company.legalName }],
  openGraph: {
    type: "website",
    locale: "en_GB",
    siteName: "Halili & Co. Accountancy",
    title: "Halili & Co. Accountancy | Accountants in Bedford",
    description,
    url: "/",
  },
  twitter: {
    card: "summary_large_image",
    title: "Halili & Co. Accountancy | Accountants in Bedford",
    description,
  },
  robots: { index: true, follow: true },
  formatDetection: { telephone: false, email: false, address: false },
};

export default async function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const nonce = (await headers()).get("x-nonce") ?? undefined;

  return (
    <html lang="en-GB" className={`${serif.variable} ${sans.variable}`}>
      <body className="antialiased">
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <Header />
        {children}
        <Footer />
        <CookieBanner nonce={nonce} />
        <RevealObserver />
      </body>
    </html>
  );
}
