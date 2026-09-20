import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "@/layouts/page-hero";
import { CtaBand } from "@/sections/cta-band";
import { Stagger, StaggerItem } from "@/components/motion/reveal";
import { projects } from "@/lib/content/projects";

export const metadata: Metadata = {
  title: "Projects & Case Studies",
  description:
    "Explore apps and platforms SARA Tech has built — e-commerce, live chat, journaling, pet care and local services products across Japan, Bangladesh and Africa.",
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  return (
    <>
      <PageHero
        eyebrow="Case studies"
        title="We turned their ideas into reality."
        lead="Every project below shipped to real users. Each story covers the challenge, the build and the outcome."
        image="/images/heroes/projects-hero.webp"
        imageAlt="Illustration representing SARA Tech's projects"
      />

      <section className="py-20 lg:py-28">
        <div className="container-site">
          <Stagger className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {projects.map((project) => (
              <StaggerItem key={project.slug}>
                <Link
                  href={`/projects/${project.slug}`}
                  className="group flex h-full flex-col overflow-hidden rounded-(--radius-card) border border-line bg-white shadow-(--shadow-soft) transition-all duration-300 hover:-translate-y-1 hover:shadow-(--shadow-lift)"
                >
                  <div className="relative aspect-square overflow-hidden bg-mist">
                    <Image
                      src={project.thumbnail}
                      alt={`${project.name} app artwork`}
                      fill
                      sizes="(min-width: 1024px) 24rem, (min-width: 640px) 50vw, 100vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="absolute bottom-3 left-3 rounded-full bg-ink/85 px-3 py-1 font-mono text-[0.62rem] tracking-[0.14em] text-white uppercase backdrop-blur-sm">
                      {project.countryCode} · {project.category}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex items-center justify-between gap-3">
                      <h2 className="font-display text-xl font-semibold text-ink transition-colors group-hover:text-indigo">
                        {project.name}
                      </h2>
                      <ArrowUpRight className="size-5 shrink-0 text-peri/50 transition-colors group-hover:text-rose" />
                    </div>
                    <p className="mt-2 flex-1 text-[0.92rem] leading-relaxed text-muted">
                      {project.tagline}
                    </p>
                    <p className="mt-4 font-mono text-[0.66rem] tracking-[0.14em] text-peri uppercase">
                      {project.platforms.join(" · ")} — {project.timeline}
                    </p>
                  </div>
                </Link>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <CtaBand
        title="Have an idea like these?"
        lead="Tell us what you want to build — we'll scope it, quote it and ship it."
      />
    </>
  );
}
