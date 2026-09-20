import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { services } from "@/lib/content/services";
import { SectionHeading } from "@/components/ui/card";
import { ButtonLink } from "@/components/ui/button";
import { Stagger, StaggerItem } from "@/components/motion/reveal";

export function ServicesGrid({
  eyebrow = "Services",
  title = "Complete Software Solutions",
  lead = "We help corporates move like start-ups, and start-ups grow into corporates.",
  showAll = true,
  limit,
}: {
  eyebrow?: string;
  title?: string;
  lead?: string;
  showAll?: boolean;
  limit?: number;
}) {
  const list = limit ? services.slice(0, limit) : services;

  return (
    <section className="py-20 lg:py-28">
      <div className="container-site">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading eyebrow={eyebrow} title={title} lead={lead} />
          {showAll && (
            <ButtonLink href="/services" variant="outline" className="shrink-0">
              View all services <ArrowUpRight className="size-4" />
            </ButtonLink>
          )}
        </div>

        <Stagger className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((service) => (
            <StaggerItem key={service.slug}>
              <Link
                href={`/services/${service.slug}`}
                className="group flex h-full flex-col rounded-(--radius-card) border border-line bg-white p-7 shadow-(--shadow-soft) transition-all duration-300 hover:-translate-y-1 hover:border-peri/40 hover:shadow-(--shadow-lift)"
              >
                <div className="flex items-start justify-between">
                  <Image
                    src={service.icon}
                    alt=""
                    width={56}
                    height={56}
                    className="size-14"
                  />
                  <ArrowUpRight className="size-5 text-peri/50 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-rose" />
                </div>
                <h3 className="mt-6 font-display text-lg font-semibold text-ink transition-colors group-hover:text-indigo">
                  {service.title}
                </h3>
                <p className="mt-3 flex-1 text-[0.92rem] leading-relaxed text-muted">
                  {service.summary}
                </p>
                <p className="mt-6 font-mono text-[0.7rem] tracking-[0.16em] text-peri uppercase transition-colors group-hover:text-rose">
                  Learn more →
                </p>
              </Link>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
