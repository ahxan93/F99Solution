/**
 * Editable homepage content.
 * IMPORTANT: everything marked SAMPLE is placeholder content, NOT real clients,
 * results or reviews. Replace with real, verifiable data before launch.
 */

// SAMPLE client logos — fictional names, shown as text wordmarks.
// Add REAL client names here to show the "Trusted by" strip on the home page. Empty = hidden.
export const trustedBy: string[] = [];

import { services } from "./services";

// Stats — SAMPLE numbers (except the services count, which is real). Replace with your real aggregate results.
export interface Stat {
  /** True for placeholder figures: never shown to visitors. */
  sample?: boolean;
  value: number;
  suffix: string;
  prefix?: string;
  label: string;
}
export const stats: Stat[] = [
  { value: services.length, suffix: "", label: "Specialised services under one roof" },
  { value: 50, suffix: "+", label: "Projects delivered (sample)", sample: true },
  { value: 3.5, suffix: "x", label: "Enquiry increase target (sample)", sample: true },
  { value: 98, suffix: "%", label: "Client retention goal (sample)", sample: true },
];

export const whyUs = [
  {
    icon: "target",
    title: "Customers first, not vanity numbers",
    text: "We judge a website or an SEO plan by the enquiries and sales it brings, not by how it looks in a slide.",
  },
  {
    icon: "code",
    title: "SEO and engineering under one roof",
    text: "Our SEO specialists, designers and developers work side by side, so your website, tracking and CRM are built to work together.",
  },
  {
    icon: "chart",
    title: "Transparent reporting",
    text: "Clear dashboards and regular updates in plain language. You always know what is done, what is next and why.",
  },
  {
    icon: "users",
    title: "A team of specialists, one point of contact",
    text: "Specialists in SEO, design and development work on your project, with one person to speak to. Fast replies, clear ownership.",
  },
  {
    icon: "shield",
    title: "You own everything",
    text: "Your domain, website, code, accounts and data stay in your name, with no lock-in.",
  },
  {
    icon: "workflow",
    title: "Built to last",
    text: "Clean code, documented systems and tested follow-ups, so your business does not depend on guesswork.",
  },
] as const;

export const processSteps = [
  {
    step: "01",
    title: "Discover",
    text: "A free call and a review of your website, search visibility and current process.",
  },
  {
    step: "02",
    title: "Plan",
    text: "A written scope, timeline and fixed quote matched to your goals.",
  },
  {
    step: "03",
    title: "Build",
    text: "We design and develop, show you progress early and set up tracking from day one.",
  },
  {
    step: "04",
    title: "Launch",
    text: "We test on real devices, go live carefully and train your team.",
  },
  {
    step: "05",
    title: "Improve",
    text: "Ongoing SEO, support and reporting with clear next steps.",
  },
] as const;

// SAMPLE testimonials — fictional people. Never present as real reviews.
export const testimonials = [
  {
    quote:
      "SAMPLE: The team rebuilt our website and local search presence, and enquiries became easier to track. Reporting was refreshingly clear.",
    name: "Sample Client A",
    role: "Owner, Sample Retail Brand",
  },
  {
    quote:
      "SAMPLE: Having SEO and development in one place meant our new website, tracking and CRM all worked together from day one.",
    name: "Sample Client B",
    role: "Marketing Head, Sample Services Co.",
  },
  {
    quote:
      "SAMPLE: Responsive, honest and genuinely invested in our numbers. We finally understand where every enquiry comes from.",
    name: "Sample Client C",
    role: "Director, Sample Clinic Group",
  },
] as const;

export const homeFaqs = [
  {
    q: "How is the cost of a website or software project decided?",
    a: "It depends on scope: the number of pages, features and integrations, and the design depth. We give a fixed quote after a free call, so you know the investment before work begins.",
  },
  {
    q: "How soon will I see results from SEO?",
    a: "SEO compounds over time. Expect early movement in 8–12 weeks and stronger results over 4–6 months. We set realistic timelines for your market up front.",
  },
  {
    q: "Do you work with small businesses and startups?",
    a: "Yes. We scope work to fit the stage you are at, starting with what will make the biggest difference, and we will tell you honestly if something is not worth doing yet.",
  },
  {
    q: "Do I own my website, code, accounts and data?",
    a: "Always. Domains, websites, analytics and CRM accounts are set up in your name. If we ever part ways, everything stays with you.",
  },
  {
    q: "Do you serve clients outside Mumbai or India?",
    a: "Yes. We are based in Mumbai and work with clients across India and abroad, using video calls, shared documents and WhatsApp for fast communication.",
  },
  {
    q: "What does the free audit include?",
    a: "A review of your website, SEO basics, Google Business Profile and tracking setup, with a short list of quick wins you can act on and no obligation.",
  },
] as const;
