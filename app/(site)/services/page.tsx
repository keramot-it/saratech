import type { Metadata } from "next";
import { PageHero } from "@/layouts/page-hero";
import { ServicesGrid } from "@/sections/services-grid";
import { CtaBand } from "@/sections/cta-band";
import { Process } from "@/sections/home/process";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Cloud & DevOps, Software Architecture, Digital Product Design, Web and Mobile App Development, and Software Testing as a Service — complete software solutions by SARA Tech.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="What we do"
        title="We offer complete software solutions."
        lead="Six practices, one accountable team — from architecture and design to delivery and testing."
        image="/images/heroes/services-hero.webp"
        imageAlt="Illustration representing SARA Tech's software services"
      />
      <ServicesGrid showAll={false} />
      <Process />
      <CtaBand
        title="Not sure which service you need?"
        lead="Describe your project and we'll recommend the right approach — no obligation."
        primary={{ label: "Get a quotation", href: "/build-with-us" }}
        secondary={{ label: "Explore solutions", href: "/solutions" }}
      />
    </>
  );
}
