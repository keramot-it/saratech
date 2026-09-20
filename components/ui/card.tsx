import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/utils/cn";

export function Card({ className, ...props }: ComponentProps<"div">) {
  return <div className={cn("card-surface", className)} {...props} />;
}

export function Badge({
  children,
  className,
  tone = "default",
}: {
  children: ReactNode;
  className?: string;
  tone?: "default" | "rose" | "dark";
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[0.7rem] font-medium tracking-[0.12em] uppercase",
        tone === "default" && "bg-mist text-peri",
        tone === "rose" && "bg-rose-soft text-rose-deep",
        tone === "dark" && "bg-white/10 text-white/80",
        className,
      )}
    >
      {children}
    </span>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  lead,
  align = "left",
  dark = false,
  className,
}: {
  eyebrow: string;
  title: ReactNode;
  lead?: string;
  align?: "left" | "center";
  dark?: boolean;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "max-w-2xl",
        align === "center" && "mx-auto text-center",
        className,
      )}
    >
      <p className={cn("eyebrow", dark && "text-white/50!")}>{eyebrow}</p>
      <h2
        className={cn(
          "mt-3 text-balance font-display text-3xl font-semibold leading-[1.15] tracking-tight sm:text-4xl",
          dark ? "text-white" : "text-ink",
        )}
      >
        {title}
      </h2>
      {lead && (
        <p className={cn("mt-4 text-[1.05rem] leading-relaxed", dark ? "text-white/70" : "text-muted")}>
          {lead}
        </p>
      )}
    </div>
  );
}
