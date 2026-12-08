import type { NextConfig } from "next";

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=()" },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: {
    // Slot images carry a ?v=<file mtime> so replacing a file busts the image-optimizer cache.
    localPatterns: [{ pathname: "/images/**" }, { pathname: "/**", search: "" }],
  },
  // Permanent (301) redirects for retired URLs. `statusCode: 301` instead of `permanent: true`,
  // which would send 308.
  async redirects() {
    const moved: [source: string, destination: string][] = [
      // retired services
      ["/services/online-reputation-management", "/services/seo"],
      ["/services/content-marketing", "/services/seo"],
      ["/services/ecommerce-marketing", "/services/ecommerce-development"],
      ["/services/meta-ads", "/services"],
      ["/services/google-ads", "/services"],
      ["/services/social-media-management", "/services"],
      ["/services/video-editing-design", "/services"],
      ["/services/email-marketing", "/services"],
      ["/services/whatsapp-marketing", "/services"],
      ["/services/branding-logo-design", "/services"],
      ["/services/influencer-marketing", "/services"],
      // retired pages
      ["/pricing", "/contact"],
      ["/tools/roi-calculator", "/tools/free-audit"],
      // removed sample case studies
      ["/portfolio/sample-d2c-fashion-meta-ads", "/portfolio"],
      ["/portfolio/sample-real-estate-google-ads", "/portfolio"],
      ["/portfolio/sample-restaurant-social-media", "/portfolio"],
      // original sample blog posts
      ["/blog/google-ads-budget-guide", "/blog"],
      ["/blog/local-seo-checklist-mumbai", "/blog/local-seo-mumbai-guide"],
      ["/blog/meta-ads-creative-testing", "/blog"],
    ];
    return moved.map(([source, destination]) => ({ source, destination, statusCode: 301 }));
  },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
