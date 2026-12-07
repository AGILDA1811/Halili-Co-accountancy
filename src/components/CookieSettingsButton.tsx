"use client";

export function CookieSettingsButton() {
  return (
    <button
      type="button"
      className="hover:text-ink"
      onClick={() => window.dispatchEvent(new Event("hc:open-cookies"))}
    >
      Cookie settings
    </button>
  );
}
