import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { projects } from "@/lib/content/projects";
import { SectionHeading } from "@/components/ui/card";
import { ButtonLink } from "@/components/ui/button";
import { Stagger, StaggerItem } from "@/components/motion/reveal";

/** Featured case studies — first project large, the rest in a grid. */
export function FeaturedProjects() {
  const [lead, ...rest] = projects;

  return (
    <section className="border-t border-line bg-mist py-20 lg:py-28">
      <div className="container-site">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            eyebrow="Case studies"
            title="We turned their ideas into reality"
            lead="Real products, shipped to real users across Japan, Bangladesh and Africa."
          />
          <ButtonLink href="/projects" variant="outline" className="shrink-0">
            All projects <ArrowRight className="size-4" />
          </ButtonLink>
        </div>

        <Stagger className="mt-14 grid gap-5 lg:grid-cols-2">
          <StaggerItem className="lg:row-span-2">
            <Link
              href={`/projects/${lead.slug}`}
              className="group flex h-full flex-col overflow-hidden rounded-(--radius-card) border border-line bg-white shadow-(--shadow-soft) transition-all duration-300 hover:-translate-y-1 hover:shadow-(--shadow-lift)"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-mist">
                <Image
                  src={lead.thumbnail}
                  alt={`${lead.name} app thumbnail`}
                  fill
                  sizes="(min-width: 1024px) 36rem, 100vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-1 flex-col p-7">
                <span className="font-mono text-[0.7rem] tracking-[0.16em] text-rose uppercase">
                  {lead.category}
                </span>
                <h3 className="mt-2.5 font-display text-2xl font-semibold text-ink transition-colors group-hover:text-indigo">
                  {lead.name}
                </h3>
                <p className="mt-2 flex-1 text-[0.95rem] leading-relaxed text-muted">
                  {lead.tagline}
                </p>
                <dl className="mt-6 grid grid-cols-3 gap-3 border-t border-line pt-5">
                  <div>
                    <dt className="font-mono text-[0.62rem] tracking-[0.14em] text-peri uppercase">
                      Country
                    </dt>
                    <dd className="mt-1 text-[0.85rem] font-medium text-ink">{lead.country}</dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[0.62rem] tracking-[0.14em] text-peri uppercase">
                      Team
                    </dt>
                    <dd className="mt-1 text-[0.85rem] font-medium text-ink">{lead.teamSize}</dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[0.62rem] tracking-[0.14em] text-peri uppercase">
                      Timeline
                    </dt>
                    <dd className="mt-1 text-[0.85rem] font-medium text-ink">{lead.timeline}</dd>
                  </div>
                </dl>
              </div>
            </Link>
          </StaggerItem>

          {rest.map((project) => (
            <StaggerItem key={project.slug}>
              <Link
                href={`/projects/${project.slug}`}
                className="group flex h-full gap-6 rounded-(--radius-card) border border-line bg-white p-5 shadow-(--shadow-soft) transition-all duration-300 hover:-translate-y-1 hover:shadow-(--shadow-lift)"
              >
                <div className="relative size-28 shrink-0 overflow-hidden rounded-xl bg-mist sm:size-32">
                  <Image
                    src={project.thumbnail}
                    alt={`${project.name} app thumbnail`}
                    fill
                    sizes="8rem"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="min-w-0">
                  <span className="font-mono text-[0.68rem] tracking-[0.16em] text-rose uppercase">
                    {project.category}
                  </span>
                  <h3 className="mt-1.5 font-display text-lg font-semibold text-ink transition-colors group-hover:text-indigo">
                    {project.name}
                  </h3>
                  <p className="mt-1.5 line-clamp-2 text-[0.88rem] leading-relaxed text-muted">
                    {project.tagline}
                  </p>
                  <p className="mt-3 font-mono text-[0.66rem] tracking-[0.14em] text-peri uppercase">
                    {project.country} · {project.timeline}
                  </p>
                </div>
              </Link>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
