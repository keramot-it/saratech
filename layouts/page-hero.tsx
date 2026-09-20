import Image from "next/image";
import { Reveal } from "@/components/motion/reveal";
import { cn } from "@/utils/cn";

/**
 * Standard hero band for inner pages — eyebrow, display headline, lead,
 * optional actions, and the migrated illustration on the right.
 */
export function PageHero({
  eyebrow,
  title,
  lead,
  image,
  imageAlt,
  actions,
  children,
  compact = false,
}: {
  eyebrow: string;
  title: string;
  lead?: string;
  image?: string;
  imageAlt?: string;
  actions?: React.ReactNode;
  children?: React.ReactNode;
  compact?: boolean;
}) {
  return (
    <section className="relative overflow-hidden border-b border-line">
      <div className="bg-blueprint absolute inset-0" aria-hidden />
      <div
        className="absolute -top-32 -right-24 h-96 w-96 rounded-full bg-peri/10 blur-3xl"
        aria-hidden
      />
      <div className="container-site relative">
        <div
          className={cn(
            "grid items-center gap-10 lg:grid-cols-[1.15fr_1fr]",
            compact ? "py-14 lg:py-20" : "py-16 lg:py-24",
          )}
        >
          <div className="max-w-xl">
            <Reveal>
              <p className="eyebrow">{eyebrow}</p>
              <h1 className="mt-4 text-balance font-display text-4xl font-semibold leading-[1.08] tracking-tight text-ink sm:text-5xl">
                {title}
              </h1>
              {lead && <p className="mt-5 text-[1.1rem] leading-relaxed text-muted">{lead}</p>}
              {actions && <div className="mt-8 flex flex-wrap gap-3">{actions}</div>}
              {children}
            </Reveal>
          </div>
          {image && (
            <Reveal delay={0.15} className="hidden lg:block">
              <div className="relative mx-auto aspect-square max-w-md">
                <Image
                  src={image}
                  alt={imageAlt ?? ""}
                  fill
                  sizes="(min-width: 1024px) 28rem, 0px"
                  priority
                  className="object-contain"
                />
              </div>
            </Reveal>
          )}
        </div>
      </div>
    </section>
  );
}
