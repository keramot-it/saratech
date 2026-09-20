import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { services } from "@/lib/content/services";
import { getProject, projects } from "@/lib/content/projects";
import { ButtonLink } from "@/components/ui/button";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/reveal";
import { CtaBand } from "@/sections/cta-band";
import { site } from "@/lib/content/site";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return {
    title: `${project.name} — Case Study`,
    description: project.tagline,
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: {
      title: `${project.name} — Case Study | ${site.name}`,
      description: project.tagline,
      images: [{ url: site.ogImage, width: 1200, height: 630, alt: project.name }],
    },
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const relatedServices = services.filter((s) => project.relatedServices.includes(s.slug));
  const relatedProjects = projects.filter((p) => p.slug !== project.slug).slice(0, 4);

  const caseStudyJsonLd = {
    "@context": "https://schema.org",
    "@type": "CaseStudy",
    name: project.name,
    abstract: project.tagline,
    about: project.category,
    publisher: { "@type": "Organization", name: site.legalName, url: site.url },
    url: `${site.url}/projects/${project.slug}`,
  };

  return (
    <>
      {/* hero */}
      <section className="relative overflow-hidden border-b border-line">
        <div className="bg-blueprint absolute inset-0" aria-hidden />
        <div className="container-site relative">
          <div className="grid items-center gap-10 py-16 lg:grid-cols-[1.1fr_1fr] lg:py-20">
            <div>
              <nav
                aria-label="Breadcrumb"
                className="font-mono text-[0.7rem] tracking-[0.14em] text-peri uppercase"
              >
                <Link href="/projects" className="transition-colors hover:text-rose">
                  Projects
                </Link>
                <span className="mx-2 text-line">/</span>
                <span className="text-ink/70">{project.name}</span>
              </nav>
              <Reveal>
                <h1 className="mt-5 text-balance font-display text-4xl font-semibold leading-[1.08] tracking-tight text-ink sm:text-5xl">
                  {project.name}
                </h1>
                <p className="mt-4 text-[1.1rem] leading-relaxed text-muted">{project.tagline}</p>
              </Reveal>
              <Reveal delay={0.12}>
                <div className="mt-6 flex flex-wrap gap-2">
                  {project.platforms.map((platform) => (
                    <span
                      key={platform}
                      className="rounded-full border border-line bg-white px-3.5 py-1.5 font-mono text-[0.68rem] tracking-[0.12em] text-ink/80 uppercase"
                    >
                      {platform}
                    </span>
                  ))}
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full bg-mist px-3.5 py-1.5 font-mono text-[0.68rem] tracking-[0.12em] text-peri uppercase"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="mt-8 flex flex-wrap gap-3">
                  <ButtonLink href="/build-with-us" size="lg">
                    Build a similar app
                  </ButtonLink>
                  <ButtonLink
                    href={`/products/${project.slug}`}
                    size="lg"
                    variant="outline"
                  >
                    View product page
                  </ButtonLink>
                </div>
              </Reveal>
            </div>
            <Reveal delay={0.18} className="hidden lg:block">
              <div className="relative mx-auto aspect-square max-w-md overflow-hidden rounded-3xl border border-line bg-mist shadow-(--shadow-lift)">
                <Image
                  src={project.thumbnail}
                  alt={`${project.name} app artwork`}
                  fill
                  priority
                  sizes="(min-width: 1024px) 28rem, 0px"
                  className="object-cover"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* facts strip */}
      <section className="border-b border-line bg-white">
        <dl className="container-site grid divide-line py-8 sm:grid-cols-3 sm:divide-x">
          {[
            { label: "Country", value: project.country },
            { label: "Team size", value: project.teamSize },
            { label: "Timeline", value: project.timeline },
          ].map((fact) => (
            <div key={fact.label} className="px-6 py-3 text-center sm:py-0">
              <dt className="font-mono text-[0.68rem] tracking-[0.18em] text-peri uppercase">
                {fact.label}
              </dt>
              <dd className="mt-2 font-display text-lg font-semibold text-ink">{fact.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* narrative */}
      <section className="py-20 lg:py-24">
        <div className="container-site">
          <div className="mx-auto max-w-3xl space-y-16">
            {(
              [
                { title: `About ${project.name}`, paragraphs: project.about },
                { title: "The challenge", paragraphs: project.challenge },
                { title: "The outcome", paragraphs: project.outcome },
              ] as const
            ).map((block) => (
              <div key={block.title}>
                <Reveal>
                  <h2 className="font-display text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
                    {block.title}
                  </h2>
                </Reveal>
                <div className="prose-sara mt-4">
                  {block.paragraphs.map((paragraph, i) => (
                    <Reveal key={i} delay={i * 0.05}>
                      <p>{paragraph}</p>
                    </Reveal>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* screenshots */}
      {project.screenshots.length > 0 && (
        <section className="border-t border-line bg-mist py-20 lg:py-24">
          <div className="container-site">
            <div className="flex items-end justify-between gap-6">
              <div>
                <p className="eyebrow">Product tour</p>
                <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-ink">
                  Project snaps
                </h2>
              </div>
            </div>
            <Stagger className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
              {project.screenshots.map((shot, i) => (
                <StaggerItem key={shot}>
                  <figure className="group relative overflow-hidden rounded-xl border border-line bg-white shadow-(--shadow-soft)">
                    <Image
                      src={shot}
                      alt={`${project.name} screenshot ${i + 1}`}
                      width={600}
                      height={600}
                      sizes="(min-width: 1024px) 17rem, 50vw"
                      className="aspect-[3/4] w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </figure>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </section>
      )}

      {/* related services */}
      {relatedServices.length > 0 && (
        <section className="py-16">
          <div className="container-site">
            <p className="eyebrow">Services used in this project</p>
            <div className="mt-6 flex flex-wrap gap-3">
              {relatedServices.map((service) => (
                <Link
                  key={service.slug}
                  href={`/services/${service.slug}`}
                  className="rounded-full border border-line bg-white px-5 py-2.5 text-[0.88rem] font-medium text-ink transition-colors hover:border-rose hover:text-rose"
                >
                  {service.title}
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* related projects */}
      {relatedProjects.length > 0 && (
        <section className="border-t border-line bg-mist py-16 lg:py-20">
          <div className="container-site">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <div>
                <p className="eyebrow">Keep exploring</p>
                <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-ink">
                  More case studies
                </h2>
              </div>
              <ButtonLink href="/projects" variant="outline">
                All projects
              </ButtonLink>
            </div>
            <Stagger className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {relatedProjects.map((other) => (
                <StaggerItem key={other.slug}>
                  <Link
                    href={`/projects/${other.slug}`}
                    className="group block overflow-hidden rounded-(--radius-card) border border-line bg-white shadow-(--shadow-soft) transition-all duration-300 hover:-translate-y-1 hover:shadow-(--shadow-lift)"
                  >
                    <div className="relative aspect-square overflow-hidden bg-mist">
                      <Image
                        src={other.thumbnail}
                        alt={`${other.name} app artwork`}
                        fill
                        sizes="(min-width: 1024px) 17rem, 50vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div className="p-4">
                      <h3 className="font-display font-semibold text-ink transition-colors group-hover:text-indigo">
                        {other.name}
                      </h3>
                      <p className="mt-0.5 text-[0.8rem] text-muted">{other.category}</p>
                    </div>
                  </Link>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </section>
      )}

      <CtaBand
        title="Want results like these?"
        secondary={{ label: "Schedule a meeting", href: "/schedule-a-meeting" }}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(caseStudyJsonLd) }}
      />
    </>
  );
}
