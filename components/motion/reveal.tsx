"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * Scroll-reveal without an animation library.
 * A single shared IntersectionObserver flips elements to `.is-visible`;
 * the motion itself is pure CSS (see [data-reveal] in globals.css).
 * Same API as the previous framer-motion implementation — drop-in swap
 * that keeps ~120 KB of JS off every page.
 */

let sharedObserver: IntersectionObserver | null = null;
if (typeof IntersectionObserver !== "undefined") {
  sharedObserver = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          sharedObserver?.unobserve(entry.target);
        }
      }
    },
    { rootMargin: "-48px 0px", threshold: 0.05 },
  );
}

function useReveal<T extends HTMLElement>() {
  const ref = useRef<T | null>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || !sharedObserver) return;
    sharedObserver.observe(el);
    return () => sharedObserver.unobserve(el);
  }, []);
  return ref;
}

export function Reveal({
  children,
  delay = 0,
  y = 24,
  className,
  once = true,
}: {
  children: ReactNode;
  /** seconds */
  delay?: number;
  y?: number;
  className?: string;
  once?: boolean;
}) {
  const ref = useReveal<HTMLDivElement>();
  return (
    <div
      ref={ref}
      data-reveal=""
      className={className}
      style={{ "--reveal-delay": `${delay}s`, "--reveal-y": `${y}px` } as React.CSSProperties}
    >
      {children}
    </div>
  );
}

export function Stagger({
  children,
  className,
  gap = 0.09,
}: {
  children: ReactNode;
  className?: string;
  /** seconds between sibling entrances */
  gap?: number;
}) {
  const ref = useReveal<HTMLDivElement>();
  return (
    <div
      ref={ref}
      data-reveal="stagger"
      className={className}
      style={{ "--stagger-gap": `${gap}s` } as React.CSSProperties}
    >
      {children}
    </div>
  );
}

export function StaggerItem({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return <div className={className}>{children}</div>;
}
