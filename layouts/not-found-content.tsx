import Link from "next/link";
import { ButtonLink } from "@/components/ui/button";

export function NotFoundContent() {
  return (
    <div className="relative flex flex-1 items-center overflow-hidden">
      <div className="bg-blueprint absolute inset-0" aria-hidden />
      <div className="container-site relative py-24 text-center">
        <p className="font-mono text-[0.75rem] tracking-[0.2em] text-rose uppercase">
          Error 404 — page not found
        </p>
        <h1 className="mx-auto mt-5 max-w-xl text-balance font-display text-4xl font-semibold leading-tight tracking-tight text-ink sm:text-5xl">
          This page took a wrong turn on the blueprint.
        </h1>
        <p className="mx-auto mt-5 max-w-md text-[1.05rem] leading-relaxed text-muted">
          The page you're looking for doesn't exist or has moved. Let's get you
          back to solid ground.
        </p>
        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <ButtonLink href="/" size="lg">
            Back to home
          </ButtonLink>
          <ButtonLink href="/contact" size="lg" variant="outline">
            Contact us
          </ButtonLink>
        </div>
        <p className="mt-10 font-mono text-[0.7rem] tracking-[0.14em] text-peri/60 uppercase">
          or explore{" "}
          <Link href="/services" className="underline underline-offset-4 hover:text-rose">
            services
          </Link>
          {" · "}
          <Link href="/projects" className="underline underline-offset-4 hover:text-rose">
            projects
          </Link>
        </p>
      </div>
    </div>
  );
}
