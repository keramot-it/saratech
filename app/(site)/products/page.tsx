import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Globe2, Users2, CalendarClock } from "lucide-react";
import { PageHero } from "@/layouts/page-hero";
import { CtaBand } from "@/sections/cta-band";
import { Stagger, StaggerItem } from "@/components/motion/reveal";
import { projects } from "@/lib/content/projects";

export const metadata: Metadata = {
  title: "Products",
  description:
    "Apps and platforms built by SARA Tech — Ginza Xiaoma, IM Chat, GX Diary, PetPal and Tailorhive, shipped across Japan, Bangladesh and Africa.",
  alternates: { canonical: "/products" },
};

export default function ProductsPage() {
  return (
    <>
      <PageHero
        eyebrow="Products"
        title="Software we've shipped."
        lead="A portfolio of apps delivered for clients across four markets — each one designed, built and tested by SARA Tech teams."
        image="/images/heroes/svc-mobile-app-development.webp"
        imageAlt="Illustration of mobile apps built by SARA Tech"
      />

      <section className="py-20 lg:py-28">
        <div className="container-site">
          <Stagger className="grid gap-5 md:grid-cols-2">
            {projects.map((product) => (
              <StaggerItem key={product.slug}>
                <Link
                  href={`/products/${product.slug}`}
                  className="group flex h-full flex-col overflow-hidden rounded-(--radius-card) border border-line bg-white shadow-(--shadow-soft) transition-all duration-300 hover:-translate-y-1 hover:shadow-(--shadow-lift) sm:flex-row"
                >
                  <div className="relative aspect-square w-full shrink-0 overflow-hidden bg-mist sm:aspect-auto sm:w-44">
                    <Image
                      src={product.thumbnail}
                      alt={`${product.name} artwork`}
                      fill
                      sizes="(min-width: 640px) 11rem, 100vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex items-center justify-between gap-3">
                      <h2 className="font-display text-xl font-semibold text-ink transition-colors group-hover:text-indigo">
                        {product.name}
                      </h2>
                      <ArrowUpRight className="size-5 shrink-0 text-peri/50 transition-colors group-hover:text-rose" />
                    </div>
                    <p className="mt-1.5 font-mono text-[0.66rem] tracking-[0.14em] text-rose uppercase">
                      {product.category}
                    </p>
                    <p className="mt-3 flex-1 text-[0.9rem] leading-relaxed text-muted">
                      {product.tagline}
                    </p>
                    <ul className="mt-5 space-y-1.5 border-t border-line pt-4 text-[0.8rem] text-muted">
                      <li className="flex items-center gap-2">
                        <Globe2 className="size-3.5 text-peri" /> {product.country}
                      </li>
                      <li className="flex items-center gap-2">
                        <Users2 className="size-3.5 text-peri" /> {product.teamSize}
                      </li>
                      <li className="flex items-center gap-2">
                        <CalendarClock className="size-3.5 text-peri" /> {product.timeline}
                      </li>
                    </ul>
                    <p className="mt-4 font-mono text-[0.7rem] tracking-[0.14em] text-peri uppercase transition-colors group-hover:text-rose">
                      View details →
                    </p>
                  </div>
                </Link>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <CtaBand
        title="Your product could be next."
        lead="From a napkin sketch to the app store — tell us what you're building."
      />
    </>
  );
}
