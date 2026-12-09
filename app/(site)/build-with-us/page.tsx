import type { Metadata } from "next";
import { ShieldCheck, Timer, FileCheck2 } from "lucide-react";
import { PageHero } from "@/layouts/page-hero";
import { QuotationForm } from "@/components/forms/quotation-form";
import { Reveal } from "@/components/motion/reveal";

export const metadata: Metadata = {
  title: "Build With Us",
  description:
    "Share your project requirements with SARA Tech and receive a detailed, competitive quotation — Cloud & DevOps, Software Architecture, Product Design, Web and Mobile App Development, and Testing as a Service.",
  alternates: { canonical: "/build-with-us" },
};

const steps = [
  {
    icon: FileCheck2,
    title: "1 · Share requirements",
    body: "Fill in the form with your project scope, budget range and timeline.",
  },
  {
    icon: Timer,
    title: "2 · Get a quotation",
    body: "We reply with a detailed, competitive quote — usually within two business days.",
  },
  {
    icon: ShieldCheck,
    title: "3 · Start with clarity",
    body: "Milestones, deliverables and a dedicated team, agreed up front.",
  },
];

export default function BuildWithUsPage() {
  return (
    <>
      <PageHero
        eyebrow="Start a project"
        title="Share your project requirements with us."
        lead="Tell us what you need, and we'll provide a detailed quotation tailored to it — across Cloud & DevOps, Software Architecture, Digital Product Design, Web and Mobile App Development, and Software Testing as a Service."
        compact
      />

      <section className="py-16 lg:py-20">
        <div className="container-site">
          <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
            <div className="card-surface p-8 sm:p-10">
              <QuotationForm />
            </div>

            <div className="space-y-5">
              {steps.map((step, i) => (
                <Reveal key={step.title} delay={i * 0.08}>
                  <div className="flex gap-4 rounded-(--radius-card) border border-line bg-white p-6 shadow-(--shadow-soft)">
                    <step.icon className="mt-0.5 size-6 shrink-0 text-rose" />
                    <div>
                      <h3 className="font-display text-[1rem] font-semibold text-ink">
                        {step.title}
                      </h3>
                      <p className="mt-1.5 text-[0.88rem] leading-relaxed text-muted">
                        {step.body}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
              <Reveal delay={0.3}>
                <p className="rounded-(--radius-card) bg-mist p-6 text-[0.85rem] leading-relaxed text-muted">
                  Prefer email? Send your requirements to{" "}
                  <a
                    href="mailto:sales@saratech.com.bd"
                    className="font-medium text-indigo underline decoration-rose/50 decoration-2 underline-offset-4"
                  >
                    sales@saratech.com.bd
                  </a>{" "}
                  — or the office nearest you from the{" "}
                  <a href="/contact" className="font-medium text-indigo underline decoration-rose/50 decoration-2 underline-offset-4">
                    contact page
                  </a>
                  .
                </p>
              </Reveal>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
