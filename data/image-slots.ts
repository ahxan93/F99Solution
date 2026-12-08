/**
 * Every image slot on the site: the exact file to put in /public/images/, its size, alt text and
 * the AI prompt to generate it. One consistent style (see STYLE below).
 *
 * How it works: the site reads these file names from public/images/. A slot whose file is not
 * there yet shows a branded illustration instead, so nothing is ever broken. Generate the image,
 * save it under the exact file name, rebuild: it appears. `npm run images:prompts` writes every
 * paste-ready prompt to docs/image-prompts.md.
 */

export type SlotSize = "card" | "wide";

export interface ImageSlot {
  /** Used in code, e.g. `<SlotImage slot="seo-card" />`. */
  key: string;
  /** Exact file name inside public/images/. */
  file: string;
  /** card = 1536x1024 (cards, side images); wide = 2400x1600 (page backgrounds, banners). All 3:2. */
  size: SlotSize;
  alt: string;
  /** Short (2-5 word) Pexels photo search query used by scripts/fetch-images.ts. */
  query: string;
  /** Device the hands use. */
  device: string;
  /** What the hands are doing + camera angle. */
  scene: string;
  /** Generic holographic icons floating above the device (no brand logos). */
  icons: string;
}

export const SLOT_PIXELS: Record<SlotSize, string> = {
  card: "1536 x 1024",
  wide: "2400 x 1600",
};

/** Shared style: appended to every prompt so all images look like one set. */
export const STYLE =
  "Realistic stock-photo style close-up of real human hands (no faces visible). " +
  "Floating, semi-transparent holographic digital icons and UI elements hover above the device. " +
  "Soft, neutral, slightly blurred modern office background, natural daylight from a window, shallow depth of field. " +
  "Clean, modern, professional look, landscape 3:2 aspect ratio, sharp focus on the hands and device. " +
  "Use generic icons only. Do NOT include any real brand logos (no software, social network or company logos). " +
  "No text, letters, numbers or watermarks anywhere in the image.";

export function buildPrompt(s: ImageSlot): string {
  return `${s.scene}, using a ${s.device}. Floating holographic icons above the ${s.device}: ${s.icons}. ${STYLE}`;
}

const CLOSE = "Close-up, front-on view of hands";
const WIDE =
  "Wide composition with the hands and device placed in the right third of the frame and soft empty space on the left for text overlay; hands";
const TOP = "Top-down overhead view of hands";

interface ServiceDef {
  slug: string;
  label: string;
  device: string;
  action: string;
  icons: string;
  /** Short alt phrase for what the icons show. */
  topic: string;
  /** Pexels photo search queries for [card, hero, support]; each slot needs its own (photos are used once). */
  queries: [string, string, string];
}

const services: ServiceDef[] = [
  {
    slug: "seo",
    label: "SEO",
    device: "laptop",
    action: "typing",
    icons:
      "a magnifying glass, a rising bar chart, a ranking podium with a star, a location pin, an upward arrow",
    topic: "search and ranking",
    queries: ["seo analytics laptop screen close up", "marketing team office laptops", "business report charts paper desk"],
  },
  {
    slug: "landing-pages-funnels",
    label: "Landing page and funnel",
    device: "tablet",
    action: "sketching a page wireframe with a finger",
    icons: "a funnel, a browser window, a cursor click, a checkmark, a button shape",
    topic: "funnel and conversion",
    queries: ["ux wireframe sketch paper", "ux designers whiteboard", "design sketch notebook tablet"],
  },
  {
    slug: "analytics-tracking",
    label: "Analytics and tracking",
    device: "laptop",
    action: "pointing at the screen",
    icons: "a pie chart, a line graph, bar charts, a gauge, dashboard tiles",
    topic: "data charts",
    queries: ["analytics dashboard business team", "data analyst monitors charts office", "charts graphs desk top view"],
  },
  {
    slug: "ecommerce-development",
    label: "E-commerce development",
    device: "smartphone",
    action: "holding it with a small parcel box on the desk",
    icons: "a shopping cart, a parcel box, a credit card, a price tag, a five-star rating",
    topic: "online store",
    queries: ["small business owner packing orders", "online store warehouse packages", "shopping bags laptop desk top view"],
  },
  {
    slug: "website-design-development",
    label: "Website design and development",
    device: "laptop",
    action: "typing with a tablet showing a layout beside it",
    icons: "a browser window, code brackets, a layout grid, a cursor, a gear",
    topic: "web design and code",
    queries: ["web designer working computer", "web developers office", "web designer sketch layout desk"],
  },
  {
    slug: "full-stack-development",
    label: "Full-stack development",
    device: "laptop",
    action: "typing code",
    icons: "code brackets, a database cylinder, a gear, a cloud, a terminal prompt symbol",
    topic: "code and databases",
    queries: ["programmer code monitor", "software developers team working", "laptop code programming desk night"],
  },
  {
    slug: "crm-automation",
    label: "CRM automation",
    device: "tablet",
    action: "tapping the screen",
    icons: "contact cards, a pipeline funnel, cycling automation arrows, a handshake, a bar chart",
    topic: "contacts and automation",
    queries: ["tablet business customer", "sales team meeting office laptops", "customer data tablet office desk"],
  },
];

export const slotList: ImageSlot[] = [
  ...services.flatMap((s): ImageSlot[] => [
    {
      key: `${s.slug}-card`,
      query: s.queries[0],
      file: `service-${s.slug}.webp`,
      size: "card",
      alt: `Illustration of ${s.topic} on a ${s.device} with floating icons, representing ${s.label} services`,
      device: s.device,
      scene: `${CLOSE} ${s.action}`,
      icons: s.icons,
    },
    {
      key: `${s.slug}-hero`,
      query: s.queries[1],
      file: `service-${s.slug}-hero.webp`,
      size: "wide",
      alt: `Wide illustration of ${s.topic} on a ${s.device} with floating icons, representing ${s.label} for businesses`,
      device: s.device,
      scene: `${WIDE} ${s.action}`,
      icons: s.icons,
    },
    {
      key: `${s.slug}-support`,
      query: s.queries[2],
      file: `service-${s.slug}-support.webp`,
      size: "card",
      alt: `Illustration of a ${s.device} on a desk with ${s.topic} icons, representing ${s.label} work`,
      device: s.device,
      scene: `${TOP} ${s.action}, with a notebook and a coffee cup on a clean desk`,
      icons: s.icons,
    },
  ]),
  {
    key: "home-why-us",
    query: "diverse business team discussing office",
    file: "home-why-choose-us.webp",
    size: "wide",
    alt: "Illustration of a project plan on a tablet with floating icons",
    device: "tablet",
    scene: `${TOP} of several people at a meeting table pointing at the tablet and sticky notes (no faces)`,
    icons: "a target, linked nodes, a rising bar chart, a lightbulb, a checklist",
  },
  {
    key: "home-process",
    query: "sticky notes planning wall",
    file: "home-process.webp",
    size: "wide",
    alt: "Illustration of a step-by-step project process on a tablet",
    device: "tablet",
    scene: `${WIDE} sketching a step-by-step flow`,
    icons: "five connected step circles, arrows, a checklist, a calendar, a rocket",
  },
  {
    key: "home-cta",
    query: "business owner laptop modern office window",
    file: "home-cta.webp",
    size: "wide",
    alt: "Illustration of a laptop with growth charts and floating icons on a dark blue background, representing growing a business online",
    device: "laptop",
    scene: `${WIDE} typing at dusk, with soft blue city lights blurred through a window behind (deep blue tones)`,
    icons: "a rocket, an upward growth arrow, a rising chart, a target, stars",
  },
  {
    key: "about-story",
    query: "colleagues working together office",
    file: "about-team-at-work.webp",
    size: "card",
    alt: "Illustration of laptops with shared charts and floating icons, representing teamwork on web projects",
    device: "laptop",
    scene: `${CLOSE} of two people working side by side (no faces)`,
    icons: "linked nodes, a bar chart, a lightbulb, chat bubbles, a gear",
  },
  {
    key: "about-team",
    query: "team brainstorming whiteboard",
    file: "about-team-planning.webp",
    size: "wide",
    alt: "Illustration of a website project plan with floating icons",
    device: "tablet",
    scene: `${WIDE} of three people planning together around a table (no faces)`,
    icons: "a puzzle piece, a calendar, a target, a speech bubble, an upward arrow",
  },
  {
    key: "contact-side",
    query: "call center office agents working",
    file: "contact-customer-support.webp",
    size: "card",
    alt: "Illustration of a laptop and headset with chat icons, representing customer support",
    device: "laptop",
    scene: `${CLOSE} typing, with a headset resting beside the laptop`,
    icons: "chat bubbles, an envelope, a phone receiver, a clock, a smiling-face symbol",
  },
  {
    key: "blog-meta-vs-google",
    query: "comparing smartphone laptop desk",
    file: "blog-meta-ads-vs-google-ads-india.webp",
    size: "card",
    alt: "Illustration of a laptop and a smartphone side by side with chart icons, comparing Meta Ads and Google Ads results",
    device: "laptop with a smartphone beside it",
    scene: `${TOP} comparing two screens`,
    icons: "two bar charts side by side, hearts, a magnifying glass, a balance scale, a target",
  },
  {
    key: "blog-local-seo",
    query: "small shop storefront local business",
    file: "blog-local-seo-mumbai-guide.webp",
    size: "card",
    alt: "Illustration of a smartphone with floating map pin icons, representing local SEO",
    device: "smartphone",
    scene: `${CLOSE} holding it`,
    icons: "map pins, a storefront, a five-star rating, a magnifying glass, a compass",
  },
  {
    key: "blog-cost",
    query: "calculator budget desk",
    file: "blog-digital-marketing-cost-india.webp",
    size: "card",
    alt: "Illustration of a laptop and calculator with floating budget icons, representing digital marketing cost",
    device: "laptop with a calculator beside it",
    scene: `${TOP} working out a budget`,
    icons: "coins, a rupee-style currency symbol, a pie chart, a price tag, a rising line chart",
  },
  {
    key: "case-clinic",
    query: "doctor clinic reception",
    file: "case-clinic-local-seo.webp",
    size: "card",
    alt: "Illustration of a laptop with floating map pin and care icons, representing a clinic local SEO case study",
    device: "laptop",
    scene: `${CLOSE} typing, with a softly blurred bright clinic reception behind`,
    icons: "a map pin, a medical cross, a calendar, a five-star rating, a phone receiver",
  },
  {
    key: "case-b2b-saas",
    query: "software dashboard laptop",
    file: "case-b2b-saas-crm.webp",
    size: "card",
    alt: "Illustration of a laptop with floating pipeline and contact icons, representing a B2B SaaS CRM case study",
    device: "laptop",
    scene: `${CLOSE} using a trackpad`,
    icons: "a pipeline funnel, contact cards, cycling automation arrows, a handshake, a bar chart",
  },
  {
    key: "case-coaching",
    query: "online class teacher video call",
    file: "case-coaching-website-funnel.webp",
    size: "card",
    alt: "Illustration of a laptop with floating funnel and calendar icons, representing a coaching website funnel case study",
    device: "laptop",
    scene: `${CLOSE} typing, with a notebook beside it`,
    icons: "a funnel, a calendar, a video-call window, a checkmark, a graduation cap",
  },
];

export const imageSlots: Record<string, ImageSlot> = Object.fromEntries(
  slotList.map((s) => [s.key, s]),
);
