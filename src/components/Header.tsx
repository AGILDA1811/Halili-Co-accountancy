"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";

import { Logo } from "@/components/Logo";
import { nav } from "@/lib/site";

export function Header() {
  const [open, setOpen] = useState(false);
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
    <header className="sticky top-0 z-40 border-b border-line bg-paper/95 backdrop-blur-sm">
      <div className="page flex items-center justify-between gap-4 py-4 md:py-[22px]">
        <Link href="/" aria-label="Halili & Co Accountancy, home" onClick={close}>
          <Logo />
        </Link>
        <nav aria-label="Main" className="hidden items-center gap-7 text-[15px] lg:flex">
          {nav.map((item) => (
            <Link key={item.href} href={item.href} className="hover:text-clay-deep">
              {item.label}
            </Link>
          ))}
          <Link href="/#contact" className="btn btn-secondary px-5">
            Get in touch ↗
          </Link>
        </nav>
        <button
          ref={buttonRef}
          type="button"
          className="btn btn-secondary px-5 lg:hidden"
          aria-expanded={open}
          aria-controls={menuId}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>
      {open ? (
        <nav id={menuId} aria-label="Mobile" className="border-t border-line lg:hidden">
          <div className="page flex flex-col gap-1 py-4">
            {nav.map((item, index) => (
              <Link
                key={item.href}
                ref={index === 0 ? firstLinkRef : undefined}
                href={item.href}
                className="rounded-sm px-1 py-3 text-[17px] hover:text-clay-deep"
                onClick={close}
              >
                {item.label}
              </Link>
            ))}
            <Link href="/#contact" className="btn btn-primary mt-3 self-start" onClick={close}>
              Get in touch ↗
            </Link>
          </div>
        </nav>
      ) : null}
    </header>
  );
}
