import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { services, getService } from "@/lib/content/services";
import { getProject } from "@/lib/content/projects";
import { ButtonLink } from "@/components/ui/button";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/reveal";
import { CtaBand } from "@/sections/cta-band";
import { site } from "@/lib/content/site";

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return {};
  return {
    title: service.title,
    description: service.summary,
    alternates: { canonical: `/services/${service.slug}` },
    openGraph: {
      title: `${service.title} | ${site.name}`,
      description: service.summary,
      images: [{ url: site.ogImage, width: 1200, height: 630, alt: service.title }],
    },
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const relatedProjects = service.relatedProjects
    .map((slug_) => getProject(slug_))
    .filter((p) => p !== undefined);

  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.summary,
    provider: { "@type": "Organization", name: site.legalName, url: site.url },
    areaServed: ["Japan", "Bangladesh", "China"],
    url: `${site.url}/services/${service.slug}`,
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: site.url },
      { "@type": "ListItem", position: 2, name: "Services", item: `${site.url}/services` },
      {
        "@type": "ListItem",
        position: 3,
        name: service.title,
        item: `${site.url}/services/${service.slug}`,
      },
    ],
  };

  return (
    <>
      {/* hero */}
      <section className="relative overflow-hidden border-b border-line">
        <div className="bg-blueprint absolute inset-0" aria-hidden />
        <div
          className="absolute -top-32 -right-24 h-96 w-96 rounded-full bg-peri/10 blur-3xl"
          aria-hidden
        />
        <div className="container-site relative">
          <div className="grid items-center gap-10 py-16 lg:grid-cols-[1.1fr_1fr] lg:py-20">
            <div>
              <nav aria-label="Breadcrumb" className="font-mono text-[0.7rem] tracking-[0.14em] text-peri uppercase">
                <Link href="/services" className="transition-colors hover:text-rose">
                  Services
                </Link>
                <span className="mx-2 text-line">/</span>
                <span className="text-ink/70">{service.shortTitle}</span>
              </nav>
              <Reveal>
                <h1 className="mt-5 text-balance font-display text-4xl font-semibold leading-[1.08] tracking-tight text-ink sm:text-5xl">
                  {service.title}
                </h1>
                <p className="mt-4 font-mono text-[0.78rem] tracking-[0.14em] text-rose uppercase">
                  {service.tagline}
                </p>
              </Reveal>
              <Reveal delay={0.12}>
                <p className="mt-5 max-w-lg text-[1.08rem] leading-relaxed text-muted">
                  {service.summary}
                </p>
                <ButtonLink href="/build-with-us" size="lg" className="mt-8">
                  Build with us
                </ButtonLink>
              </Reveal>
            </div>
            <Reveal delay={0.18} className="hidden lg:block">
              <div className="relative mx-auto aspect-square max-w-md">
                <Image
                  src={service.hero}
                  alt={`${service.title} illustration`}
                  fill
                  priority
                  sizes="(min-width: 1024px) 28rem, 0px"
                  className="object-contain"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* overview + capabilities */}
      <section className="py-20 lg:py-28">
        <div className="container-site">
          <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
            <div>
              <Reveal>
                <p className="eyebrow">Overview</p>
                <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-ink">
                  {service.title} services
                </h2>
              </Reveal>
              <div className="prose-sara mt-6">
                {service.intro.map((paragraph, i) => (
                  <Reveal key={i} delay={i * 0.04}>
                    <p>{paragraph}</p>
                  </Reveal>
                ))}
              </div>
            </div>

            <div>
              <Reveal>
                <p className="eyebrow">Capabilities</p>
              </Reveal>
              <Stagger className="mt-6 space-y-4">
                {service.features.map((feature, i) => (
                  <StaggerItem key={feature.title}>
                    <div className="rounded-(--radius-card) border border-line bg-white p-6 shadow-(--shadow-soft)">
                      <div className="flex items-baseline gap-3">
                        <span className="font-mono text-[0.8rem] font-medium text-rose">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <h3 className="font-display text-[1.05rem] font-semibold text-ink">
                          {feature.title}
                        </h3>
                      </div>
                      <p className="mt-2.5 text-[0.9rem] leading-relaxed text-muted">
                        {feature.body}
                      </p>
                    </div>
                  </StaggerItem>
                ))}
              </Stagger>
            </div>
          </div>
        </div>
      </section>

      {/* related projects */}
      {relatedProjects.length > 0 && (
        <section className="border-t border-line bg-mist py-20 lg:py-24">
          <div className="container-site">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <div>
                <p className="eyebrow">Proof of work</p>
                <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-ink">
                  Successful projects
                </h2>
              </div>
              <ButtonLink href="/projects" variant="outline">
                All projects
              </ButtonLink>
            </div>
            <Stagger className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {relatedProjects.map((project) => (
                <StaggerItem key={project.slug}>
                  <Link
                    href={`/projects/${project.slug}`}
                    className="group block overflow-hidden rounded-(--radius-card) border border-line bg-white shadow-(--shadow-soft) transition-all duration-300 hover:-translate-y-1 hover:shadow-(--shadow-lift)"
                  >
                    <div className="relative aspect-[4/3] overflow-hidden bg-mist">
                      <Image
                        src={project.thumbnail}
                        alt={`${project.name} thumbnail`}
                        fill
                        sizes="(min-width: 1024px) 24rem, 100vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div className="p-5">
                      <div className="flex items-center justify-between gap-3">
                        <h3 className="font-display font-semibold text-ink group-hover:text-indigo">
                          {project.name}
                        </h3>
                        <ArrowUpRight className="size-4 shrink-0 text-peri/60 group-hover:text-rose" />
                      </div>
                      <p className="mt-1 text-[0.85rem] text-muted">{project.category}</p>
                    </div>
                  </Link>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </section>
      )}

      {/* other services */}
      <section className="py-16">
        <div className="container-site">
          <p className="eyebrow">Continue exploring</p>
          <div className="mt-6 flex flex-wrap gap-3">
            {services
              .filter((s) => s.slug !== service.slug)
              .map((s) => (
                <Link
                  key={s.slug}
                  href={`/services/${s.slug}`}
                  className="rounded-full border border-line bg-white px-5 py-2.5 text-[0.88rem] font-medium text-ink transition-colors hover:border-rose hover:text-rose"
                >
                  {s.title}
                </Link>
              ))}
          </div>
        </div>
      </section>

      <CtaBand />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
    </>
  );
}
