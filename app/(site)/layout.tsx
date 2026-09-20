import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { offices, site } from "@/lib/content/site";

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: site.legalName,
  alternateName: site.name,
  url: site.url,
  logo: `${site.url}/images/logo.png`,
  description: site.description,
  slogan: site.tagline,
  foundingDate: String(site.founded),
  sameAs: [site.linkedin],
  address: offices.map((office) => ({
    "@type": "PostalAddress",
    addressCountry: office.code,
    streetAddress: office.address,
  })),
  contactPoint: offices.map((office) => ({
    "@type": "ContactPoint",
    telephone: office.phoneHref.replace("tel:", ""),
    email: office.email,
    contactType: "sales",
    areaServed: office.country,
  })),
};

export default function SiteLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-100 focus:rounded-lg focus:bg-ink focus:px-4 focus:py-2 focus:text-sm focus:text-white"
      >
        Skip to content
      </a>
      <Navbar />
      <main id="main" className="flex-1">
        {children}
      </main>
      <Footer />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
      />
    </>
  );
}
