import Link from "next/link";
import { Phone, MapPin, Mail } from "lucide-react";
import { siteConfig } from "../../site-config";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Service Areas", href: "/service-areas" },
  { label: "Contact", href: "/contact" },
];

const locations = [
  { label: "Scottsdale, AZ", href: "/service-areas" },
  { label: "Paradise Valley, AZ", href: "/service-areas" },
  { label: "Phoenix, AZ", href: "/service-areas" },
];

export default function SiteFooter() {
  const contact = siteConfig.footer?.contact;

  return (
    <footer className="w-full bg-[#14161a] border-t border-[#2a2d33] text-[#f2efe9]">
      <div className="mx-auto max-w-7xl px-6 py-14 sm:py-16">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <Link href="/" className="inline-flex items-center">
              <img
                src={siteConfig.footer?.logoImageSrc ?? "/assets/brand/logo.png"}
                alt="Apex Finish Studio logo"
                loading="eager"
                decoding="sync"
                className="h-9 sm:h-10 w-auto max-w-[200px] object-contain"
              />
              <span className="sr-only">Apex Finish Studio</span>
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-[#f2efe9]/60 max-w-[28ch]">
              Precision automotive detailing, paint correction, and ceramic
              protection in Scottsdale, AZ.
            </p>
          </div>

          {/* Navigation */}
          <nav aria-label="Footer">
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#e0a32e]">
              Navigation
            </h3>
            <ul className="mt-4 space-y-2.5">
              {navLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-[#f2efe9]/70 transition-colors hover:text-[#e0a32e]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Locations */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#e0a32e]">
              Locations
            </h3>
            <ul className="mt-4 space-y-2.5">
              {locations.map((loc) => (
                <li key={loc.label}>
                  <Link
                    href={loc.href}
                    className="text-sm text-[#f2efe9]/70 transition-colors hover:text-[#e0a32e]"
                  >
                    {loc.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#e0a32e]">
              Contact
            </h3>
            <ul className="mt-4 space-y-3">
              {contact?.phone ? (
                <li>
                  <a
                    href={`tel:${contact.phone.replace(/[^0-9]/g, "")}`}
                    className="flex items-start gap-2.5 text-sm text-[#f2efe9]/70 transition-colors hover:text-[#e0a32e]"
                  >
                    <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#e0a32e]" aria-hidden="true" />
                    <span className="tabular-nums">{contact.phone}</span>
                  </a>
                </li>
              ) : null}
              {contact?.email ? (
                <li>
                  <a
                    href={`mailto:${contact.email}`}
                    className="flex items-start gap-2.5 text-sm text-[#f2efe9]/70 transition-colors hover:text-[#e0a32e]"
                  >
                    <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#e0a32e]" aria-hidden="true" />
                    <span>{contact.email}</span>
                  </a>
                </li>
              ) : null}
              {contact?.address ? (
                <li>
                  <Link
                    href="/contact"
                    className="flex items-start gap-2.5 text-sm text-[#f2efe9]/70 transition-colors hover:text-[#e0a32e]"
                  >
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#e0a32e]" aria-hidden="true" />
                    <span>{contact.address}</span>
                  </Link>
                </li>
              ) : null}
            </ul>
          </div>
        </div>

        {/* Legal bar */}
        <div className="mt-12 border-t border-[#2a2d33] pt-6">
          <p className="text-xs text-[#f2efe9]/50">
            {siteConfig.footer?.legal ?? "© 2026 Apex Finish Studio. All rights reserved."}
          </p>
        </div>
      </div>
    </footer>
  );
}
