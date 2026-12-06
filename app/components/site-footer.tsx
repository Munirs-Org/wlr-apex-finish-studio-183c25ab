import Link from "next/link";
import { siteConfig } from "../../site-config";

const navigationLinks = [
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
  const logoSrc = siteConfig.footer?.logoImageSrc || "/assets/brand/logo.png";
  const siteName = siteConfig.footer?.siteName || "Apex Finish Studio";

  return (
    <footer className="w-full bg-[#14161a] border-t border-[#2a2d33]">
      <div className="mx-auto max-w-7xl px-6 py-14 sm:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand block */}
          <div>
            <Link href="/" className="inline-flex items-center">
              <img
                src={logoSrc}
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
            <h2 className="text-xs font-semibold uppercase tracking-widest text-[#e0a32e]">
              Navigation
            </h2>
            <ul className="mt-4 space-y-2.5">
              {navigationLinks.map((link) => (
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
            <h2 className="text-xs font-semibold uppercase tracking-widest text-[#e0a32e]">
              Locations
            </h2>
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
            <h2 className="text-xs font-semibold uppercase tracking-widest text-[#e0a32e]">
              Contact
            </h2>
            <ul className="mt-4 space-y-2.5">
              {contact?.phone ? (
                <li>
                  <a
                    href={`tel:${contact.phone.replace(/[^0-9]/g, "")}`}
                    className="text-sm text-[#f2efe9]/80 transition-colors hover:text-[#e0a32e]"
                  >
                    {contact.phone}
                  </a>
                </li>
              ) : null}
              {contact?.email ? (
                <li>
                  <a
                    href={`mailto:${contact.email}`}
                    className="text-sm text-[#f2efe9]/80 transition-colors hover:text-[#e0a32e]"
                  >
                    {contact.email}
                  </a>
                </li>
              ) : null}
              {contact?.address ? (
                <li>
                  <Link
                    href="/contact"
                    className="text-sm text-[#f2efe9]/80 transition-colors hover:text-[#e0a32e]"
                  >
                    {contact.address}
                  </Link>
                </li>
              ) : null}
              {contact?.serviceAreas?.length ? (
                <li className="pt-2 text-sm text-[#f2efe9]/60">
                  Serving {contact.serviceAreas.join(" · ")}
                </li>
              ) : null}
            </ul>
          </div>
        </div>

        {/* Legal bar */}
        <div className="mt-12 border-t border-[#2a2d33] pt-6">
          <p className="text-xs text-[#f2efe9]/50">
            © 2026 {siteName}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
