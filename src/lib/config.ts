// Site-wide constants. Everything a future editor is likely to change lives here.

export const BRAND_NAME = "Kind Logic Group";
export const BRAND_SHORT = "KLG";
export const BRAND_TAGLINE = "Donor tools and AI help for mission-driven organizations";

// Public origin, used for canonical URLs, sitemap, robots and structured data.
// Set NEXT_PUBLIC_SITE_URL once the real domain is connected. Until then the Vercel
// production alias for this repo is assumed.
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://klg-homepage.vercel.app";

// The AEO visibility tool is a separate site. This homepage links to it; it never re-implements it.
export const AEO_TOOL_URL = process.env.NEXT_PUBLIC_AEO_TOOL_URL ?? "https://report.kindlogicgroup.com";
export const FREE_REPORT_URL = `${AEO_TOOL_URL}/#get-report`;

// Where "Book a call" goes. Mark's existing public Calendly link is used until a KLG-specific
// event type exists; override with NEXT_PUBLIC_BOOKING_URL.
export const BOOKING_URL =
  process.env.NEXT_PUBLIC_BOOKING_URL ?? "https://calendly.com/markbsolomon/30min";

// Public contact address. Same inbox the AEO tool site uses; override before go-live if needed.
export const CONTACT_EMAIL = process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "hello@kindlogicgroup.com";

// Where the contact form (homepage + /contact) submits to: the "KLG Homepage Contact Form" n8n
// workflow, which upserts the contact in GHL with SMS-consent tags. Override with
// NEXT_PUBLIC_CONTACT_FORM_URL if the n8n instance or webhook path ever changes.
export const CONTACT_FORM_URL =
  process.env.NEXT_PUBLIC_CONTACT_FORM_URL ??
  "https://solobusinessdude.app.n8n.cloud/webhook/klg-contact-form";

// The one real price on the site. Everything else is "contact us" until Mark sets numbers.
export const AEO_PRICE_PER_MONTH = "$579";

// The $579 covers one location. Every additional location adds this flat amount per month.
// Anywhere the site shows the $579, it must also say this (decided by Mark, 2026-11-08).
export const AEO_EXTRA_LOCATION_PRICE_PER_MONTH = "$49";

// AskReady (weekly grant search) add-on. One posted price, same for every organization.
export const ASKREADY_PRICE_PER_MONTH = "$199";

// Where "Start AskReady" goes: the GoHighLevel order page for the AskReady add-on.
// Override with NEXT_PUBLIC_ASKREADY_ORDER_URL if the checkout path changes.
export const ASKREADY_ORDER_URL =
  process.env.NEXT_PUBLIC_ASKREADY_ORDER_URL ?? "https://pay.kindlogicgroup.com/askready";

// Freshness signal. Bump this whenever page copy changes; it feeds the visible "Last updated"
// line, the article:modified_time meta tag and dateModified in JSON-LD (all three are what the
// AEO readiness check reads).
export const LAST_UPDATED = "2026-12-13";
export const LAST_UPDATED_LABEL = "December 13, 2026";

// Location and service area, written in plain text on the site (readiness check: location visible).
export const HOME_CITY = "Longmont";
export const HOME_STATE = "Colorado";
export const SERVICE_AREA = "Colorado's Front Range";
export const SERVICE_AREA_LONG =
  "Based in Longmont, Colorado. Working with nonprofits along the Front Range in person and across the United States remotely.";
// Longmont's coordinates, shown in the footer as a drafting-sheet flourish (decorative, aria-hidden).
export const HOME_COORDINATES = "40.17° N, 105.10° W";

// Who the firm is for, said the same way everywhere. The $1M–$30M revenue band that shaped who
// we target is internal — visitors never see a dollar figure, just the qualitative version.
export const AUDIENCE = "mission-driven nonprofits";

export const AI_ENGINES = ["ChatGPT", "Claude", "Gemini", "Grok", "Perplexity", "Google AI Mode"] as const;

export const NAV_LINKS = [
  { href: "/services", label: "How we help" },
  { href: "/about", label: "About" },
  { href: "/pricing", label: "Pricing" },
  { href: "/contact", label: "Contact" },
] as const;
