import type { Metadata } from "next";

import { LegalArticle } from "@/components/LegalArticle";

export const metadata: Metadata = {
  title: "Cookie policy",
  description: "Cookies and similar technologies used on the Halili & Co Accountancy website.",
  alternates: { canonical: "/cookies" },
};

export default function CookiesPage() {
  return (
    <LegalArticle eyebrow="Legal" title="Cookie policy">
      <p>
        This site follows the Privacy and Electronic Communications Regulations (PECR).
        Non-essential cookies and analytics scripts stay off until you choose them. You can change
        your mind at any time with Cookie settings in the footer.
      </p>
      <h2>Strictly necessary</h2>
      <ul>
        <li>
          <strong className="font-medium text-ink">hc_csrf</strong> — a first-party cookie that
          pairs with the contact form so another website cannot submit it for you. HttpOnly,
          SameSite=Strict, kept for up to four hours. Set when the form loads.
        </li>
        <li>
          <strong className="font-medium text-ink">hc_cookie_consent</strong> — remembers whether
          you chose essential only or analytics. SameSite=Lax, kept for six months.
        </li>
        <li>
          Cloudflare Turnstile may set a cookie in order to protect the form from bots. It is part
          of the security of the form and is not used for advertising.
        </li>
      </ul>
      <h2>Analytics, only with consent</h2>
      <p>
        If you choose Accept analytics, we load Plausible (plausible.io). Plausible is designed not
        to use cookies and not to collect a cross-site advertising profile. It records page views
        for haliliaccountancy.co.uk. If you choose Essential only, that script is never added.
      </p>
      <h2>What we do not use</h2>
      <p>No advertising cookies, no social pixels, and no Google Analytics.</p>
    </LegalArticle>
  );
}
