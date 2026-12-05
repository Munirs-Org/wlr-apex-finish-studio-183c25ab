import Link from "next/link";
import { siteConfig } from "../../site-config";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
  { label: "FAQ", href: "/faq" },
  { label: "Services", href: "/services" },
  { label: "Service Areas", href: "/service-areas" },
];

export default function SiteFooter() {
  const contact = siteConfig.footer?.contact ?? null;

  return (
    <footer className="w-full border-t border-[#2a2d33] bg-[#14161a] text-[#f2efe9]">
      <div className="mx-auto max-w-7xl px-6 py-14 sm:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand block */}
          <div>
            <Link href="/" className="inline-flex items-center">
              <img
                src="/assets/brand/logo.png"
                alt="Apex Finish Studio logo"
                loading="eager"
                decoding="sync"
                className="h-9 w-auto max-w-[200px] object-contain sm:h-10"
              />
              <span className="sr-only">Apex Finish Studio</span>
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-[#f2efe9]/70">
              Apex Finish Studio is a precision automotive detailing studio in
              Scottsdale, AZ specializing in interior detail, exterior detail,
              full car detailing, PPF clear bra installation, multi-stage paint
              correction, and ceramic coating for daily drivers, luxury
              vehicles, and exotics.
            </p>
          </div>

          {/* Navigation */}
          <nav aria-label="Footer">
            <h3 className="text-sm font-semibold uppercase tracking-wide text-[#e0a32e]">
              Navigation
            </h3>
            <ul className="mt-4 space-y-2.5">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-[#f2efe9]/80 transition-colors hover:text-[#e0a32e]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Locations */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wide text-[#e0a32e]">
              Locations
            </h3>
            <ul className="mt-4 space-y-2.5">
              {(siteConfig.footer?.contact?.serviceAreas ?? []).map((area) => (
                <li key={area}>
                  <Link
                    href="/service-areas"
                    className="text-sm text-[#f2efe9]/80 transition-colors hover:text-[#e0a32e]"
                  >
                    {area}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wide text-[#e0a32e]">
              Contact
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#f2efe9]/80">
              {contact?.phone ? (
                <li>
                  <a
                    href={`tel:${contact.phone.replace(/[^0-9]/g, "")}`}
                    className="transition-colors hover:text-[#e0a32e]"
                  >
                    {contact.phone}
                  </a>
                </li>
              ) : null}
              {contact?.email ? (
                <li>
                  <a
                    href={`mailto:${contact.email}`}
                    className="break-all transition-colors hover:text-[#e0a32e]"
                  >
                    {contact.email}
                  </a>
                </li>
              ) : null}
              {contact?.address ? (
                <li>
                  <Link
                    href="/contact"
                    className="transition-colors hover:text-[#e0a32e]"
                  >
                    {contact.address}
                  </Link>
                </li>
              ) : null}
            </ul>
          </div>
        </div>

        {/* Legal bar */}
        <div className="mt-12 border-t border-[#2a2d33] pt-6">
          <p className="text-xs text-[#f2efe9]/60">
            {siteConfig.footer?.legal ??
              "© 2026 Apex Finish Studio. All rights reserved."}
          </p>
        </div>
      </div>
    </footer>
  );
}
