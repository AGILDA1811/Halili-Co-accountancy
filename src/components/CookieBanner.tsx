"use client";

import Link from "next/link";
import { useEffect, useState, useSyncExternalStore } from "react";

const COOKIE = "hc_cookie_consent";
const MAX_AGE = 60 * 60 * 24 * 180;
const CHANGE_EVENT = "hc:cookie-change";

type Choice = "essential" | "analytics";
type Snapshot = Choice | "none" | "unknown";

function readChoice(): Choice | null {
  const match = document.cookie.split("; ").find((row) => row.startsWith(`${COOKIE}=`));
  const value = match?.slice(COOKIE.length + 1);
  return value === "essential" || value === "analytics" ? value : null;
}

function writeChoice(choice: Choice) {
  const secure = window.location.protocol === "https:" ? "; Secure" : "";
  document.cookie = `${COOKIE}=${choice}; Max-Age=${MAX_AGE}; Path=/; SameSite=Lax${secure}`;
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

function subscribe(callback: () => void) {
  window.addEventListener(CHANGE_EVENT, callback);
  return () => window.removeEventListener(CHANGE_EVENT, callback);
}

const getSnapshot = (): Snapshot => readChoice() ?? "none";
const getServerSnapshot = (): Snapshot => "unknown";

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
  const choice = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const [reopened, setReopened] = useState(false);

  useEffect(() => {
    const reopen = () => setReopened(true);
    window.addEventListener("hc:open-cookies", reopen);
    return () => window.removeEventListener("hc:open-cookies", reopen);
  }, []);

  useEffect(() => {
    if (choice === "analytics") {
      loadPlausible(nonce);
    }
  }, [choice, nonce]);

  function choose(next: Choice) {
    setReopened(false);
    writeChoice(next);
  }

  if (!reopened && choice !== "none") {
    return null;
  }

  return (
    <div
      role="dialog"
      aria-labelledby="cookie-title"
      aria-describedby="cookie-copy"
      className="mobile-menu fixed inset-x-3 bottom-3 z-50 sm:inset-x-auto sm:right-5 sm:bottom-5 sm:max-w-md"
    >
      <div className="card-float p-6">
        <p id="cookie-title" className="font-serif text-[24px] font-medium">
          A note on cookies
        </p>
        <p
          id="cookie-copy"
          className="mt-2 text-sm leading-relaxed font-light text-muted"
        >
          We use a necessary cookie to protect the contact form. Analytics stays off
          unless you allow it. Read the{" "}
          <Link href="/cookies" className="underline underline-offset-2">
            cookie policy
          </Link>
          .
        </p>
        <div className="mt-5 flex flex-wrap gap-2.5">
          <button
            type="button"
            className="btn btn-secondary min-h-[42px] px-5 text-[14px]"
            onClick={() => choose("essential")}
          >
            Essential only
          </button>
          <button
            type="button"
            className="btn btn-primary min-h-[42px] px-5 text-[14px]"
            onClick={() => choose("analytics")}
          >
            Accept analytics
          </button>
        </div>
      </div>
    </div>
  );
}
