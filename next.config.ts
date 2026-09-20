import type { NextConfig } from "next";

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" },
];

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // All imagery is pre-optimized WebP at exact display sizes (see scripts in the
  // migration analysis), so the optimizer is bypassed — this keeps the build
  // compatible with Cloudflare Pages/Workers where image optimization is unavailable.
  images: {
    unoptimized: true,
    formats: ["image/webp"],
  },
  poweredByHeader: false,
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: securityHeaders,
      },
      {
        // optimized media (webp/svg/png) — content-hashed uploads stay stable.
        // (/_next/static is cached natively by Next.js — no override needed.)
        source: "/images/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      },
    ];
  },
};

export default nextConfig;
