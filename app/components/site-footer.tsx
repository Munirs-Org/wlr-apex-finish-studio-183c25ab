import Link from "next/link";
import { Phone, MapPin, Mail } from "lucide-react";
import { siteConfig } from "../../site-config";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
  { label: "FAQ", href: "/faq" },
  { label: "Services", href: "/services" },
  { label: "Service Areas", href: "/service-areas" },
];

const locationLinks = [
  { label: "Scottsdale, AZ", href: "/contact" },
  { label: "Paradise Valley, AZ", href: "/contact" },
  { label: "Phoenix, AZ", href: "/contact" },
];

export default function SiteFooter() {
  const contact = siteConfig.footer?.contact;
  const siteName = siteConfig.footer?.siteName ?? "Apex Finish Studio";

  return (
    <footer className="w-full bg-[#14161a] border-t border-[#2a2d33] text-[#f2efe9]">
      <div className="mx-auto max-w-7xl px-6 py-14">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand block */}
          <div>
            <Link href="/" className="inline-flex items-center">
              <img
                src={siteConfig.footer?.logoImageSrc ?? "/assets/brand/logo.png"}
                alt={`${siteName} logo`}
                loading="eager"
                decoding="sync"
                className="h-9 sm:h-10 w-auto max-w-[200px] object-contain"
              />
              <span className="sr-only">{siteName}</span>
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-[#f2efe9]/70">
              {siteName} is a precision automotive detailing studio in
              Scottsdale, AZ specializing in interior detail, exterior detail,
              full car detailing, PPF clear bra installation, multi-stage paint
              correction, and ceramic coating for daily drivers, luxury
              vehicles, and exotics.
            </p>
          </div>

          {/* Navigation */}
          <nav aria-label="Footer">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-[#e0a32e]">
              Navigation
            </h3>
            <ul className="mt-4 space-y-2.5">
              {navLinks.map((link) => (
                <li key={link.label}>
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
            <h3 className="text-sm font-semibold uppercase tracking-wider text-[#e0a32e]">
              Locations
            </h3>
            <ul className="mt-4 space-y-2.5">
              {locationLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-[#f2efe9]/80 transition-colors hover:text-[#e0a32e]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-[#e0a32e]">
              Contact
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-[#f2efe9]/80">
              {contact?.phone ? (
                <li className="flex items-start gap-2">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#e0a32e]" aria-hidden="true" />
                  <a
                    href="tel:4805550182"
                    className="transition-colors hover:text-[#e0a32e]"
                  >
                    {contact.phone}
                  </a>
                </li>
              ) : null}
              {contact?.email ? (
                <li className="flex items-start gap-2">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#e0a32e]" aria-hidden="true" />
                  <a
                    href={`mailto:${contact.email}`}
                    className="break-all transition-colors hover:text-[#e0a32e]"
                  >
                    {contact.email}
                  </a>
                </li>
              ) : null}
              {contact?.address ? (
                <li className="flex items-start gap-2">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#e0a32e]" aria-hidden="true" />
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
          <p className="text-center text-xs text-[#f2efe9]/60">
            © 2026 {siteName}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
