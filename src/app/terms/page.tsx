import type { Metadata } from "next";

import { LegalArticle } from "@/components/LegalArticle";
import { company } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms of use",
  description: "Terms for using the Halili & Co Accountancy website.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <LegalArticle eyebrow="Legal" title="Terms of use">
      <p>
        These terms cover use of this website. They are not an engagement letter. We do not become
        your accountants, and nothing on these pages is advice for your own tax or accounts, until
        we have agreed the work and the fee in writing.
      </p>
      <h2>Who we are</h2>
      <p>
        {company.legalName}, company number {company.companyNumber}, registered office{" "}
        {company.street}, {company.locality} {company.postcode}. Email {company.email}.
      </p>
      <h2>Using the site</h2>
      <p>
        You may read the pages and send an enquiry. Please do not misuse the form, try to break the
        site, or send malicious content. Information on the site is general and may change. Tax
        rules change; check the current position with us before you rely on a page.
      </p>
      <h2>Quotes and appointments</h2>
      <p>
        A conversation or an email reply is not a fixed quote unless we say that it is. Fees,
        scope, and deadlines are confirmed in writing before work starts.
      </p>
      <h2>Liability</h2>
      <p>
        We take care with the content of this website. We are not liable for decisions you make
        based only on these pages, or for loss caused by a website outage, except where the law
        does not allow us to exclude liability, including for death or personal injury caused by
        negligence, or for fraud.
      </p>
      <h2>Law</h2>
      <p>These terms are governed by the law of England and Wales.</p>
    </LegalArticle>
  );
}
