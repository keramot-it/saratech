import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { Reveal } from "@/components/motion/reveal";

export function HomeHero() {
  return (
    <section className="relative overflow-hidden border-b border-line">
      <div className="bg-blueprint absolute inset-0" aria-hidden />
      {/* soft color washes */}
      <div
        className="absolute -top-40 -right-32 h-[30rem] w-[30rem] rounded-full bg-peri/15 blur-3xl"
        aria-hidden
      />
      <div
        className="absolute -bottom-48 -left-32 h-96 w-96 rounded-full bg-rose/10 blur-3xl"
        aria-hidden
      />

      {/* corner annotation tick — signature element */}
      <span
        aria-hidden
        className="absolute top-8 right-8 hidden font-mono text-[0.65rem] tracking-[0.2em] text-peri/60 lg:block"
      >
        RAJSHAHI · TOKYO · SHENZHEN
      </span>

      <div className="container-site relative">
        <div className="grid items-center gap-12 py-16 lg:grid-cols-[1.1fr_1fr] lg:py-24">
          <div>
            <Reveal>
              <p className="eyebrow">Software development company</p>
            </Reveal>
            <Reveal delay={0.08}>
              <h1 className="mt-5 text-balance font-display text-[2.6rem] font-semibold leading-[1.06] tracking-tight text-ink sm:text-6xl">
                Moving Enterprises to the{" "}
                <span className="mark-rose">Digital&nbsp;Era</span>.
              </h1>
            </Reveal>
            <Reveal delay={0.16}>
              <p className="mt-6 max-w-lg text-[1.15rem] leading-relaxed text-muted">
                We help corporates move like start-ups, and start-ups grow into
                corporates — with secure, scalable software built across Rajshahi,
                Tokyo and Shenzhen.
              </p>
            </Reveal>
            <Reveal delay={0.24}>
              <div className="mt-9 flex flex-wrap items-center gap-4">
                <ButtonLink href="/build-with-us" size="lg">
                  Build with us <ArrowRight className="size-4" />
                </ButtonLink>
                <ButtonLink href="/projects" size="lg" variant="outline">
                  See our work
                </ButtonLink>
              </div>
            </Reveal>
            <Reveal delay={0.32}>
              <p className="mt-10 font-mono text-[0.75rem] tracking-[0.16em] text-peri uppercase">
                Your Success, Our Commitment.
              </p>
            </Reveal>
          </div>

          <Reveal delay={0.2} className="relative">
            <div className="relative mx-auto aspect-square max-w-lg">
              <Image
                src="/images/heroes/home-hero.webp"
                alt="Illustration of a team moving an enterprise into the digital era"
                fill
                priority
                sizes="(min-width: 1024px) 32rem, 100vw"
                className="object-contain drop-shadow-(--shadow-soft)"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
