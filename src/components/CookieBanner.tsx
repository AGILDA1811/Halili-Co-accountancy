"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const COOKIE = "hc_cookie_consent";
const MAX_AGE = 60 * 60 * 24 * 180;

type Choice = "essential" | "analytics";

function readChoice(): Choice | null {
  const match = document.cookie.split("; ").find((row) => row.startsWith(`${COOKIE}=`));
  const value = match?.slice(COOKIE.length + 1);
  return value === "essential" || value === "analytics" ? value : null;
}

function writeChoice(choice: Choice) {
  const secure = window.location.protocol === "https:" ? "; Secure" : "";
  document.cookie = `${COOKIE}=${choice}; Max-Age=${MAX_AGE}; Path=/; SameSite=Lax${secure}`;
}

function loadPlausible(nonce?: string) {
  const domain = process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN;
  if (!domain || document.querySelector("script[data-hc-plausible]")) {
    return;
  }
  const script = document.createElement("script");
  script.defer = true;
  script.dataset.domain = domain;
  script.dataset.hcPlausible = "true";
  script.src = "https://plausible.io/js/script.js";
  if (nonce) {
    script.nonce = nonce;
  }
  document.head.appendChild(script);
}

export function CookieBanner({ nonce }: { nonce?: string }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const existing = readChoice();
    if (existing === "analytics") {
      loadPlausible(nonce);
    } else if (!existing) {
      setOpen(true);
    }
    const reopen = () => setOpen(true);
    window.addEventListener("hc:open-cookies", reopen);
    return () => window.removeEventListener("hc:open-cookies", reopen);
  }, [nonce]);

  function choose(choice: Choice) {
    writeChoice(choice);
    setOpen(false);
    if (choice === "analytics") {
      loadPlausible(nonce);
    }
  }

  if (!open) {
    return null;
  }

  return (
    <div
      role="dialog"
      aria-labelledby="cookie-title"
      aria-describedby="cookie-copy"
      className="fixed inset-x-0 bottom-0 z-50 border-t border-line bg-paper"
    >
      <div className="page flex flex-wrap items-end justify-between gap-6 py-5">
        <div className="max-w-2xl">
          <p id="cookie-title" className="font-serif text-2xl">
            Cookies
          </p>
          <p id="cookie-copy" className="mt-2 text-sm leading-relaxed font-light text-muted">
            We use a necessary cookie to protect the contact form. Analytics stays off unless you
            allow it. Read the{" "}
            <Link href="/cookies" className="underline">
              cookie policy
            </Link>
            .
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <button type="button" className="btn btn-secondary" onClick={() => choose("essential")}>
            Essential only
          </button>
          <button type="button" className="btn btn-primary" onClick={() => choose("analytics")}>
            Accept analytics
          </button>
        </div>
      </div>
    </div>
  );
}
