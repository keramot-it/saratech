"use client";

import { useEffect, useRef } from "react";

/**
 * Calendly inline scheduler — the same booking widget the WordPress site
 * embedded ("Schedule a meeting" popup). The script loads lazily and only
 * on this page.
 */
export function CalendlyEmbed({ url, height = 700 }: { url: string; height?: number }) {
  const container = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = container.current;
    if (!el) return;

    el.innerHTML = "";

    const widget = document.createElement("div");
    widget.className = "calendly-inline-widget";
    widget.dataset.url = `${url}?hide_gdpr_banner=1`;
    widget.style.minWidth = "320px";
    widget.style.height = `${height}px`;
    el.appendChild(widget);

    const script = document.createElement("script");
    script.src = "https://assets.calendly.com/assets/external/widget.js";
    script.async = true;
    el.appendChild(script);

    return () => {
      el.innerHTML = "";
    };
  }, [url, height]);

  return (
    <div
      ref={container}
      className="overflow-hidden rounded-(--radius-card) border border-line bg-white shadow-(--shadow-soft)"
      aria-label="Calendly scheduling widget — book a one-hour meeting with SARA Tech"
    />
  );
}
