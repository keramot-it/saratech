import type { Metadata } from "next";
import Image from "next/image";
import { PageHero } from "@/layouts/page-hero";
import { SectionHeading } from "@/components/ui/card";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/reveal";
import { CtaBand } from "@/sections/cta-band";
import { aboutIntro, mission, values, vision } from "@/lib/content/company";
import { offices } from "@/lib/content/site";
import { ButtonLink } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "SARA Tech is a dynamic, innovation-driven software company transforming ideas into impactful technology solutions — with offices in Rajshahi, Tokyo and Shenzhen.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About SARA Tech"
        title="We provide complete IT solutions."
        lead={mission.body === vision.body ? undefined : "Your Success, Our Commitment."}
        image="/images/heroes/about-hero.webp"
        imageAlt="Illustration representing SARA Tech's complete IT solutions"
        actions={
          <ButtonLink href="/contact" size="lg">
            Talk to us
          </ButtonLink>
        }
      />

      {/* story */}
      <section className="py-20 lg:py-28">
        <div className="container-site">
          <div className="grid gap-12 lg:grid-cols-[1fr_1.6fr] lg:gap-20">
            <div className="lg:sticky lg:top-28 lg:self-start">
              <Reveal>
                <p className="eyebrow">Our story</p>
                <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-ink">
                  About us
                </h2>
              </Reveal>
            </div>
            <div className="prose-sara max-w-3xl">
              {aboutIntro.map((paragraph, i) => (
                <Reveal key={i} delay={i * 0.05}>
                  <p>{paragraph}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* mission & vision */}
      <section className="border-y border-line bg-mist py-20 lg:py-28">
        <div className="container-site">
          <Stagger className="grid gap-5 md:grid-cols-2">
            {[mission, vision].map((item) => (
              <StaggerItem key={item.title}>
                <div className="h-full rounded-(--radius-card) border border-line bg-white p-8 shadow-(--shadow-soft) sm:p-10">
                  <Image src={item.icon} alt="" width={56} height={56} className="size-14" />
                  <h3 className="mt-6 font-display text-2xl font-semibold text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-[1.02rem] leading-relaxed text-muted">{item.body}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* values */}
      <section className="py-20 lg:py-28">
        <div className="container-site">
          <SectionHeading
            eyebrow="What we stand for"
            title="The values behind our work"
            lead="Four principles our team holds in every project, from first sketch to final release."
          />
          <Stagger className="mt-14 grid gap-5 sm:grid-cols-2">
            {values.map((value) => (
              <StaggerItem key={value.number}>
                <div className="h-full rounded-(--radius-card) border border-line bg-white p-8 shadow-(--shadow-soft)">
                  <div className="flex items-baseline gap-4">
                    <span className="font-mono text-[1.6rem] font-medium text-rose">
                      {value.number}
                    </span>
                    <h3 className="font-display text-xl font-semibold text-ink">{value.title}</h3>
                  </div>
                  <p className="mt-4 text-[0.95rem] leading-relaxed text-muted">{value.body}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* global presence */}
      <section className="border-t border-line bg-mist py-20 lg:py-24">
        <div className="container-site">
          <SectionHeading
            align="center"
            eyebrow="Global presence"
            title="Three offices, one team"
            lead="Sales and delivery hubs across Asia keep us close to our clients — and to their time zones."
          />
          <Stagger className="mt-12 grid gap-5 sm:grid-cols-3">
            {offices.map((office) => (
              <StaggerItem key={office.country}>
                <div className="h-full rounded-(--radius-card) border border-line bg-white p-7 text-center shadow-(--shadow-soft)">
                  <p className="font-mono text-[0.68rem] tracking-[0.2em] text-rose uppercase">
                    {office.code}
                  </p>
                  <h3 className="mt-3 font-display text-lg font-semibold text-ink">
                    {office.country}
                  </h3>
                  <p className="mt-2 text-[0.85rem] leading-relaxed text-muted">
                    {office.address}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
