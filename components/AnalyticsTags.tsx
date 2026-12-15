"use client";
// Loads the owner's analytics tags from lib/site-config.json (key analyticsTags)
// on the production build only. Shipsite keeps analyticsTags current, so a new
// or changed id goes live from the config with no code change. Each platform is
// loaded only when the owner has it. The vendor bootstraps are ordinary code in
// the effect, never script text, and every tag is appended to document.head.
import { useEffect } from "react";
import siteConfig from "../lib/site-config.json";

type AnalyticsTagsConfig = {
  ga4?: string;
  clarity?: string;
  cloudflare?: string;
  gtm?: string;
  plausible?: { src?: string; domain?: string };
};

function appendScript(src: string, attrs?: Record<string, string>): void {
  const script = document.createElement("script");
  script.async = true;
  if (attrs) {
    for (const [name, value] of Object.entries(attrs)) script.setAttribute(name, value);
  }
  script.src = src;
  document.head.appendChild(script);
}

export function AnalyticsTags(): null {
  useEffect(() => {
    if (process.env.NEXT_PUBLIC_BUILD_ENV !== "production") return;
    const w = window as unknown as Record<string, any>;
    if (w.__shipsiteAnalyticsTags) return;
    w.__shipsiteAnalyticsTags = true;

    const tags: AnalyticsTagsConfig = (siteConfig as { analyticsTags?: AnalyticsTagsConfig }).analyticsTags || {};

    if (tags.ga4) {
      w.dataLayer = w.dataLayer || [];
      w.gtag = function gtag() {
        w.dataLayer.push(arguments);
      };
      w.gtag("js", new Date());
      w.gtag("config", tags.ga4);
      appendScript("https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(tags.ga4));
    }

    if (tags.clarity) {
      w.clarity = w.clarity || function clarity() {
        (w.clarity.q = w.clarity.q || []).push(arguments);
      };
      appendScript("https://www.clarity.ms/tag/" + encodeURIComponent(tags.clarity));
    }

    if (tags.gtm) {
      w.dataLayer = w.dataLayer || [];
      w.dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js" });
      appendScript("https://www.googletagmanager.com/gtm.js?id=" + encodeURIComponent(tags.gtm));
    }

    if (tags.cloudflare) {
      appendScript("https://static.cloudflareinsights.com/beacon.min.js", {
        "data-cf-beacon": JSON.stringify({ token: tags.cloudflare }),
      });
    }

    const plausible = tags.plausible;
    if (plausible && plausible.src) {
      appendScript(plausible.src, plausible.domain ? { "data-domain": plausible.domain } : undefined);
    }
  }, []);

  return null;
}
