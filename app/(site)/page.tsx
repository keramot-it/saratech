import type { Metadata } from "next";
import { HomeHero } from "@/sections/home/hero";
import { ServicesGrid } from "@/sections/services-grid";
import { SecuredSoftware } from "@/sections/home/secured";
import { WhyUs } from "@/sections/home/why-us";
import { Process } from "@/sections/home/process";
import { FeaturedProjects } from "@/sections/home/featured-projects";
import { CtaBand } from "@/sections/cta-band";
import { site } from "@/lib/content/site";

export const metadata: Metadata = {
  title: `${site.legalName} — Moving Enterprises to the Digital Era`,
  description:
    "SARA Tech builds secure mobile apps, web platforms and cloud solutions for enterprises and startups across Japan, Bangladesh and China. Your Success, Our Commitment.",
  alternates: { canonical: "/" },
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: site.legalName,
  url: site.url,
};

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <ServicesGrid limit={6} />
      <SecuredSoftware />
      <WhyUs />
      <Process />
      <FeaturedProjects />
      <CtaBand />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
      />
    </>
  );
}
