import { PageHero } from "@/layouts/page-hero";
import { CtaBand } from "@/sections/cta-band";

type LegalDoc = {
  title: string;
  eyebrow: string;
  description: string;
  updated: string;
  sections: readonly { readonly title: string; readonly body: readonly string[] }[];
};

/** Shared renderer for privacy-policy and terms pages. */
export function LegalDocPage({ doc }: { doc: LegalDoc }) {
  return (
    <>
      <PageHero compact eyebrow={doc.eyebrow} title={doc.title} lead={`Last updated: ${doc.updated}`} />
      <section className="py-16 lg:py-20">
        <div className="container-site">
          <div className="prose-sara mx-auto max-w-3xl">
            {doc.sections.map((section) => (
              <div key={section.title} className="mb-10">
                <h2>{section.title}</h2>
                {section.body.map((paragraph, i) => (
                  <p key={i}>{paragraph}</p>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>
      <CtaBand
        title="Questions about this document?"
        lead="We're happy to walk you through any part of it."
        primary={{ label: "Contact us", href: "/contact" }}
        secondary={{ label: "Back to home", href: "/" }}
      />
    </>
  );
}

export function legalMetadata(doc: LegalDoc, canonical: string) {
  return {
    title: doc.title,
    description: doc.description,
    alternates: { canonical },
  };
}
