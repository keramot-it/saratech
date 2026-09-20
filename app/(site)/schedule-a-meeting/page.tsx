import type { Metadata } from "next";
import { CalendarClock, Video } from "lucide-react";
import { PageHero } from "@/layouts/page-hero";
import { CalendlyEmbed } from "@/components/forms/calendly-embed";
import { Reveal } from "@/components/motion/reveal";
import { site } from "@/lib/content/site";

export const metadata: Metadata = {
  title: "Schedule a Meeting",
  description:
    "Book a free one-hour call with SARA Tech — pick a time that suits you and let's talk about your project.",
  alternates: { canonical: "/schedule-a-meeting" },
  openGraph: {
    title: "Schedule a Meeting with SARA Tech",
    description: "Book a free one-hour call — pick a time that suits you.",
    images: [{ url: site.ogImage, width: 1200, height: 630, alt: "Schedule a meeting with SARA Tech" }],
  },
};

const expectations = [
  {
    icon: CalendarClock,
    title: "One hour, no strings",
    body: "A focused call with a senior team member about your project, your goals and your timeline.",
  },
  {
    icon: Video,
    title: "Any timezone",
    body: "We work across JST, BST and CST — the calendar shows availability in your local time.",
  },
];

export default function SchedulePage() {
  return (
    <>
      <PageHero
        compact
        eyebrow="Book a call"
        title="Schedule a meeting."
        lead="Pick a one-hour slot that works for you. Prefer writing instead? The contact form reaches the same team."
      />

      <section className="py-14 lg:py-20">
        <div className="container-site">
          <div className="grid gap-10 lg:grid-cols-[2fr_1fr]">
            <Reveal>
              <CalendlyEmbed url={site.calendly} />
            </Reveal>
            <div className="space-y-5">
              {expectations.map((item, i) => (
                <Reveal key={item.title} delay={i * 0.08}>
                  <div className="flex gap-4 rounded-(--radius-card) border border-line bg-white p-6 shadow-(--shadow-soft)">
                    <item.icon className="mt-0.5 size-6 shrink-0 text-rose" />
                    <div>
                      <h2 className="font-display text-[1rem] font-semibold text-ink">{item.title}</h2>
                      <p className="mt-1.5 text-[0.88rem] leading-relaxed text-muted">{item.body}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
              <Reveal delay={0.2}>
                <p className="rounded-(--radius-card) bg-mist p-6 text-[0.85rem] leading-relaxed text-muted">
                  Can't find a slot that works? Email{" "}
                  <a
                    href="mailto:sales@saratechltd.com"
                    className="font-medium text-indigo underline decoration-rose/50 decoration-2 underline-offset-4"
                  >
                    sales@saratechltd.com
                  </a>{" "}
                  or use the{" "}
                  <a
                    href="/contact"
                    className="font-medium text-indigo underline decoration-rose/50 decoration-2 underline-offset-4"
                  >
                    contact form
                  </a>{" "}
                  and we'll arrange a time.
                </p>
              </Reveal>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
