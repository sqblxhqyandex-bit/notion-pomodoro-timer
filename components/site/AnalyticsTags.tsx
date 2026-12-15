"use client";
// Loads the site's analytics tags from lib/site-config.json `analyticsTags` on the production site only, never on a
// preview. Renders nothing: the vendor tags are appended in an effect with document.createElement, and each vendor's
// bootstrap (window.dataLayer / window.gtag) is ordinary code here — no <Script>, no dangerouslySetInnerHTML.
// The measurement kit (lib/shipsite-events.ts) reports page_view and every funnel step through window.gtag.
import { useEffect } from "react";
import siteConfig from "../../lib/site-config.json";

type Tags = { ga4?: string; gtm?: string; plausible?: string; clarity?: string };

export function AnalyticsTags(): null {
  useEffect(() => {
    if (process.env.NEXT_PUBLIC_BUILD_ENV !== "production") return;
    const tags = ((siteConfig as { analyticsTags?: Tags }).analyticsTags || {}) as Tags;
    const w = window as unknown as {
      dataLayer?: unknown[];
      gtag?: (...args: unknown[]) => void;
      plausible?: (...args: unknown[]) => void;
      clarity?: (...args: unknown[]) => void;
    };

    if (tags.ga4 && /^G-[A-Z0-9]+$/i.test(tags.ga4)) {
      w.dataLayer = w.dataLayer || [];
      w.gtag =
        w.gtag ||
        function () {
          // GA4 requires the arguments object itself (not a rest array) to be pushed.
          w.dataLayer!.push(arguments);
        };
      const script = document.createElement("script");
      script.async = true;
      script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(tags.ga4)}`;
      document.head.appendChild(script);
      // page_view is reported by the measurement kit as a gtag event, so the automatic one is off to avoid doubles.
      w.gtag("js", new Date());
      w.gtag("config", tags.ga4, { send_page_view: false });
    }

    if (tags.gtm && /^GTM-[A-Z0-9]+$/i.test(tags.gtm)) {
      const script = document.createElement("script");
      script.async = true;
      script.src = `https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(tags.gtm)}`;
      document.head.appendChild(script);
    }

    if (tags.plausible && /^[a-z0-9.-]+$/i.test(tags.plausible)) {
      const script = document.createElement("script");
      script.defer = true;
      script.dataset.domain = tags.plausible;
      script.src = "https://plausible.io/js/script.js";
      document.head.appendChild(script);
    }

    if (tags.clarity && /^[a-z0-9]+$/i.test(tags.clarity)) {
      w.clarity =
        w.clarity ||
        function () {
          (w.clarity as unknown as { q?: unknown[] }).q ||= [];
          (w.clarity as unknown as { q: unknown[] }).q.push(arguments);
        };
      const script = document.createElement("script");
      script.async = true;
      script.src = `https://www.clarity.ms/tag/${encodeURIComponent(tags.clarity)}`;
      document.head.appendChild(script);
    }
  }, []);
  return null;
}
