import { isValidMeasurementId } from "./analytics";

/**
 * Company contact details shown on the Contact page and in the footer.
 * PLACEHOLDERS — replace every value below with the real details before launch.
 */
export const CONTACT = {
  email: "info@soliaris.com",
  phone: "+220 000 0000",
  address: ["Street address", "Banjul, The Gambia"],
};

/**
 * Public site address, used for canonical links, social-share tags and the sitemap.
 * PLACEHOLDER — set VITE_SITE_URL (no trailing slash) in Vercel once the domain is known.
 */
export const SITE_URL = ((import.meta.env.VITE_SITE_URL as string | undefined) ?? "https://www.example.com").replace(/\/+$/, "");

/** Image shown when a page is shared (WhatsApp, LinkedIn, X…). 1200×630. */
export const SHARE_IMAGE = "/images/share.jpg";


/** Formspree endpoint (https://formspree.io/f/<id>), set in .env as VITE_FORM_ENDPOINT. */
export const FORM_ENDPOINT = import.meta.env.VITE_FORM_ENDPOINT as string | undefined;

/**
 * GA4 measurement ID (G-XXXXXXX), set as VITE_GA_MEASUREMENT_ID. Empty keeps analytics off;
 * when set, a consent banner appears and Google Analytics loads only after the visitor accepts.
 */
export const GA_MEASUREMENT_ID = import.meta.env.VITE_GA_MEASUREMENT_ID as string | undefined;

/**
 * Last-updated date shown on the legal pages. The privacy policy gains its analytics
 * wording only once a GA4 ID is configured, so the date moves with it.
 */
export const LEGAL_UPDATED = isValidMeasurementId(GA_MEASUREMENT_ID) ? "7 December 2026" : "1 November 2026";
