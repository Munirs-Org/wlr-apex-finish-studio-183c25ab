"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { siteConfig } from "../../site-config";

const navItems = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
  { label: "FAQ", href: "/faq" },
  { label: "Services", href: "/services" },
  { label: "Service Areas", href: "/service-areas" },
];

export default function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const siteName = siteConfig.header?.siteName ?? "Apex Finish Studio";
  const logoSrc = siteConfig.header?.logoImageSrc ?? "/assets/brand/logo.png";

  const openQuote = () => {
    setOpen(false);
    window.dispatchEvent(
      new CustomEvent("wlr:open-quote", {
        detail: { mode: "book", ctaLabel: "Book a Detail" },
      })
    );
  };

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header
      className="sticky top-0 z-50 isolate border-b border-[var(--border,#2a2d33)] bg-[#0b0c0e]/95 backdrop-blur supports-[backdrop-filter]:bg-[#0b0c0e]/85"
      style={{ transform: "translateZ(0)" }}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-6 px-6">
        {/* Brand lockup */}
        <Link
          href="/"
          className="flex shrink-0 items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary,#e0a32e)] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0b0c0e] rounded-md"
          aria-label={`${siteName} home`}
        >
          <img
            src={logoSrc}
            alt={`${siteName} logo`}
            loading="eager"
            decoding="sync"
            className="h-9 sm:h-10 w-auto max-w-[200px] object-contain"
          />
          <span className="sr-only">{siteName}</span>
        </Link>

        {/* Centered nav (desktop) */}
        <nav
          aria-label="Primary"
          className="hidden lg:flex flex-1 items-center justify-center"
        >
          <ul className="flex items-center gap-1">
            {navItems.map((item, i) => (
              <li key={item.href} className="flex items-center">
                {i > 0 && (
                  <span
                    aria-hidden="true"
                    className="mx-2 text-[var(--border,#2a2d33)]"
                  >
                    ·
                  </span>
                )}
                <Link
                  href={item.href}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className={`whitespace-nowrap px-1 text-[15px] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary,#e0a32e)] rounded ${
                    isActive(item.href)
                      ? "text-[var(--primary,#e0a32e)]"
                      : "text-[var(--foreground,#f2efe9)] hover:text-[var(--primary,#e0a32e)]"
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* CTA + mobile toggle */}
        <div className="flex shrink-0 items-center gap-3">
          <button
            type="button"
            onClick={openQuote}
            className="hidden sm:inline-flex items-center justify-center rounded-[8px] bg-[var(--primary,#e0a32e)] px-5 py-2.5 text-sm font-semibold text-[var(--primary-foreground,#14161a)] transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary,#e0a32e)] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0b0c0e]"
          >
            Book a Detail
          </button>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            className="lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-md border border-[var(--border,#2a2d33)] text-[var(--foreground,#f2efe9)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary,#e0a32e)]"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      {open && (
        <nav
          id="mobile-nav"
          aria-label="Mobile"
          className="lg:hidden border-t border-[var(--border,#2a2d33)] bg-[#0b0c0e] px-6 py-4"
        >
          <ul className="flex flex-col gap-1">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className={`block rounded-md px-3 py-2.5 text-[15px] ${
                    isActive(item.href)
                      ? "text-[var(--primary,#e0a32e)]"
                      : "text-[var(--foreground,#f2efe9)] hover:bg-[var(--surface,#14161a)]"
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <li className="pt-2">
              <button
                type="button"
                onClick={openQuote}
                className="w-full rounded-[8px] bg-[var(--primary,#e0a32e)] px-5 py-2.5 text-sm font-semibold text-[var(--primary-foreground,#14161a)]"
              >
                Book a Detail
              </button>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
