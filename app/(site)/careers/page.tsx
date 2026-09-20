import type { Metadata } from "next";
import { Mail } from "lucide-react";
import { PageHero } from "@/layouts/page-hero";
import { SectionHeading } from "@/components/ui/card";
import { Stagger, StaggerItem } from "@/components/motion/reveal";
import { CtaBand } from "@/sections/cta-band";
import { careers } from "@/lib/content/careers";

export const metadata: Metadata = {
  title: "Careers",
  description:
    "Join SARA Tech — a software team building products used across Japan, Bangladesh and beyond. See how we work and get in touch.",
  alternates: { canonical: "/careers" },
};

export default function CareersPage() {
  return (
    <>
      <PageHero
        eyebrow="Careers"
        title="Build software that ships."
        lead={careers.intro}
        image="/images/heroes/careers-hero.webp"
        imageAlt="Illustration of the SARA Tech team collaborating around a screen"
      />

      {/* benefits */}
      <section className="py-20 lg:py-24">
        <div className="container-site">
          <SectionHeading
            eyebrow="Why you'll love it here"
            title="What we offer"
          />
          <Stagger className="mt-12 grid gap-5 sm:grid-cols-2">
            {careers.benefits.map((benefit) => (
              <StaggerItem key={benefit.title}>
                <div className="h-full rounded-(--radius-card) border border-line bg-white p-7 shadow-(--shadow-soft)">
                  <h3 className="font-display text-lg font-semibold text-ink">{benefit.title}</h3>
                  <p className="mt-2.5 text-[0.92rem] leading-relaxed text-muted">
                    {benefit.body}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* openings */}
      <section className="border-y border-line bg-mist py-20 lg:py-24">
        <div className="container-site">
          <SectionHeading eyebrow="Open positions" title="Current openings" />
          <div className="mt-10 rounded-(--radius-card) border border-dashed border-peri/40 bg-white p-10 text-center">
            <p className="font-display text-lg font-semibold text-ink">
              No open positions right now
            </p>
            <p className="mx-auto mt-3 max-w-md text-[0.95rem] leading-relaxed text-muted">
              We keep a short bench and hire when the right project — and the
              right person — meet. Send your CV and we'll reach out first when a
              role opens.
            </p>
            <a
              href={`mailto:${careers.contactEmail}?subject=Joining%20SARA%20Tech`}
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-ink px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-deep"
            >
              <Mail className="size-4" /> {careers.contactEmail}
            </a>
          </div>
        </div>
      </section>

      <CtaBand
        title="Prefer to build for clients first?"
        lead="Most of our team started on client projects. See what we're shipping."
        primary={{ label: "See our projects", href: "/projects" }}
        secondary={{ label: "About SARA Tech", href: "/about" }}
      />
    </>
  );
}
