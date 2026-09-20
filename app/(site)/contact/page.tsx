import type { Metadata } from "next";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { PageHero } from "@/layouts/page-hero";
import { ContactForm } from "@/components/forms/contact-form";
import { Reveal } from "@/components/motion/reveal";
import { offices, site } from "@/lib/content/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Drop us a line — SARA Tech offices in Rajshahi (Bangladesh), Yamato-Kanagawa (Japan) and Shenzhen (China). We usually reply within two business days.",
  alternates: { canonical: "/contact" },
  openGraph: {
    title: "Contact SARA Tech",
    description:
      "Reach our teams in Rajshahi, Yamato-Kanagawa and Shenzhen — or send a message straight from the site.",
    images: [{ url: site.ogImage, width: 1200, height: 630, alt: "Contact SARA Tech" }],
  },
};

const localBusinessJsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: site.legalName,
  url: `${site.url}/contact`,
  image: `${site.url}/images/og-default.png`,
  slogan: site.tagline,
  sameAs: [site.linkedin],
  areaServed: ["Japan", "Bangladesh", "China", "Worldwide"],
  makesOffer: {
    "@type": "Offer",
    name: "Software development services",
  },
  location: offices.map((office) => ({
    "@type": "Place",
    name: `${site.legalName} — ${office.country} Office`,
    address: {
      "@type": "PostalAddress",
      streetAddress: office.address,
      addressCountry: office.code,
    },
    // GeoCoordinates included only where verified — omitted for the
    // Bangladesh office rather than guessing for the new Rajshahi address
    ...(office.geo
      ? {
          geo: {
            "@type": "GeoCoordinates",
            latitude: office.geo.lat,
            longitude: office.geo.lng,
          },
        }
      : {}),
    telephone: office.phoneHref.replace("tel:", ""),
    email: office.email,
  })),
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Drop us a line."
        lead="Have a project on your mind? Tell us about it — or reach the office nearest you directly."
        image="/images/heroes/contact-hero.webp"
        imageAlt="Illustration representing getting in touch with SARA Tech"
      />

      <section className="py-20 lg:py-24">
        <div className="container-site">
          <div className="grid gap-12 lg:grid-cols-[1.3fr_1fr] lg:gap-16">
            {/* form */}
            <div>
              <Reveal>
                <p className="eyebrow">Message us</p>
                <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-ink">
                  Drop a message
                </h2>
                <p className="mt-3 max-w-lg leading-relaxed text-muted">
                  Do you need a software development service for your business?
                  Fill in the form and our team will get back to you.
                </p>
              </Reveal>
              <div className="mt-8">
                <ContactForm />
              </div>
            </div>

            {/* offices */}
            <div className="space-y-5">
              <Reveal>
                <p className="eyebrow">Our offices</p>
              </Reveal>
              {offices.map((office, i) => (
                <Reveal key={office.country} delay={i * 0.08}>
                  <div className="rounded-(--radius-card) border border-line bg-white p-7 shadow-(--shadow-soft)">
                    <div className="flex items-baseline justify-between">
                      <h3 className="font-display text-lg font-semibold text-ink">
                        {office.country} Office
                      </h3>
                      <span className="font-mono text-[0.62rem] tracking-[0.14em] text-peri">
                        {office.code}
                      </span>
                    </div>
                    <ul className="mt-4 space-y-2.5 text-[0.9rem] text-muted">
                      <li className="flex gap-2.5">
                        <MapPin className="mt-0.5 size-4 shrink-0 text-rose" />
                        {office.address}
                      </li>
                      <li>
                        <a
                          href={office.phoneHref}
                          className="flex gap-2.5 transition-colors hover:text-ink"
                        >
                          <Phone className="mt-0.5 size-4 shrink-0 text-rose" />
                          {office.phone}
                        </a>
                      </li>
                      <li>
                        <a
                          href={`mailto:${office.email}`}
                          className="flex gap-2.5 transition-colors hover:text-ink"
                        >
                          <Mail className="mt-0.5 size-4 shrink-0 text-rose" />
                          {office.email}
                        </a>
                      </li>
                      <li className="flex gap-2.5">
                        <Clock className="mt-0.5 size-4 shrink-0 text-rose" />
                        Sun–Thu · 9:00–18:00 (GMT+6)
                      </li>
                    </ul>
                  </div>
                </Reveal>
              ))}
              <Reveal delay={0.32}>
                <div className="rounded-(--radius-card) border border-line bg-white p-7 shadow-(--shadow-soft)">
                  <h3 className="font-display text-lg font-semibold text-ink">
                    Prefer to talk it through?
                  </h3>
                  <p className="mt-2 text-[0.9rem] leading-relaxed text-muted">
                    Book a free one-hour call with our team — pick any slot
                    that suits your timezone.
                  </p>
                  <a
                    href="/schedule-a-meeting"
                    className="mt-5 inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-rose px-6 text-sm font-semibold text-white transition-colors hover:bg-rose-deep"
                  >
                    Schedule a meeting
                  </a>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd) }}
      />
    </>
  );
}
