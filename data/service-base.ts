/**
 * Lightweight, navigation-level service data (no long-form copy). Safe to import from server code that
 * must not pull in ./service-content/*. Client components should NOT import this directly; use the
 * server-built props from lib/service-nav.ts instead.
 */
export type ServiceCategory = "SEO & Analytics" | "Websites & Stores" | "Software & CRM";

export type ServiceIconName =
  "search" | "layout" | "code" | "workflow" | "funnel" | "chart" | "cart";

/** Optional config: shows this service as an orbiting glass card in the homepage 3D hero. */
export interface HeroCard {
  /** Full card label on desktop. */
  label: string;
  /** Short label for phones (< 768px). */
  short: string;
  /** Position among the desktop cards (0-6). The phone "lite" scene shows the first six. */
  order: number;
  /** Position among the 4 cards of the 3D scene on narrow screens; omit to hide there. */
  mobileOrder?: number;
}

export interface ServiceBase {
  slug: string;
  title: string;
  short: string;
  icon: ServiceIconName;
  category: ServiceCategory;
  hero?: HeroCard;
}

export const serviceBase: ServiceBase[] = [
  {
    slug: "seo",
    title: "SEO",
    short: "On-page, technical, local SEO & Google Business Profile.",
    icon: "search",
    category: "SEO & Analytics",
    hero: { label: "SEO", short: "SEO", order: 0, mobileOrder: 0 },
  },
  {
    slug: "website-design-development",
    title: "Website Design & Development",
    short: "Fast, mobile-first business websites.",
    icon: "layout",
    category: "Websites & Stores",
    hero: { label: "Website Development", short: "Websites", order: 1, mobileOrder: 1 },
  },
  {
    slug: "ecommerce-development",
    title: "E-commerce Development",
    short: "Shopify, WooCommerce & custom-coded stores.",
    icon: "cart",
    category: "Websites & Stores",
    hero: { label: "E-commerce Stores", short: "Stores", order: 2, mobileOrder: 2 },
  },
  {
    slug: "landing-pages-funnels",
    title: "Landing Pages & Funnels",
    short: "Focused pages that turn visits into enquiries.",
    icon: "funnel",
    category: "Websites & Stores",
    hero: { label: "Landing Pages", short: "Funnels", order: 5 },
  },
  {
    slug: "full-stack-development",
    title: "Full-Stack Web Apps & Custom Software",
    short: "Web apps, dashboards, portals & internal tools.",
    icon: "code",
    category: "Software & CRM",
    hero: { label: "Custom Software", short: "Software", order: 3, mobileOrder: 3 },
  },
  {
    slug: "crm-automation",
    title: "CRM Setup & Automation",
    short: "Lead pipelines and follow-up automation.",
    icon: "workflow",
    category: "Software & CRM",
    hero: { label: "CRM & Automation", short: "CRM", order: 4 },
  },
  {
    slug: "analytics-tracking",
    title: "Analytics & Tracking",
    short: "GA4, Tag Manager & conversion tracking.",
    icon: "chart",
    category: "SEO & Analytics",
    hero: { label: "Analytics & Tracking", short: "Analytics", order: 6 },
  },
];

export const serviceCategories: ServiceCategory[] = [
  "SEO & Analytics",
  "Websites & Stores",
  "Software & CRM",
];
