"use client";
// Renders the site's honest proof from GET /api/conversion-proof (the Worker reads lib/site-config.json's
// conversion.proof switches and counts real, non-probe completed sessions in the site's own D1 for the last
// 7 days). Only live blocks with real items render; a zero count is never shown as social proof and no count,
// quote or name is ever typed here.
import { useEffect, useState } from "react";

type ProofItem = Record<string, unknown>;
type Proof = {
  usage?: { switch?: string; window_days?: number; count?: number; sessions?: number };
  testimonials?: { switch?: string; items?: ProofItem[] };
  showcase?: { switch?: string; items?: ProofItem[] };
  hidden_outputs?: string[];
};

const text = (value: unknown): string => (typeof value === "string" ? value.trim() : "");

export function ConversionProof(): React.ReactElement | null {
  const [proof, setProof] = useState<Proof | null>(null);

  useEffect(() => {
    let alive = true;
    fetch("/api/conversion-proof", { headers: { accept: "application/json" }, cache: "no-store" })
      .then((response) => (response.ok ? response.json() : null))
      .then((data: Proof | null) => {
        if (alive && data && typeof data === "object") setProof(data);
      })
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, []);

  if (!proof) return null;

  const days = Number(proof.usage?.window_days) > 0 ? Number(proof.usage?.window_days) : 7;
  const count = proof.usage?.switch === "live" ? Math.max(0, Number(proof.usage?.count) || 0) : 0;
  const sessions = proof.usage?.switch === "live" ? Math.max(0, Number(proof.usage?.sessions) || 0) : 0;
  const testimonials =
    proof.testimonials?.switch === "live"
      ? (proof.testimonials.items ?? []).filter((item) => text(item.quote) || text(item.text))
      : [];
  const showcase =
    proof.showcase?.switch === "live"
      ? (proof.showcase.items ?? []).filter((item) => text(item.title) || text(item.text))
      : [];

  if (count === 0 && sessions === 0 && testimonials.length === 0 && showcase.length === 0) return null;

  return (
    <section className="conversion-proof" aria-label="Real use of this site" data-conversion-proof="live">
      {count > 0 ? (
        <p data-proof-usage="">
          {count} timer session{count === 1 ? "" : "s"} completed on this site in the last {days} days.
        </p>
      ) : sessions > 0 ? (
        <p data-proof-usage="">
          {sessions} timer session{sessions === 1 ? "" : "s"} started on this site in the last {days} days.
        </p>
      ) : null}
      {testimonials.length > 0 ? (
        <ul data-proof-testimonials="">
          {testimonials.map((item, index) => (
            <li key={index}>
              <blockquote>{text(item.quote) || text(item.text)}</blockquote>
              {text(item.name) ? <cite>{text(item.name)}</cite> : null}
            </li>
          ))}
        </ul>
      ) : null}
      {showcase.length > 0 ? (
        <ul data-proof-showcase="">
          {showcase.map((item, index) => (
            <li key={index}>
              {text(item.title) ? <strong>{text(item.title)}</strong> : null}
              {text(item.text) ? <span>{text(item.text)}</span> : null}
            </li>
          ))}
        </ul>
      ) : null}
    </section>
  );
}
