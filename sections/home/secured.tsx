import Image from "next/image";
import { Award, ShieldCheck } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { Reveal } from "@/components/motion/reveal";

export function SecuredSoftware() {
  return (
    <section className="border-y border-line bg-mist py-20 lg:py-28">
      <div className="container-site">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal className="order-2 lg:order-1">
            <div className="relative mx-auto aspect-square max-w-md">
              <Image
                src="/images/heroes/home-secured.webp"
                alt="Illustration of secure software development"
                fill
                sizes="(min-width: 1024px) 28rem, 90vw"
                className="object-contain"
              />
            </div>
          </Reveal>

          <div className="order-1 lg:order-2">
            <Reveal>
              <p className="eyebrow">Why SARA Tech</p>
              <h2 className="mt-3 text-balance font-display text-3xl font-semibold leading-tight tracking-tight text-ink sm:text-4xl">
                You are partnering with a safe &amp; secured company.
              </h2>
              <p className="mt-4 text-[1.05rem] leading-relaxed text-muted">
                We build effective strategies to help you reach customers and
                prospects across the entire web — with security and reliability
                designed in from the first commit.
              </p>
            </Reveal>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <Reveal delay={0.1}>
                <div className="flex h-full gap-4 rounded-(--radius-card) border border-line bg-white p-5">
                  <Award className="mt-0.5 size-6 shrink-0 text-rose" />
                  <div>
                    <h3 className="font-display text-[0.98rem] font-semibold text-ink">
                      Award-winning company
                    </h3>
                    <p className="mt-1 text-[0.85rem] leading-relaxed text-muted">
                      Recognized for engineering quality and delivery discipline.
                    </p>
                  </div>
                </div>
              </Reveal>
              <Reveal delay={0.18}>
                <div className="flex h-full gap-4 rounded-(--radius-card) border border-line bg-white p-5">
                  <ShieldCheck className="mt-0.5 size-6 shrink-0 text-rose" />
                  <div>
                    <h3 className="font-display text-[0.98rem] font-semibold text-ink">
                      Developing secured software
                    </h3>
                    <p className="mt-1 text-[0.85rem] leading-relaxed text-muted">
                      Security assessments and testing baked into every release.
                    </p>
                  </div>
                </div>
              </Reveal>
            </div>

            <Reveal delay={0.26}>
              <ButtonLink href="/about" variant="dark" className="mt-8">
                More about us
              </ButtonLink>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
