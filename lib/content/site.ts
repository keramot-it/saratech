export const site = {
  name: "SARA Tech",
  legalName: "SARA Tech Limited",
  tagline: "Think Positive, Innovate with Confidence.",
  promise: "Your Success, Our Commitment.",
  description:
    "SARA Tech Limited is a software development company building mobile apps, web platforms and cloud solutions for clients across Japan, Bangladesh and beyond. We help corporates move like start-ups, and start-ups grow into corporates.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://saratech.com.bd",
  ogImage: "/images/og-default.png",
  founded: 2021,
  linkedin: "https://linkedin.com/company/saratech",
  // real booking link migrated from the WordPress "Schedule a meeting" popup
  calendly: "https://calendly.com/queary-saratech/1hour",
} as const;

export type Office = {
  country: string;
  code: string;
  phone: string;
  phoneHref: string;
  email: string;
  address: string;
  /** structured data only — never displayed in the UI; omitted when unverified */
  geo?: { lat: string; lng: string };
};

export const offices: Office[] = [
  {
    country: "Bangladesh",
    code: "BD",
    phone: "+880 1818 509472",
    phoneHref: "tel:+8801818509472",
    email: "sales@saratech.com.bd",
    address: "19, Road - 01, Block-C, Banosree, Rampura, Dhaka-1219, Bangladesh",
  },
  {
    country: "Japan",
    code: "JP",
    phone: "+81 80 6470 6986",
    phoneHref: "tel:+818064706986",
    email: "sales.japan@saratech.com.bd",
    address: "1-6-9 Tsukimino, 4F, Yamato, Kanagawa, Japan",
    geo: { lat: "35.4632", lng: "139.4631" },
  },
  {
    country: "China",
    code: "CN",
    phone: "+86 137 1529 1430",
    phoneHref: "tel:+8613715291430",
    email: "sales.china@saratech.com.bd",
    address: "101, Building 84, Xintian Village, Luohu District, Shenzhen, Guangdong, China",
    geo: { lat: "22.5469", lng: "114.1300" },
  },
];

export type NavItem = {
  label: string;
  href: string;
  children?: { label: string; href: string; description?: string }[];
};

export const nav: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  {
    label: "Services",
    href: "/services",
    children: [
      {
        label: "Cloud & DevOps",
        href: "/services/cloud-devops",
        description: "Migration, security, infrastructure, consulting",
      },
      {
        label: "Software Architecture",
        href: "/services/software-architecture",
        description: "Scalable, robust system design",
      },
      {
        label: "Digital Product Design",
        href: "/services/digital-product-design",
        description: "UI/UX, prototyping, design systems, branding",
      },
      {
        label: "Web App Development",
        href: "/services/web-app-development",
        description: "Custom web platforms and e-commerce",
      },
      {
        label: "Mobile App Development",
        href: "/services/mobile-app-development",
        description: "iOS, Android and cross-platform apps",
      },
      {
        label: "Software Testing as a Service",
        href: "/services/software-testing-as-a-service",
        description: "Functional, automation and security testing",
      },
    ],
  },
  { label: "Products", href: "/products" },
  { label: "Projects", href: "/projects" },
  { label: "Solutions", href: "/solutions" },
  { label: "Contact", href: "/contact" },
];

export const footerNav = [
  {
    title: "Company",
    links: [
      { label: "About us", href: "/about" },
      { label: "Careers", href: "/careers" },
      { label: "Contact", href: "/contact" },
      { label: "Schedule a meeting", href: "/schedule-a-meeting" },
      { label: "Build with us", href: "/build-with-us" },
    ],
  },
  {
    title: "What we do",
    links: [
      { label: "Services", href: "/services" },
      { label: "Products", href: "/products" },
      { label: "Projects", href: "/projects" },
      { label: "Solutions", href: "/solutions" },
    ],
  },
  {
    title: "Resources",
    links: [
          { label: "Privacy policy", href: "/privacy-policy" },
      { label: "Terms of service", href: "/terms" },
    ],
  },
] as const;
