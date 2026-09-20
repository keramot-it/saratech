import { processSteps } from "@/lib/content/company";
import { SectionHeading } from "@/components/ui/card";
import { Stagger, StaggerItem } from "@/components/motion/reveal";

/** The 4-step delivery process — a true sequence, hence the numbering. */
export function Process() {
  return (
    <section className="py-20 lg:py-28">
      <div className="container-site">
        <SectionHeading
          align="center"
          eyebrow="How we work"
          title="A Simplified Development Process"
          lead="We design and develop software with a streamlined process to ensure the best user experience."
        />

        <Stagger className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {processSteps.map((step) => (
            <StaggerItem key={step.number}>
              <div className="group relative h-full rounded-(--radius-card) border border-line bg-white p-7 shadow-(--shadow-soft) transition-all duration-300 hover:-translate-y-1 hover:shadow-(--shadow-lift)">
                <span className="font-mono text-[2.2rem] leading-none font-medium text-peri/35 transition-colors group-hover:text-rose">
                  {step.number}
                </span>
                <h3 className="mt-6 font-display text-lg font-semibold text-ink">
                  {step.title}
                </h3>
                <p className="mt-2.5 text-[0.9rem] leading-relaxed text-muted">
                  {step.body}
                </p>
                {/* progress rail connecting steps */}
                <span
                  aria-hidden
                  className="absolute top-11 right-0 hidden h-px w-5 bg-line lg:block"
                />
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
