import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { getProject, projects } from "@/lib/content/projects";
import { ButtonLink } from "@/components/ui/button";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/reveal";
import { CtaBand } from "@/sections/cta-band";
import { site } from "@/lib/content/site";

export function generateStaticParams() {
  return projects.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProject(slug);
  if (!product) return {};
  return {
    title: `${product.name} — ${product.category}`,
    description: product.tagline,
    alternates: { canonical: `/products/${product.slug}` },
    openGraph: {
      title: `${product.name} | ${site.name}`,
      description: product.tagline,
      images: [{ url: site.ogImage, width: 1200, height: 630, alt: product.name }],
    },
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProject(slug);
  if (!product) notFound();

  const others = projects.filter((p) => p.slug !== product.slug).slice(0, 4);

  const productJsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: product.name,
    applicationCategory: product.category,
    description: product.tagline,
    operatingSystem: product.platforms.join(", "),
    author: { "@type": "Organization", name: site.legalName, url: site.url },
    url: `${site.url}/products/${product.slug}`,
    image: `${site.url}${product.thumbnail}`,
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: site.url },
      { "@type": "ListItem", position: 2, name: "Products", item: `${site.url}/products` },
      {
        "@type": "ListItem",
        position: 3,
        name: product.name,
        item: `${site.url}/products/${product.slug}`,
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
              <nav
                aria-label="Breadcrumb"
                className="font-mono text-[0.7rem] tracking-[0.14em] text-peri uppercase"
              >
                <Link href="/products" className="transition-colors hover:text-rose">
                  Products
                </Link>
                <span className="mx-2 text-line">/</span>
                <span className="text-ink/70">{product.name}</span>
              </nav>
              <Reveal>
                <h1 className="mt-5 text-balance font-display text-4xl font-semibold leading-[1.08] tracking-tight text-ink sm:text-5xl">
                  {product.name}
                </h1>
                <p className="mt-2 font-mono text-[0.72rem] tracking-[0.16em] text-rose uppercase">
                  {product.category}
                </p>
                <p className="mt-5 max-w-lg text-[1.1rem] leading-relaxed text-muted">
                  {product.tagline}
                </p>
              </Reveal>
              <Reveal delay={0.12}>
                <div className="mt-6 flex flex-wrap gap-2">
                  {product.platforms.map((platform) => (
                    <span
                      key={platform}
                      className="rounded-full border border-line bg-white px-3.5 py-1.5 font-mono text-[0.68rem] tracking-[0.12em] text-ink/80 uppercase"
                    >
                      {platform}
                    </span>
                  ))}
                  {product.stack.map((tech) => (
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
                    href={`/projects/${product.slug}`}
                    size="lg"
                    variant="outline"
                  >
                    Read the case study <ArrowUpRight className="size-4" />
                  </ButtonLink>
                </div>
              </Reveal>
            </div>
            <Reveal delay={0.18} className="hidden lg:block">
              <div className="relative mx-auto aspect-square max-w-md overflow-hidden rounded-3xl border border-line bg-mist shadow-(--shadow-lift)">
                <Image
                  src={product.thumbnail}
                  alt={`${product.name} app artwork`}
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

      {/* at a glance */}
      <section className="border-b border-line bg-white">
        <dl className="container-site grid divide-line py-8 sm:grid-cols-2 lg:grid-cols-4 sm:divide-x">
          {[
            { label: "Category", value: product.category },
            { label: "Country", value: product.country },
            { label: "Team size", value: product.teamSize },
            { label: "Timeline", value: product.timeline },
          ].map((fact) => (
            <div key={fact.label} className="px-6 py-3 text-center sm:py-0">
              <dt className="font-mono text-[0.68rem] tracking-[0.18em] text-peri uppercase">
                {fact.label}
              </dt>
              <dd className="mt-2 font-display text-[1.02rem] font-semibold text-ink">
                {fact.value}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      {/* description */}
      <section className="py-20 lg:py-24">
        <div className="container-site">
          <div className="mx-auto max-w-3xl">
            <Reveal>
              <p className="eyebrow">About the product</p>
              <h2 className="mt-3 font-display text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
                About {product.name}
              </h2>
            </Reveal>
            <div className="prose-sara mt-5">
              {product.about.map((paragraph, i) => (
                <Reveal key={i} delay={i * 0.05}>
                  <p>{paragraph}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* gallery */}
      {product.screenshots.length > 0 && (
        <section className="border-t border-line bg-mist py-20 lg:py-24">
          <div className="container-site">
            <p className="eyebrow">Product tour</p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-ink">
              Screenshots
            </h2>
            <Stagger className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
              {product.screenshots.map((shot, i) => (
                <StaggerItem key={shot}>
                  <figure className="group relative overflow-hidden rounded-xl border border-line bg-white shadow-(--shadow-soft)">
                    <Image
                      src={shot}
                      alt={`${product.name} screenshot ${i + 1}`}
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

      {/* related products */}
      <section className="py-16">
        <div className="container-site">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="eyebrow">More products</p>
              <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-ink">
                Other apps we've built
              </h2>
            </div>
            <ButtonLink href="/products" variant="outline">
              All products
            </ButtonLink>
          </div>
          <Stagger className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {others.map((other) => (
              <StaggerItem key={other.slug}>
                <Link
                  href={`/products/${other.slug}`}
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

      <CtaBand
        title="Want an app like this?"
        lead="Tell us what you're building — we'll scope it, quote it and ship it."
        secondary={{ label: "Schedule a meeting", href: "/schedule-a-meeting" }}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
    </>
  );
}
