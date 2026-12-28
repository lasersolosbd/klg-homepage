"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Logo } from "@/components/Logo";
import { ButtonLink } from "@/components/Buttons";
import { BOOKING_URL, NAV_LINKS } from "@/lib/config";

// Navy header on every page. On the homepage it merges into the navy hero so the top of the
// site reads as one composition; on the cream subpages it is the title bar of the sheet.
export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header className="sticky top-0 z-40 bg-cream/95 text-navy backdrop-blur-sm">
      <div className="mx-auto flex max-w-[1240px] items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
        <Logo />

        <nav aria-label="Main" className="hidden items-center gap-8 text-[15px] font-medium text-navy/75 lg:flex">
          {NAV_LINKS.map((l) => {
            const active = pathname === l.href;
            return (
              <Link
                key={l.href}
                href={l.href}
                aria-current={active ? "page" : undefined}
                className={`relative py-1 transition-colors hover:text-navy ${
                  active ? "text-navy after:absolute after:-bottom-0.5 after:left-0 after:h-px after:w-full after:bg-gold-deep" : ""
                }`}
              >
                {l.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <div className="hidden sm:block">
            <a href={BOOKING_URL} target="_blank" rel="noopener" className="inline-flex h-11 items-center px-1 text-[15px] font-semibold text-navy underline decoration-navy/40 underline-offset-[6px] hover:decoration-gold-deep">
              Book a call
            </a>
          </div>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            className="inline-flex h-11 w-11 items-center justify-center rounded-[3px] border border-navy/30 text-navy lg:hidden"
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden>
              {open ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
      </div>
      {/* Ruler along the bottom edge of the header: the first appearance of the drafting motif. */}
      <div className="h-px bg-navy/10" aria-hidden />

      <div id="mobile-nav" hidden={!open} className="border-t border-navy/10 bg-cream lg:hidden">
        <nav aria-label="Mobile" className="mx-auto flex max-w-[1240px] flex-col px-5 py-3 sm:px-8">
          {NAV_LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={close}
              className="border-b border-navy/10 py-3.5 text-[16px] font-medium text-navy last:border-b-0"
            >
              {l.label}
            </Link>
          ))}
          <div className="py-3 sm:hidden">
            <ButtonLink href={BOOKING_URL} className="w-full">
              Ask about the pilot
            </ButtonLink>
          </div>
        </nav>
      </div>
    </header>
  );
}
