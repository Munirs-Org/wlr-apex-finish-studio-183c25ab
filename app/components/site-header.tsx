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
      style={{ backgroundColor: "rgba(11,12,14,0.95)" }}
    >
      <div className="mx-auto max-w-7xl px-6 flex h-20 items-center justify-between gap-6">
        {/* Brand lockup */}
        <Link
          href="/"
          className="flex items-center shrink-0"
          aria-label="Apex Finish Studio home"
        >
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
        <nav
          aria-label="Primary"
          className="hidden md:flex flex-1 justify-center"
        >
          <ul className="flex items-center gap-1 lg:gap-2">
            {navItems.map((item, i) => {
              const active =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);
              return (
                <li key={item.href} className="flex items-center">
                  {i > 0 && (
                    <span
                      aria-hidden="true"
                      className="mx-2 text-[#2a2d33] select-none"
                    >
                      ·
                    </span>
                  )}
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={`px-2 py-1 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e0a32e] rounded-sm ${
                      active
                        ? "text-[#e0a32e]"
                        : "text-[#f2efe9] hover:text-[#e0a32e]"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* CTA */}
        <div className="hidden md:block shrink-0">
          <button
            type="button"
            onClick={openQuote}
            className="inline-flex items-center justify-center rounded-lg bg-[var(--primary)] text-[var(--primary-foreground)] px-5 py-2.5 text-sm font-semibold transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e0a32e] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0b0c0e]"
          >
            Book a Detail
          </button>
        </div>

        {/* Mobile toggle */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label={open ? "Close menu" : "Open menu"}
          className="md:hidden inline-flex items-center justify-center p-2 text-[#f2efe9] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e0a32e] rounded-sm"
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile drawer */}
      {open && (
        <div className="md:hidden border-t border-[#2a2d33] bg-[#0b0c0e]">
          <nav aria-label="Mobile" className="px-6 py-4">
            <ul className="flex flex-col gap-1">
              {navItems.map((item) => {
                const active =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(item.href);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      onClick={() => setOpen(false)}
                      className={`block px-2 py-2.5 text-base font-medium rounded-md ${
                        active
                          ? "text-[#e0a32e]"
                          : "text-[#f2efe9] hover:text-[#e0a32e]"
                      }`}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
            <button
              type="button"
              onClick={openQuote}
              className="mt-3 w-full inline-flex items-center justify-center rounded-lg bg-[var(--primary)] text-[var(--primary-foreground)] px-5 py-3 text-sm font-semibold"
            >
              Book a Detail
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}