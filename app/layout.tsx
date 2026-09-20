import type { Metadata, Viewport } from "next";
import { Inter, IBM_Plex_Mono, Sora } from "next/font/google";
import { site } from "@/lib/content/site";
import "@/styles/globals.css";

const sora = Sora({
  subsets: ["latin"],
  variable: "--font-sora",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-plex-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.legalName} — Software Development Company`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  keywords: [
    "software development company",
    "mobile app development",
    "web app development",
    "cloud devops",
    "software testing",
    "Bangladesh software company",
    "Japan software development",
  ],
  applicationName: site.name,
  authors: [{ name: site.legalName }],
  openGraph: {
    type: "website",
    siteName: site.legalName,
    locale: "en_US",
    url: site.url,
    title: `${site.legalName} — Software Development Company`,
    description: site.description,
    images: [{ url: site.ogImage, width: 1200, height: 630, alt: `${site.legalName}` }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.legalName} — Software Development Company`,
    description: site.description,
    images: [site.ogImage],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#00064d",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${sora.variable} ${inter.variable} ${plexMono.variable}`}>
      <body className="flex min-h-screen flex-col bg-paper font-sans text-ink antialiased">
        {children}
      </body>
    </html>
  );
}
