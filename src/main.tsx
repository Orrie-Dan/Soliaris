import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import { BrowserRouter } from "react-router";
// Latin subset only: all site copy is English (incl. é/ô etc.); other scripts fall back to system fonts.
import "@fontsource/manrope/latin-600.css";
import "@fontsource/manrope/latin-700.css";
import "@fontsource/manrope/latin-800.css";
import "@fontsource/inter/latin-400.css";
import "@fontsource/inter/latin-500.css";
import "@fontsource/inter/latin-600.css";
import "@fontsource/inter/latin-700.css";
import "@fontsource/libre-baskerville/latin-400.css";
import "@fontsource/libre-baskerville/latin-700.css";
import "./globals.css";
import App from "./App";
import { initAnalytics } from "./analytics";
import { GA_MEASUREMENT_ID } from "./siteConfig";

const root = document.getElementById("root")!;
const app = (
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
);

// Built pages arrive pre-rendered (scripts/prerender.mjs), so attach to that HTML; the dev server serves an empty root.
if (root.hasChildNodes()) hydrateRoot(root, app);
else createRoot(root).render(app);

// The consent banner is appended to <body>, outside the hydrated root.
initAnalytics({ measurementId: GA_MEASUREMENT_ID, privacyHref: "/privacy" });
