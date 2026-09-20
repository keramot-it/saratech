import type { Metadata } from "next";
import Link from "next/link";
import { Check } from "lucide-react";
import { PageHero } from "@/layouts/page-hero";
import { SectionHeading } from "@/components/ui/card";
import { ButtonLink } from "@/components/ui/button";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/reveal";
import { CtaBand } from "@/sections/cta-band";
import { engagementModels, industries } from "@/lib/content/company";
import { getProject } from "@/lib/content/projects";

export const metadata: Metadata = {
  title: "Solutions",
  description:
    "How SARA Tech works with you — project-based delivery, dedicated teams and on-demand testing, across e-commerce, support, healthcare and more.",
  alternates: { canonical: "/solutions" },
};

export default function SolutionsPage() {
  return (
    <>
      <PageHero
        eyebrow="Solutions"
        title="Ways to work with SARA Tech."
        lead="Pick the engagement that fits your roadmap. Every model comes with weekly demos, transparent pricing and a team that stays with your product."
        image="/images/heroes/solutions-hero.webp"
        imageAlt="Illustration of a person using a mobile app built by SARA Tech"
      />

      {/* engagement models */}
      <section className="py-20 lg:py-28">
        <div className="container-site">
          <SectionHeading
            eyebrow="Engagement models"
            title="Three ways to start"
            lead="We help corporates move like start-ups, and start-ups grow into corporates."
          />
          <Stagger className="mt-14 grid gap-5 lg:grid-cols-3">
            {engagementModels.map((model, i) => (
              <StaggerItem key={model.title}>
                <div className="flex h-full flex-col rounded-(--radius-card) border border-line bg-white p-8 shadow-(--shadow-soft) transition-all duration-300 hover:-translate-y-1 hover:shadow-(--shadow-lift)">
                  <span className="font-mono text-[0.8rem] font-medium text-rose">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-4 font-display text-xl font-semibold text-ink">
                    {model.title}
                  </h3>
                  <p className="mt-3 text-[0.93rem] leading-relaxed text-muted">{model.body}</p>
                  <ul className="mt-6 space-y-2.5 border-t border-line pt-6">
                    {model.points.map((point) => (
                      <li key={point} className="flex gap-2.5 text-[0.88rem] text-ink/85">
                        <Check className="mt-0.5 size-4 shrink-0 text-rose" />
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* industries */}
      <section className="border-y border-line bg-mist py-20 lg:py-28">
        <div className="container-site">
          <SectionHeading
            eyebrow="Industries"
            title="Where our work lives"
            lead="Domains we know from shipped products — not slideware."
          />
          <Stagger className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {industries.map((industry) => {
              const proof = industry.proof ? getProject(industry.proof) : null;
              return (
                <StaggerItem key={industry.name}>
                  <div className="flex h-full flex-col rounded-(--radius-card) border border-line bg-white p-7 shadow-(--shadow-soft)">
                    <h3 className="font-display text-lg font-semibold text-ink">
                      {industry.name}
                    </h3>
                    <p className="mt-2.5 flex-1 text-[0.9rem] leading-relaxed text-muted">
                      {industry.body}
                    </p>
                    {proof && (
                      <Link
                        href={`/projects/${proof.slug}`}
                        className="mt-5 inline-flex items-center gap-2 font-mono text-[0.68rem] tracking-[0.14em] text-peri uppercase transition-colors hover:text-rose"
                      >
                        See {proof.name} →
                      </Link>
                    )}
                  </div>
                </StaggerItem>
              );
            })}
          </Stagger>
        </div>
      </section>

      {/* delivery promise */}
      <section className="py-20 lg:py-24">
        <div className="container-site">
          <div className="mx-auto max-w-3xl text-center">
            <Reveal>
              <p className="eyebrow">Our promise</p>
              <h2 className="mt-3 text-balance font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
                Discover. Design. Build. Deliver.
              </h2>
              <p className="mt-5 text-[1.05rem] leading-relaxed text-muted">
                Every engagement follows the same four-step process — so you
                always know what happens next, what it costs, and when it ships.
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-3">
                <ButtonLink href="/build-with-us" size="lg">
                  Start a project
                </ButtonLink>
                <ButtonLink href="/services" size="lg" variant="outline">
                  Explore services
                </ButtonLink>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
