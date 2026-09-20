import { ButtonLink } from "@/components/ui/button";
import { Reveal } from "@/components/motion/reveal";

/** Dark closing band used at the bottom of pages. */
export function CtaBand({
  title = "Ready to move your enterprise to the digital era?",
  lead = "Tell us about your project — we'll come back with a detailed quotation, usually within two business days.",
  primary = { label: "Build with us", href: "/build-with-us" },
  secondary = { label: "Contact us", href: "/contact" },
}: {
  title?: string;
  lead?: string;
  primary?: { label: string; href: string };
  secondary?: { label: string; href: string };
}) {
  return (
    <section className="relative overflow-hidden bg-navy text-white">
      <div className="bg-blueprint-dark absolute inset-0" aria-hidden />
      <div
        className="absolute top-0 left-1/4 h-72 w-72 rounded-full bg-rose/20 blur-3xl"
        aria-hidden
      />
      <div className="container-site relative py-16 text-center lg:py-24">
        <Reveal>
          <p className="eyebrow text-white/50!">Let's build</p>
          <h2 className="mx-auto mt-4 max-w-2xl text-balance font-display text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
            {title}
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-[1.05rem] text-white/70">{lead}</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <ButtonLink href={primary.href} size="lg">
              {primary.label}
            </ButtonLink>
            <ButtonLink href={secondary.href} size="lg" variant="ghostLight">
              {secondary.label}
            </ButtonLink>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
