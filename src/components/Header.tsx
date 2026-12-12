"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState, useSyncExternalStore } from "react";

import { ArrowRightIcon } from "@/components/icons";
import { Logo } from "@/components/Logo";
import { nav } from "@/lib/site";

function subscribeScroll(callback: () => void) {
  window.addEventListener("scroll", callback, { passive: true });
  return () => window.removeEventListener("scroll", callback);
}

const getScrolled = () => window.scrollY > 12;
const getServerScrolled = () => false;

export function Header() {
  const [open, setOpen] = useState(false);
  const scrolled = useSyncExternalStore(subscribeScroll, getScrolled, getServerScrolled);
  const menuId = useId();
  const buttonRef = useRef<HTMLButtonElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    if (!open) {
      return;
    }
    firstLinkRef.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header className="site-header sticky top-0 z-40" data-scrolled={scrolled || open}>
      <div className="page flex h-[84px] items-center justify-between gap-4">
        <Link href="/" aria-label="Halili & Co Accountancy, home" onClick={close}>
          <Logo />
        </Link>
        <nav
          aria-label="Main"
          className="hidden items-center gap-8 text-[14.5px] lg:flex"
        >
          {nav.map((item) => (
            <Link key={item.href} href={item.href} className="nav-link">
              {item.label}
            </Link>
          ))}
          <Link
            href="/#contact"
            className="btn btn-primary ml-2 min-h-[44px] px-5 text-[14px]"
          >
            Get in touch
            <ArrowRightIcon size={15} />
          </Link>
        </nav>
        <button
          ref={buttonRef}
          type="button"
          className="btn btn-secondary min-h-[44px] gap-2.5 px-5 lg:hidden"
          aria-expanded={open}
          aria-controls={menuId}
          onClick={() => setOpen((value) => !value)}
        >
          <span className="flex w-4 flex-col gap-[5px]" aria-hidden="true">
            <span
              className={`h-px w-full bg-current transition-transform duration-300 ${open ? "translate-y-[3px] rotate-45" : ""}`}
            />
            <span
              className={`h-px w-full bg-current transition-transform duration-300 ${open ? "-translate-y-[3px] -rotate-45" : ""}`}
            />
          </span>
          {open ? "Close" : "Menu"}
        </button>
      </div>
      {open ? (
        <nav
          id={menuId}
          aria-label="Mobile"
          className="mobile-menu border-t border-line lg:hidden"
        >
          <div className="page flex flex-col gap-1 py-5">
            {nav.map((item, index) => (
              <Link
                key={item.href}
                ref={index === 0 ? firstLinkRef : undefined}
                href={item.href}
                className="flex items-center justify-between border-b border-line/70 px-1 py-4 font-serif text-[24px] hover:text-clay-deep"
                onClick={close}
              >
                {item.label}
                <ArrowRightIcon size={18} className="text-clay" />
              </Link>
            ))}
            <Link
              href="/#contact"
              className="btn btn-primary mt-5 self-start"
              onClick={close}
            >
              Get in touch
              <ArrowRightIcon size={16} />
            </Link>
          </div>
        </nav>
      ) : null}
    </header>
  );
}
