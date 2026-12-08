/**
 * Credits for the stock photos in public/images/ (Pixabay). Written by `npm run images:fetch`
 * (scripts/fetch-images.ts), keyed by slot key (see data/image-slots.ts). A slot with an entry here
 * shows that photo's `alt`; slots without one keep their branded illustration and its alt text.
 * `alt` describes what the photo actually shows; edit it by hand after reviewing the photo.
 */
export interface ImageCredit {
  /** Pixabay photo id (each id is used for one slot only). */
  id: number;
  /** Contributor name. */
  photographer: string;
  /** Contributor profile on Pixabay. */
  photographerUrl: string;
  /** Pixabay page of the photo. */
  url: string;
  /** What the photo shows (reviewed). */
  alt: string;
  /** Search query that found it. */
  query: string;
}

export const imageCredits: Record<string, ImageCredit> = {
  "seo-card": {
    "id": 767776,
    "photographer": "Lalmch",
    "photographerUrl": "https://pixabay.com/users/1026205/",
    "url": "https://pixabay.com/photos/computer-summary-chart-business-767776/",
    "alt": "Close-up laptop with analytics charts and business dashboard",
    "query": "indian seo analytics laptop screen close up"
  },
  "analytics-tracking-card": {
    "id": 1841158,
    "photographer": "Pexels",
    "photographerUrl": "https://pixabay.com/users/2286921/",
    "url": "https://pixabay.com/photos/analysis-analytics-business-charts-1841158/",
    "alt": "Tablet with analytics dashboard and printed business reports on a desk.",
    "query": "indian analytics dashboard business team"
  },
  "website-design-development-card": {
    "id": 6795505,
    "photographer": "OleksandrPidvalnyi",
    "photographerUrl": "https://pixabay.com/users/4638469/",
    "url": "https://pixabay.com/photos/telework-technology-laptop-6795505/",
    "alt": "Woman working on laptop at a home office desk.",
    "query": "indian web designer working computer"
  },
  "full-stack-development-card": {
    "id": 1839406,
    "photographer": "Pexels",
    "photographerUrl": "https://pixabay.com/users/2286921/",
    "url": "https://pixabay.com/photos/code-coding-computer-data-1839406/",
    "alt": "Close-up of colorful source code on screen for programming and software development",
    "query": "indian programmer code monitor"
  },
  "crm-automation-card": {
    "id": 3213924,
    "photographer": "Mohamed_hassan",
    "photographerUrl": "https://pixabay.com/users/5229782/",
    "url": "https://pixabay.com/photos/teamwork-cooperation-brainstorming-3213924/",
    "alt": "Business team showing unity with fist bump over office desk.",
    "query": "indian tablet business customer"
  },
  "home-process": {
    "id": 1284667,
    "photographer": "Pexels",
    "photographerUrl": "https://pixabay.com/users/2286921/",
    "url": "https://pixabay.com/photos/sticky-notes-note-notice-board-1284667/",
    "alt": "Colorful handwritten sticky notes on a wall for brainstorming and planning.",
    "query": "indian sticky notes planning wall"
  },
  "blog-meta-vs-google": {
    "id": 1478822,
    "photographer": "freephotocc",
    "photographerUrl": "https://pixabay.com/users/2275370/",
    "url": "https://pixabay.com/photos/laptop-coffee-notebook-pen-glasses-1478822/",
    "alt": "Modern desk workspace with laptop, notebook, coffee, phone and glasses.",
    "query": "indian comparing smartphone laptop desk"
  },
  "blog-cost": {
    "id": 7702634,
    "photographer": "F1Digitals",
    "photographerUrl": "https://pixabay.com/users/1568321/",
    "url": "https://pixabay.com/photos/money-savings-credit-card-count-7702634/",
    "alt": "Yellow piggy bank with Indian rupees and calculator for savings",
    "query": "indian calculator budget desk"
  },
  "case-clinic": {
    "id": 563429,
    "photographer": "DarkoStojanovic",
    "photographerUrl": "https://pixabay.com/users/638422/",
    "url": "https://pixabay.com/photos/doctor-medical-medicine-health-563429/",
    "alt": "Female dentist in mask and goggles with instrument in a modern clinic.",
    "query": "indian doctor clinic reception"
  },
  "case-b2b-saas": {
    "id": 1836990,
    "photographer": "Pexels",
    "photographerUrl": "https://pixabay.com/users/2286921/",
    "url": "https://pixabay.com/photos/laptop-notebook-business-charts-1836990/",
    "alt": "Laptop with analytics dashboard and notebook on a clean office desk.",
    "query": "indian software dashboard laptop"
  },
  "about-story": {
    "id": 594090,
    "photographer": "StartupStockPhotos",
    "photographerUrl": "https://pixabay.com/users/690514/",
    "url": "https://pixabay.com/photos/startup-meeting-brainstorming-594090/",
    "alt": "Team meeting in office with notes, laptop and coffee",
    "query": "indian colleagues working together office"
  },
  "about-team": {
    "id": 1868728,
    "photographer": "Pexels",
    "photographerUrl": "https://pixabay.com/users/2286921/",
    "url": "https://pixabay.com/photos/concept-man-papers-person-plan-1868728/",
    "alt": "Back view of a man brainstorming before a wall of notes and sketches.",
    "query": "indian team brainstorming whiteboard"
  },
  "seo-hero": {
    "id": 594132,
    "photographer": "StartupStockPhotos",
    "photographerUrl": "https://pixabay.com/users/690514/",
    "url": "https://pixabay.com/photos/office-startup-business-home-office-594132/",
    "alt": "Business professional writing in a notebook beside a laptop at a modern desk.",
    "query": "indian marketing team office laptops"
  },
  "landing-pages-funnels-hero": {
    "id": 4702060,
    "photographer": "This_is_Engineering",
    "photographerUrl": "https://pixabay.com/users/11384528/",
    "url": "https://pixabay.com/photos/woman-work-office-whiteboard-4702060/",
    "alt": "Smiling businesswoman by a whiteboard during an office presentation.",
    "query": "indian ux designers whiteboard"
  },
  "analytics-tracking-support": {
    "id": 1433427,
    "photographer": "AS_Photography",
    "photographerUrl": "https://pixabay.com/users/1546875/",
    "url": "https://pixabay.com/photos/digital-marketing-technology-1433427/",
    "alt": "Tablet with analytics dashboard on desk in a modern workspace",
    "query": "indian charts graphs desk top view"
  },
  "ecommerce-development-hero": {
    "id": 5619201,
    "photographer": "tianya1223",
    "photographerUrl": "https://pixabay.com/users/4833799/",
    "url": "https://pixabay.com/photos/store-stacks-shelves-stock-5619201/",
    "alt": "Long warehouse aisle with tall racks, boxes and inventory in a distribution center.",
    "query": "indian online store warehouse packages"
  },
  "website-design-development-hero": {
    "id": 4795762,
    "photographer": "yeiferr",
    "photographerUrl": "https://pixabay.com/users/13554766/",
    "url": "https://pixabay.com/photos/computer-laptop-tech-blue-computer-4795762/",
    "alt": "Modern desk with laptop showing code in a clean office.",
    "query": "indian web developers office"
  },
  "home-why-us": {
    "id": 594091,
    "photographer": "StartupStockPhotos",
    "photographerUrl": "https://pixabay.com/users/690514/",
    "url": "https://pixabay.com/photos/meeting-brainstorming-business-594091/",
    "alt": "Colleagues brainstorming at a table with laptop and drinks in a modern office.",
    "query": "indian diverse business team discussing office"
  },
  "home-cta": {
    "id": 925806,
    "photographer": "StockSnap",
    "photographerUrl": "https://pixabay.com/users/894430/",
    "url": "https://pixabay.com/photos/office-desk-business-working-925806/",
    "alt": "Modern desk workspace with laptop, phone and coffee mug.",
    "query": "indian business owner laptop modern office window"
  },
  "case-coaching": {
    "id": 5059837,
    "photographer": "Tumisu",
    "photographerUrl": "https://pixabay.com/users/148124/",
    "url": "https://pixabay.com/photos/webinar-online-virtual-meeting-5059837/",
    "alt": "Laptop on blue table with woman on video call for online learning and webinar.",
    "query": "indian online class teacher video call"
  },
  "seo-support": {
    "id": 2785979,
    "photographer": "Goumbik",
    "photographerUrl": "https://pixabay.com/users/3752482/",
    "url": "https://pixabay.com/photos/chart-graph-finance-financial-data-2785979/",
    "alt": "Top view of desk with laptop, coffee, charts and resume in office setting.",
    "query": "indian business report charts paper desk"
  },
  "landing-pages-funnels-support": {
    "id": 791029,
    "photographer": "kaboompics",
    "photographerUrl": "https://pixabay.com/users/1013994/",
    "url": "https://pixabay.com/photos/technology-laptop-keyboard-computer-791029/",
    "alt": "Woman using laptop at wooden desk with tablet and smartphone.",
    "query": "indian design sketch notebook tablet"
  },
  "analytics-tracking-hero": {
    "id": 10503579,
    "photographer": "sakibmia24",
    "photographerUrl": "https://pixabay.com/users/57634147/",
    "url": "https://pixabay.com/photos/man-computer-trading-statistics-10503579/",
    "alt": "Professional trader analyzing stock market charts on dual monitors in a modern office.",
    "query": "indian data analyst monitors charts office"
  },
  "ecommerce-development-support": {
    "id": 1850613,
    "photographer": "Pexels",
    "photographerUrl": "https://pixabay.com/users/2286921/",
    "url": "https://pixabay.com/photos/notebook-typing-coffee-computer-1850613/",
    "alt": "Top view of hands typing on laptop with notebook, coffee, and sunglasses on wooden desk.",
    "query": "indian shopping bags laptop desk top view"
  },
  "website-design-development-support": {
    "id": 1483974,
    "photographer": "Monoar_CGI_Artist",
    "photographerUrl": "https://pixabay.com/users/2240009/",
    "url": "https://pixabay.com/photos/laptop-workstation-browsing-tablet-1483974/",
    "alt": "Modern workspace with laptop, tablet and headphones on a white desk.",
    "query": "indian web designer sketch layout desk"
  },
  "landing-pages-funnels-card": {
    "id": 2607615,
    "photographer": "StockSnap",
    "photographerUrl": "https://pixabay.com/users/894430/",
    "url": "https://pixabay.com/photos/office-work-business-workspace-2607615/",
    "alt": "Top view of desk with UI and UX wireframes in a notebook.",
    "query": "indian ux wireframe sketch paper"
  },
  "ecommerce-development-card": {
    "id": 5467838,
    "photographer": "Tumisu",
    "photographerUrl": "https://pixabay.com/users/148124/",
    "url": "https://pixabay.com/photos/woman-entrepreneur-owner-business-5467838/",
    "alt": "Confident woman in an elegant clothing boutique.",
    "query": "indian small business owner packing orders"
  },
  "full-stack-development-support": {
    "id": 2558220,
    "photographer": "StockSnap",
    "photographerUrl": "https://pixabay.com/users/894430/",
    "url": "https://pixabay.com/photos/code-coding-programming-html-2558220/",
    "alt": "Developer coding on a laptop in a modern office workspace.",
    "query": "indian laptop code programming desk night"
  },
  "crm-automation-support": {
    "id": 925900,
    "photographer": "StockSnap",
    "photographerUrl": "https://pixabay.com/users/894430/",
    "url": "https://pixabay.com/photos/business-working-laptop-macbook-925900/",
    "alt": "Laptop and tablet with charts, data, and calendar on a desk.",
    "query": "indian customer data tablet office desk"
  },
  "contact-side": {
    "id": 8754751,
    "photographer": "Telesolutionscallcentr",
    "photographerUrl": "https://pixabay.com/users/43827948/",
    "url": "https://pixabay.com/photos/call-center-call-center-services-8754751/",
    "alt": "Smiling customer service agent with headset in a modern call center office",
    "query": "indian call center office agents working"
  },
  "full-stack-development-hero": {
    "id": 6521720,
    "photographer": "Innovalabs",
    "photographerUrl": "https://pixabay.com/users/22783312/",
    "url": "https://pixabay.com/photos/software-developer-web-developer-6521720/",
    "alt": "Programmer working at night with code on screen in a modern office.",
    "query": "indian software developers team working"
  },
  "crm-automation-hero": {
    "id": 10503597,
    "photographer": "sakibmia24",
    "photographerUrl": "https://pixabay.com/users/57634147/",
    "url": "https://pixabay.com/photos/office-collaboration-technology-10503597/",
    "alt": "Business team collaborating in a modern office meeting with digital dashboards.",
    "query": "indian sales team meeting office laptops"
  }
};
