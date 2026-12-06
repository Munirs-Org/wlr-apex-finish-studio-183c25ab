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

  const openQuote = () => {
    window.dispatchEvent(
      new CustomEvent("wlr:open-quote", {
        detail: { mode: "book", ctaLabel: "Book a Detail" },
      })
    );
    setOpen(false);
  };

  return (
    <header
      className="sticky top-0 z-50 isolate [transform:translateZ(0)] w-full bg-[#0b0c0e]/95 backdrop-blur border-b border-[#2a2d33]"
      style={{ height: "80px" }}
    >
      <div className="mx-auto max-w-7xl h-full px-6 flex items-center justify-between gap-6">
        {/* Brand lockup */}
        <Link href="/" className="flex items-center shrink-0" aria-label="Apex Finish Studio home">
          <img
            src={siteConfig.header?.logoImageSrc || "/assets/brand/logo.png"}
            alt="Apex Finish Studio logo"
            loading="eager"
            decoding="sync"
            className="h-9 sm:h-10 w-auto max-w-[200px] object-contain"
          />
          <span className="sr-only">Apex Finish Studio</span>
        </Link>

        {/* Centered nav */}
        <nav aria-label="Primary" className="hidden md:flex items-center justify-center flex-1">
          <ul className="flex items-center gap-2">
            {navItems.map((item, i) => (
              <li key={item.href} className="flex items-center">
                {i > 0 && (
                  <span aria-hidden="true" className="mx-2 text-[#2a2d33] select-none">
                    ·
                  </span>
                )}
                <Link
                  href={item.href}
                  aria-current={pathname === item.href ? "page" : undefined}
                  className={`text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] rounded px-1 py-1 ${
                    pathname === item.href
                      ? "text-[var(--primary)]"
                      : "text-[#f2efe9] hover:text-[var(--primary)]"
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* CTA */}
        <div className="hidden md:flex items-center shrink-0">
          <button
            type="button"
            onClick={openQuote}
            className="inline-flex items-center justify-center rounded-[8px] bg-[var(--primary)] text-[var(--primary-foreground)] px-5 py-2.5 text-sm font-semibold hover:opacity-90 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0b0c0e]"
          >
            Book a Detail
          </button>
        </div>

        {/* Mobile toggle */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          className="md:hidden inline-flex items-center justify-center p-2 text-[#f2efe9] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] rounded"
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile drawer */}
      {open && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-[#0b0c0e] border-b border-[#2a2d33] shadow-lg">
          <nav aria-label="Mobile" className="px-6 py-4">
            <ul className="flex flex-col gap-1">
              {navItems.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    aria-current={pathname === item.href ? "page" : undefined}
                    className={`block rounded px-3 py-2.5 text-base font-medium ${
                      pathname === item.href
                        ? "text-[var(--primary)]"
                        : "text-[#f2efe9] hover:bg-[#14161a]"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            <button
              type="button"
              onClick={openQuote}
              className="mt-3 w-full inline-flex items-center justify-center rounded-[8px] bg-[var(--primary)] text-[var(--primary-foreground)] px-5 py-3 text-sm font-semibold"
            >
              Book a Detail
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}