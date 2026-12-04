/**
 * site-config — the per-site content boundary (spec §3.2, Q9): chrome
 * components are generic STRUCTURE owned by the registry; everything a
 * visitor reads (nav links, logo, CTA, footer columns, contact) lives HERE.
 * Edit this file for site-wide content changes. Placeholder structure is
 * honest by design (D-017) — fill it with real site content, never fake data.
 */
const REGISTRY_SYNC_ITEMS = [
  "wlr-theme",
  "use-analytics",
  "bind-analytics",
  "button",
  "card",
  "hero-block",
  "wlr-header",
  "wlr-nav",
  "wlr-footer",
  "wlr-themed-footer",
] as const;
import type { WlrFooterProps } from "./components/chrome/wlr-footer";
import type { WlrHeaderProps } from "./components/chrome/wlr-header";

export interface SiteConfig {
  header: WlrHeaderProps;
  footer: WlrFooterProps & { footerVariants?: string[] };
}

export const siteConfig: SiteConfig = {
  header: {
    siteName: "Apex Finish Studio",
    logoImageSrc: "/assets/brand/logo.png",
    nav: { links: [{"label":"Home","href":"/"},{"label":"About","href":"/about"},{"label":"Contact","href":"/contact"},{"label":"Services","href":"/services"},{"label":"Service Areas","href":"/service-areas"}] },
    cta: {"label":"Book a Detail","href":"/contact","action":"open_modal","target":"popup-get-a-quote","variant":"pill"},
    topBar: {"background":"#3871b0","phone":"(480) 555-0182","email":"bookings@apexfinishstudio.com","promoText":"Scottsdale · AZ · Paradise Valley · AZ"},
    headerBackground: "#0b0c0e",
    navAlignment: "center",
  },
  footer: {
    siteName: "Apex Finish Studio",
    columns: [{"title":"Navigation","links":[{"label":"Home","href":"/"},{"label":"About","href":"/about"},{"label":"Contact","href":"/contact"},{"label":"Services","href":"/services"},{"label":"Service Areas","href":"/service-areas"}]},{"title":"Locations","links":[{"label":"Scottsdale","href":"/contact"},{"label":"AZ","href":"/contact"},{"label":"Paradise Valley","href":"/contact"},{"label":"AZ","href":"/contact"},{"label":"Phoenix","href":"/contact"},{"label":"AZ","href":"/contact"}]},{"title":"Contact","links":[{"label":"(480) 555-0182","href":"tel:4805550182"},{"label":"7420 E Camelback Rd, Suite 110, Scottsdale, AZ 85251","href":"/contact"}]}],
    footerVariants: [],
    backgroundColor: "#14161a",
    logoImageSrc: "/assets/brand/logo.png",
    contact: {"phone":"(480) 555-0182","address":"7420 E Camelback Rd, Suite 110, Scottsdale, AZ 85251","serviceAreas":["Scottsdale","AZ","Paradise Valley","AZ","Phoenix","AZ"],"email":"bookings@apexfinishstudio.com"},
    legal: "© 2026 Apex Finish Studio. All rights reserved.",
  },
};
