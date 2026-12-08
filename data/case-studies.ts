/**
 * SAMPLE CASE STUDIES — every client, number and result below is a fictional
 * placeholder. Replace with real, verified client work (and permission to
 * publish it) before launch. `serviceSlug` must match a slug in data/services.ts.
 */
export interface CaseResult {
  label: string;
  before: number;
  after: number;
  unit?: string;
  /** true when a LOWER number is the improvement (e.g. cost per lead). */
  lowerIsBetter?: boolean;
}

export interface CaseStudy {
  slug: string;
  /** <title> (50–60 chars incl. brand). Optional: a safe fallback is generated for admin-created studies. */
  seoTitle?: string;
  /** Meta description (140–160 chars). */
  seoDescription?: string;
  client: string;
  industry: string;
  serviceSlug: string;
  serviceLabel: string;
  title: string;
  summary: string;
  metric: string;
  metricLabel: string;
  duration: string;
  challenge: string;
  strategy: string[];
  results: CaseResult[];
  /** Monthly trend of the headline KPI for the line chart. */
  trend: { label: string; unit?: string; points: number[] };
}

const months = ["M1", "M2", "M3", "M4", "M5", "M6"];
export const trendMonths = months;

export const caseStudies: CaseStudy[] = [
  {
    slug: "sample-local-clinic-seo",
    seoTitle: "Local SEO Case Study (Sample): Clinic Group | F99 Solution",
    seoDescription:
      "Sample local SEO case study for a Mumbai clinic group: Google Business Profile work, location pages and reviews that grew organic leads. See the full strategy.",
    client: "Sample Multi-Clinic Group",
    industry: "Healthcare",
    serviceSlug: "seo",
    serviceLabel: "Local SEO",
    title: "Dominated the Google Map Pack across five Mumbai localities",
    summary: "Local SEO and Google Business Profile work grew organic appointment requests.",
    metric: "+312%",
    metricLabel: "Organic leads (sample)",
    duration: "8 months",
    challenge:
      "Despite good reviews, the clinics were invisible for 'near me' searches. Profiles were incomplete, location pages thin and listings inconsistent.",
    strategy: [
      "Optimised every Google Business Profile with services, photos and posts.",
      "Created unique, locality-specific landing pages with schema markup.",
      "Cleaned and standardised citations across major directories.",
      "Introduced a review-request workflow after every appointment.",
    ],
    results: [
      { label: "Organic leads / month", before: 38, after: 157 },
      { label: "Map Pack top-3 keywords", before: 6, after: 41 },
      { label: "Profile calls / month", before: 90, after: 310 },
    ],
    trend: { label: "Organic leads", points: [38, 52, 79, 104, 131, 157] },
  },
  {
    slug: "sample-b2b-saas-crm",
    seoTitle: "CRM Automation Case Study (Sample): B2B | F99 Solution",
    seoDescription:
      "Sample CRM automation case study for a B2B software firm: one pipeline, instant replies and smart assignment cut response time to minutes. See the results.",
    client: "Sample B2B Software Company",
    industry: "B2B / Software",
    serviceSlug: "crm-automation",
    serviceLabel: "CRM Automation",
    title: "Automated lead follow-up and cut response time to minutes",
    summary: "A connected CRM and automation stack stopped leads going cold.",
    metric: "8 min",
    metricLabel: "First response time (sample)",
    duration: "4 months",
    challenge:
      "Leads from the website, email and WhatsApp landed in different places. Follow-up took days, and the sales team had no view of the pipeline.",
    strategy: [
      "Centralised every lead source into one CRM pipeline.",
      "Built instant email and WhatsApp acknowledgements with booking links.",
      "Added lead scoring and automatic assignment to the right salesperson.",
      "Created dashboards for pipeline value and response time.",
    ],
    results: [
      { label: "Leads followed up on time", before: 46, after: 94, unit: "%" },
      { label: "First response time (min)", before: 1440, after: 8, lowerIsBetter: true },
      { label: "Demo bookings / month", before: 12, after: 41 },
    ],
    trend: { label: "Demo bookings", points: [12, 17, 24, 31, 37, 41] },
  },
  {
    slug: "sample-coaching-website-funnel",
    seoTitle: "Landing Page Funnel Case Study (Sample) | F99 Solution",
    seoDescription:
      "Sample landing page and funnel case study for a coaching business: a focused page, fast follow-up and A/B tests raised webinar sign-ups. Read the story.",
    client: "Sample Online Coaching Business",
    industry: "Education",
    serviceSlug: "landing-pages-funnels",
    serviceLabel: "Landing Pages & Funnels",
    title: "Doubled webinar sign-ups with a rebuilt landing page and funnel",
    summary: "A focused landing page and email nurture sequence lifted registrations.",
    metric: "2.3x",
    metricLabel: "Landing-page conversion (sample)",
    duration: "3 months",
    challenge:
      "Visitors were sent to a cluttered homepage. Visitors wandered, few registered and there was no follow-up for those who did not attend.",
    strategy: [
      "Designed a single-goal landing page with a clear promise and social proof.",
      "Added a short registration form and instant WhatsApp/email confirmation.",
      "Built a reminder and replay email sequence.",
      "Ran A/B tests on headline, form length and call-to-action.",
    ],
    results: [
      { label: "Landing-page conversion", before: 14, after: 32, unit: "%" },
      { label: "Registrations / month", before: 160, after: 360 },
      { label: "Attendance rate", before: 22, after: 41, unit: "%" },
    ],
    trend: { label: "Conversion rate", unit: "%", points: [14, 18, 23, 27, 30, 32] },
  },
];

export const getCaseStudy = (slug: string): CaseStudy | undefined =>
  caseStudies.find((c) => c.slug === slug);
