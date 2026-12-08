/**
 * SEO plan: ONE primary keyword and 3–5 secondary keywords for every page, aimed at India + Mumbai
 * local intent, plus the page's <title> (50–60 characters, primary keyword near the start, brand at
 * the end) and meta description (140–160 characters, a clear benefit and a call to action).
 *
 * Pages read their metadata from here (see lib/metadata.ts), so this is the one file to edit when
 * you refine keywords. `npm run seo:check` verifies lengths and one-H1-per-page against a running site.
 *
 * Writing rules: primary keyword in the title, the H1 and the first ~100 words of the page; secondary
 * keywords used naturally in headings and body copy — never stuffed.
 */
export interface PageSeo {
  primary: string;
  secondary: string[];
  title: string;
  description: string;
}

/** Static pages, keyed by route path. */
export const pageSeo: Record<string, PageSeo> = {
  "/": {
    primary: "SEO and custom software",
    secondary: [
      "SEO company in Mumbai",
      "website development company in Mumbai",
      "custom software development Mumbai",
      "CRM development India",
    ],
    title: "SEO, Web & Software Company in Mumbai | F99 Solution",
    description:
      "F99 Solution is an SEO, web development and custom software company in Mumbai. Websites, online stores, web apps and CRM. Get your free audit today.",
  },
  "/about": {
    primary: "web development company in Mumbai",
    secondary: [
      "SEO company in Mumbai",
      "custom software company Mumbai",
      "CRM development India",
      "web developers in Mumbai",
    ],
    title: "About Us | Web Development Company in Mumbai | F99 Solution",
    description:
      "Meet the specialists behind F99 Solution, a Mumbai company for SEO, web development, CRM and custom software. See how we work and book a free call.",
  },
  "/services": {
    primary: "SEO and web development services in Mumbai",
    secondary: [
      "SEO company in Mumbai",
      "website development company in Mumbai",
      "custom software development Mumbai",
      "CRM development India",
    ],
    title: "SEO & Web Development Services in Mumbai | F99 Solution",
    description:
      "SEO and web development services in Mumbai: websites, online stores, landing pages, custom software, CRM and analytics. Request a free audit today.",
  },
  "/portfolio": {
    primary: "SEO and web development case studies",
    secondary: [
      "SEO case studies India",
      "CRM automation case study",
      "landing page case study",
      "web development portfolio Mumbai",
    ],
    title: "SEO & Web Development Case Studies India | F99 Solution",
    description:
      "Browse SEO and web development case studies from India: local SEO, CRM automation and landing pages. See the challenge and approach, then talk to us.",
  },
  "/contact": {
    primary: "contact SEO and web development company in Mumbai",
    secondary: [
      "free project consultation",
      "hire web developers Mumbai",
      "SEO enquiry Mumbai",
      "custom software quote India",
    ],
    title: "Contact an SEO & Web Development Company in Mumbai | F99",
    description:
      "Contact our SEO and web development company in Mumbai for a free consultation. Tell us about your project and we reply within one working day.",
  },
  "/blog": {
    primary: "SEO and web development blog",
    secondary: [
      "SEO guides India",
      "local SEO Mumbai guide",
      "website development tips",
      "Google Business Profile guide",
    ],
    title: "SEO & Web Development Blog India | Guides by F99 Solution",
    description:
      "Practical SEO and web development guides for Indian businesses, including local SEO for Mumbai. Written by our team. Read the latest guides today.",
  },
  "/tools": {
    primary: "free website audit tools",
    secondary: [
      "free SEO audit tool",
      "free website review India",
      "SEO check for small business",
      "website health check Mumbai",
    ],
    title: "Free Website & SEO Audit Tools for India | F99 Solution",
    description:
      "Use our free website audit tools for Indian businesses: request a personalised website and SEO review with prioritised quick wins. Try it today.",
  },
  "/tools/free-audit": {
    primary: "free SEO audit Mumbai",
    secondary: [
      "free website audit India",
      "website SEO audit report",
      "free website review",
      "SEO audit for small business",
    ],
    title: "Free SEO Audit in Mumbai | Website Review | F99 Solution",
    description:
      "Request a free SEO and website audit from our Mumbai team. We review speed, SEO and tracking, then send prioritised quick wins. Request yours today.",
  },
  "/careers": {
    primary: "web developer and SEO jobs in Mumbai",
    secondary: [
      "SEO jobs Mumbai",
      "web designer jobs Mumbai",
      "full stack developer jobs Mumbai",
      "software jobs Mumbai",
    ],
    title: "Web Developer & SEO Jobs in Mumbai | Careers | F99 Solution",
    description:
      "Looking for web developer and SEO jobs in Mumbai? See current openings or send an open application to F99 Solution and work with a team of specialists.",
  },
  "/privacy-policy": {
    primary: "privacy policy",
    secondary: ["data protection India", "cookie policy", "how we use your data"],
    title: "Privacy Policy | How F99 Solution Protects Your Data",
    description:
      "Read the F99 Solution privacy policy: what personal data we collect, how we use it, how cookies work and how to access or delete your information.",
  },
  "/terms": {
    primary: "terms and conditions",
    secondary: ["web development terms", "service agreement India", "payment terms"],
    title: "Terms and Conditions | F99 Solution Web & SEO Services",
    description:
      "Read the terms and conditions for working with F99 Solution: scope, quotes, payment, GST, ownership, support and cancellation. Contact us with any questions.",
  },
};

/** Service detail pages, keyed by service slug. */
export const serviceSeo: Record<string, PageSeo> = {
  seo: {
    primary: "SEO services in Mumbai",
    secondary: [
      "SEO company in Mumbai",
      "local SEO Mumbai",
      "technical SEO audit",
      "on-page SEO services India",
      "Google Business Profile optimisation",
    ],
    title: "SEO Services in Mumbai | Get More Leads | F99 Solution",
    description:
      "SEO services in Mumbai covering technical, on-page and local SEO. Rank for searches that bring real enquiries, with monthly reports. Get a free SEO audit.",
  },
  "website-design-development": {
    primary: "website development company Mumbai",
    secondary: [
      "website design services Mumbai",
      "business website development India",
      "Next.js website developer",
      "WordPress website development Mumbai",
    ],
    title: "Website Development Company in Mumbai | F99 Solution",
    description:
      "A website development company in Mumbai building fast, mobile-first websites designed to rank and convert. Fixed scope, clear timelines. Get a free quote.",
  },
  "ecommerce-development": {
    primary: "ecommerce website development India",
    secondary: [
      "Shopify development Mumbai",
      "WooCommerce developers India",
      "custom online store development",
      "ecommerce website company Mumbai",
    ],
    title: "Ecommerce Website Development in India | F99 Solution",
    description:
      "Ecommerce website development in India: Shopify, WooCommerce and custom-coded stores with secure payments and easy product management. Get a free quote.",
  },
  "landing-pages-funnels": {
    primary: "landing page design services India",
    secondary: [
      "sales funnel building services",
      "conversion rate optimisation India",
      "lead generation landing pages",
      "funnel builder Mumbai",
    ],
    title: "Landing Page Design Services in India | F99 Solution",
    description:
      "Landing page design services in India: fast, focused pages and funnels built and tested to turn visitors into enquiries. Request a free review today.",
  },
  "full-stack-development": {
    primary: "custom software development India",
    secondary: [
      "custom software development Mumbai",
      "full stack web application development",
      "React and Node.js developers India",
      "MVP development India",
    ],
    title: "Custom Software Development in India | F99 Solution",
    description:
      "Custom software development in India: dashboards, portals and booking systems on React, Node.js and MongoDB. Share your idea for a free scoping call.",
  },
  "crm-automation": {
    primary: "CRM development India",
    secondary: [
      "CRM setup services",
      "CRM implementation India",
      "HubSpot setup Mumbai",
      "lead follow-up automation",
    ],
    title: "CRM Development in India | Setup & Automation | F99 Solution",
    description:
      "CRM development in India that captures every lead, assigns it and follows up automatically. HubSpot, Zoho or custom-built. Book a free CRM consultation.",
  },
  "analytics-tracking": {
    primary: "Google Analytics 4 setup services",
    secondary: [
      "GA4 tracking setup India",
      "Google Tag Manager setup",
      "conversion tracking setup",
      "analytics dashboard Mumbai",
    ],
    title: "Google Analytics 4 Setup Services India | F99 Solution",
    description:
      "Google Analytics 4 setup services: GA4, Tag Manager and conversion tracking configured and tested so your data is accurate. Book a free tracking audit.",
  },
};

/** Blog guides, keyed by post slug (the post's own frontmatter holds the on-page H1). */
export const blogSeo: Record<string, PageSeo> = {
  "meta-ads-vs-google-ads-india": {
    primary: "Meta Ads vs Google Ads India",
    secondary: [
      "Facebook ads vs Google Ads",
      "which is better for small business",
      "Meta Ads for Indian businesses",
      "Google Ads for lead generation",
    ],
    title: "Meta Ads vs Google Ads India: Which Wins? | F99 Solution",
    description:
      "Meta Ads vs Google Ads for Indian businesses: how intent, budgets, costs and creative differ, and which fits your goal. Read our guide, then get a free audit.",
  },
  "local-seo-mumbai-guide": {
    primary: "local SEO for Mumbai businesses",
    secondary: [
      "local SEO Mumbai",
      "Google Business Profile optimisation",
      "Google Map Pack ranking",
      "local citations India",
    ],
    title: "Local SEO for Mumbai Businesses: Guide | F99 Solution",
    description:
      "A complete local SEO guide for Mumbai businesses: Google Business Profile, citations, reviews and location pages. Follow the steps and request a free audit.",
  },
  "digital-marketing-cost-india": {
    primary: "digital marketing cost in India",
    secondary: [
      "digital marketing pricing India",
      "SEO cost in India",
      "Meta Ads management fees",
      "digital marketing agency fees Mumbai",
    ],
    title: "Digital Marketing Cost in India: Pricing | F99 Solution",
    description:
      "What does digital marketing cost in India? A plain-language guide to agency fees, ad spend, SEO, social media and web budgets in INR. Plan yours with us.",
  },
};

/** Fallback keywords for the (sample) case-study pages. Each case study sets its own title/description. */
export const caseStudySeo = {
  primary: "SEO and web development case study",
  secondary: ["SEO case study", "CRM automation results", "landing page case study"],
};
