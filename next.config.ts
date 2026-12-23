import type { NextConfig } from "next";

// Pages are static, so scripts cannot carry a per-request nonce; inline scripts stay allowed.
const dev = process.env.NODE_ENV !== "production";
const google = "https://www.googletagmanager.com https://*.google-analytics.com https://*.analytics.google.com";
const contentSecurityPolicy = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${dev ? " 'unsafe-eval'" : ""} ${google}`,
  "style-src 'self' 'unsafe-inline'",
  `img-src 'self' data: ${google}`,
  "font-src 'self'",
  `connect-src 'self'${dev ? " ws:" : ""} ${google}`,
  "frame-src https://www.googletagmanager.com",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: contentSecurityPolicy },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
];

const nextConfig: NextConfig = {
  // Every page URL ends in "/"; canonicals, sitemap and internal links follow the same rule.
  trailingSlash: true,
  poweredByHeader: false,
  images: { formats: ["image/avif", "image/webp"] },
  async redirects() {
    return [
      { source: "/free-seo-audit/", destination: "/free-ecommerce-seo-audit/", statusCode: 301 },
      {
        source: "/industries/beauty-skincare-ecommerce-seo/",
        destination: "/industries/beauty-ecommerce-seo/",
        statusCode: 301,
      },
    ];
  },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
};

export default nextConfig;
