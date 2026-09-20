import Image from "next/image";
import { differentiators } from "@/lib/content/company";
import { Stagger, StaggerItem } from "@/components/motion/reveal";

/** Dark band: the 98% client-satisfaction claim + the four differentiators. */
export function WhyUs() {
  return (
    <section className="relative overflow-hidden bg-navy text-white">
      <div className="bg-blueprint-dark absolute inset-0" aria-hidden />
      <div
        className="absolute top-20 -left-24 h-80 w-80 rounded-full bg-rose/15 blur-3xl"
        aria-hidden
      />
      <div className="container-site relative py-20 lg:py-28">
        <div className="grid items-start gap-12 lg:grid-cols-[1fr_1.3fr] lg:gap-20">
          <div className="lg:sticky lg:top-28">
            <p className="eyebrow text-white/50!">Client trust</p>
            <p className="mt-6 font-display text-[5.5rem] leading-none font-semibold tracking-tight text-white">
              98<span className="text-rose">%</span>
            </p>
            <h2 className="mt-4 text-balance font-display text-2xl font-semibold leading-snug sm:text-3xl">
              of our clients recommend us — here's why.
            </h2>
            <p className="mt-5 text-[0.98rem] leading-relaxed text-white/70">
              At SARA Tech, we don't just deliver services; we build lasting
              partnerships. With a 98% client satisfaction rate, we are proud
              to be the trusted IT partner for businesses of all sizes. Our
              clients trust us to provide reliable, cutting-edge solutions
              that help them grow, innovate, and stay ahead of the
              competition.
            </p>
            <div className="mt-8 space-y-6 border-l-2 border-rose/50 pl-5">
              <div>
                <h3 className="font-display text-[1.02rem] font-semibold text-white">
                  Effective strategies for a digital-first world
                </h3>
                <p className="mt-1.5 text-[0.92rem] leading-relaxed text-white/65">
                  In the digital age, having a strong online presence is no
                  longer optional — it's essential. That's where we come in.
                  We specialize in crafting tailored strategies that help you
                  connect with your audience across the entire web, from
                  targeted advertising to engaging content creation. Whether
                  you're looking to drive more traffic, convert leads, or
                  build brand awareness, our team has the expertise to make
                  it happen.
                </p>
              </div>
              <div>
                <h3 className="font-display text-[1.02rem] font-semibold text-white">
                  Join our growing list of satisfied clients
                </h3>
                <p className="mt-1.5 text-[0.92rem] leading-relaxed text-white/65">
                  We create strategies that not only drive immediate results
                  but also lay the foundation for long-term success. Our
                  client testimonials and case studies are a testament to the
                  positive impact we've had on their businesses. That's why
                  98% of them are more than happy to recommend us.
                </p>
              </div>
            </div>
          </div>

          <Stagger className="grid gap-5 sm:grid-cols-2">
            {differentiators.map((item) => (
              <StaggerItem key={item.title}>
                <div className="h-full rounded-(--radius-card) border border-white/10 bg-white/5 p-6 backdrop-blur-sm transition-colors hover:border-rose/40">
                  <Image src={item.icon} alt="" width={48} height={48} className="size-12" />
                  <h3 className="mt-5 font-display text-[1.02rem] font-semibold">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-[0.88rem] leading-relaxed text-white/65">
                    {item.body}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </div>
    </section>
  );
}
