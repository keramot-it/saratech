import Link from "next/link";
import Image from "next/image";
import { LinkedinIcon } from "@/components/ui/brand-icons";
import { footerNav, offices, site } from "@/lib/content/site";
import { NewsletterForm } from "./newsletter-form";

export function Footer() {
  const year = new Date().getFullYear();
  // legal links live in the bottom bar; nav columns carry the rest
  const [companyGroup, workGroup] = footerNav;
  const legalGroup = footerNav[footerNav.length - 1];

  return (
    <footer className="relative overflow-hidden bg-deep text-white">
      <div className="bg-blueprint-dark absolute inset-0" aria-hidden />
      <div
        className="absolute -top-40 left-1/2 h-72 w-[46rem] -translate-x-1/2 rounded-full bg-rose/10 blur-3xl"
        aria-hidden
      />

      <div className="container-site relative">
        {/* main band: brand · nav · newsletter */}
        <div className="grid gap-10 border-b border-white/10 py-10 lg:grid-cols-[1.4fr_1fr_1fr_1.3fr] lg:gap-8 lg:py-12">
          <div>
            <Image
              src="/images/logo-white.png"
              alt="SARA Tech"
              width={140}
              height={38}
              className="h-8 w-auto"
            />
            <p className="mt-4 max-w-xs text-[0.88rem] leading-relaxed text-white/65">
              {site.tagline}
            </p>
            <a
              href={site.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="SARA Tech on LinkedIn"
              className="mt-4 inline-flex size-9 items-center justify-center rounded-lg border border-white/15 text-white/70 transition-colors hover:border-rose hover:text-white"
            >
              <LinkedinIcon className="size-4" />
            </a>
          </div>

          <nav aria-label="Footer">
            <h3 className="font-mono text-[0.66rem] font-medium tracking-[0.18em] text-white/40 uppercase">
              {companyGroup.title}
            </h3>
            <ul className="mt-4 space-y-2">
              {companyGroup.links.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[0.86rem] text-white/75 transition-colors hover:text-rose"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Footer">
            <h3 className="font-mono text-[0.66rem] font-medium tracking-[0.18em] text-white/40 uppercase">
              {workGroup.title}
            </h3>
            <ul className="mt-4 space-y-2">
              {workGroup.links.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[0.86rem] text-white/75 transition-colors hover:text-rose"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h3 className="font-mono text-[0.66rem] font-medium tracking-[0.18em] text-white/40 uppercase">
              Software insights, monthly
            </h3>
            <p className="mt-4 mb-3 text-[0.84rem] text-white/60">
              Notes on architecture and delivery. No spam.
            </p>
            <NewsletterForm />
          </div>
        </div>

        {/* offices — compact strip (coordinates stay in JSON-LD only) */}
        <div className="grid gap-6 border-b border-white/10 py-7 sm:grid-cols-3 lg:gap-10">
          {offices.map((office) => (
            <div key={office.country} className="text-[0.82rem] leading-relaxed">
              <h3 className="flex items-baseline gap-2 font-display text-[0.9rem] font-semibold text-white">
                {office.country}
                <span className="font-mono text-[0.6rem] font-normal tracking-[0.14em] text-rose">
                  {office.code}
                </span>
              </h3>
              <p className="mt-1.5 text-white/60">{office.address}</p>
              <p className="mt-1 flex flex-wrap gap-x-4">
                <a href={office.phoneHref} className="text-white/75 transition-colors hover:text-rose">
                  {office.phone}
                </a>
                <a
                  href={`mailto:${office.email}`}
                  className="text-white/75 transition-colors hover:text-rose"
                >
                  {office.email}
                </a>
              </p>
            </div>
          ))}
        </div>

        {/* bottom bar */}
        <div className="flex flex-col items-center justify-between gap-2 py-5 sm:flex-row">
          <p className="text-[0.76rem] text-white/40">
            © {year} {site.legalName}. All rights reserved.
          </p>
          <div className="flex gap-6 text-[0.76rem] text-white/40">
            {legalGroup.links.map((link) => (
              <Link key={link.href} href={link.href} className="transition-colors hover:text-white">
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
