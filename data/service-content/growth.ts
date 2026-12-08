import type { ServiceContent } from "../service-types";

/** Content for the search, conversion and tracking services. Keyed by service slug. */
export const growthContent: Record<string, ServiceContent> = {
  seo: {
    h1: "SEO Services in Mumbai That Bring You Customers, Not Just Traffic",
    intro:
      "Our SEO services in Mumbai help local and national businesses rank for the searches that lead to enquiries. We combine technical fixes, on-page optimisation and local SEO, and we report on leads and calls, not only rankings.",
    topic: "search engine optimisation (SEO)",
    what: [
      "SEO is the work of making your website easier for Google to understand and more useful to the people who search. It covers three areas: the technical health of your site, the quality and structure of your pages, and the signals that show Google your business can be trusted, such as reviews, links and a complete Google Business Profile.",
      "Good SEO starts slowly and compounds. The work you do keeps bringing visitors long after it is done. That is why we plan around enquiries and revenue instead of a list of keywords, and why we show you exactly what changed each month.",
    ],
    whoFor: [
      "Service businesses in Mumbai, Thane, Navi Mumbai and Pune that depend on local search, such as clinics, coaching centres, interior designers and law firms.",
      "Ecommerce brands that want category and product pages to bring steady organic sales.",
      "B2B companies that need qualified inbound leads from search.",
      "Businesses whose website looks fine but gets little traffic or few enquiries.",
    ],
    includes: [
      "Keyword and search-intent research",
      "Technical audit: crawlability, speed, mobile and schema",
      "On-page optimisation of titles, headings, copy and internal links",
      "Local SEO and Google Business Profile management",
      "Content roadmap and new page creation",
      "Quality link and citation building",
    ],
    process: [
      {
        title: "Audit",
        text: "We crawl your site, review Google Search Console and benchmark three competitors to find what holds you back.",
      },
      {
        title: "Plan",
        text: "We rank fixes by impact and effort, choose target keywords by intent and agree a 90-day roadmap with you.",
      },
      {
        title: "Fix",
        text: "We resolve technical issues first, because great content on a weak foundation rarely performs.",
      },
      {
        title: "Publish",
        text: "We optimise existing pages, create new ones and build local and link signals.",
      },
      {
        title: "Report",
        text: "Each month you get a plain-language report on rankings, traffic, calls and enquiries, with clear next steps.",
      },
    ],
    deliverables: [
      "Full technical and on-page SEO audit",
      "Keyword map and 90-day roadmap",
      "Optimised pages and new content",
      "Google Business Profile setup or clean-up",
      "Monthly performance report",
    ],
    tools: [
      "Google Search Console",
      "GA4",
      "Screaming Frog",
      "Ahrefs or Semrush",
      "PageSpeed Insights",
    ],
    costFactors: [
      "Competition: ranking for a local service term takes less effort than a national, high-value keyword.",
      "Site condition: a site with technical problems needs more work before content can pay off.",
      "Content volume: the number of new pages and articles your market requires.",
      "Locations: each extra city or branch adds profile and page work.",
    ],
    results: [
      "Most sites see early movement in indexing, impressions and local visibility within two to three months. A meaningful rise in organic enquiries usually takes four to six months, and longer in competitive markets.",
      "We do not promise rankings or a number one position, and no honest agency can. We commit to a clear process, transparent reporting and steady improvement in the traffic and enquiries that matter.",
    ],
    faqs: [
      {
        q: "How is the cost of SEO decided?",
        a: "It depends on scope: competition, site size, the number of locations and how much content is needed. We give a fixed quote after a free call and a look at your website.",
      },
      {
        q: "How long does SEO take to work?",
        a: "Expect early signals in two to three months and a steady rise in leads from month four to six. Highly competitive keywords take longer. Because SEO compounds, results usually keep improving after the first six months.",
      },
      {
        q: "What is the difference between local SEO and regular SEO?",
        a: "Regular SEO helps you rank for a topic anywhere. Local SEO helps you appear for searches tied to a place, such as 'dentist near me' or 'CA in Andheri', through your Google Business Profile, reviews, citations and location pages.",
      },
      {
        q: "What is Google Business Profile optimisation?",
        a: "It is the work of completing and maintaining your free business listing on Google: categories, services, photos, hours and review replies. A well-kept profile helps you appear on Maps and in local results.",
      },
      {
        q: "Do you guarantee first-page rankings?",
        a: "No. Google's results change constantly and nobody controls them. We guarantee the work: a documented process, honest reporting and a plan tied to enquiries rather than vanity rankings.",
      },
    ],
    related: ["website-design-development", "analytics-tracking", "landing-pages-funnels"],
    blog: "local-seo-mumbai-guide",
  },

  "landing-pages-funnels": {
    h1: "Landing Page Design Services in India That Turn Clicks into Leads",
    intro:
      "Our landing page design services in India build focused pages and funnels that turn visitors into enquiries. Every page has one goal, fast loading, clear proof and tracking, then we test it so more of your visitors get in touch.",
    topic: "landing pages and funnels",
    what: [
      "A landing page is a page built for one action, such as booking a call, requesting a quote or buying a product. It removes the navigation and distractions of a normal website so visitors focus on a single decision.",
      "A funnel connects several steps: the link that brings someone in, the page, the form, the confirmation and the follow-up. Small gains at each step multiply, which is why a better page often adds more enquiries than simply sending more traffic.",
    ],
    whoFor: [
      "Businesses running campaigns that send visitors to a general homepage.",
      "Coaches, consultants and course creators selling webinars or programmes.",
      "Real estate developers and education providers collecting enquiries for specific projects.",
      "Ecommerce brands launching a product or offer.",
      "Teams that want to test different offers quickly.",
    ],
    includes: [
      "Offer and message strategy",
      "Conversion-focused design and copy",
      "Lead forms, calendars and payment links",
      "Thank-you pages and automated follow-up",
      "Heatmaps and A/B testing",
      "Fast, mobile-first development",
    ],
    process: [
      {
        title: "Define",
        text: "We clarify the offer, the audience and the single action you want visitors to take.",
      },
      {
        title: "Design",
        text: "We write the page around your customer's questions, then design it mobile-first.",
      },
      {
        title: "Build",
        text: "We develop a fast page, connect forms to your CRM or WhatsApp and set up event tracking.",
      },
      {
        title: "Launch",
        text: "We test forms, speed and tracking on real devices before any traffic arrives.",
      },
      {
        title: "Test",
        text: "We use heatmaps and A/B tests on headlines, forms and calls to action to lift conversion.",
      },
    ],
    deliverables: [
      "Live landing pages",
      "Funnel flow and follow-up automations",
      "Conversion tracking",
      "Test plan and results",
      "Editable templates for future campaigns",
    ],
    tools: ["Next.js", "Webflow", "Microsoft Clarity or Hotjar", "VWO", "Calendly"],
    costFactors: [
      "Number of pages and steps: a single page is less work than a multi-step funnel.",
      "Copy and design: custom writing and illustration take more time.",
      "Integrations: CRM, payments, WhatsApp and booking tools add setup.",
      "Testing: ongoing A/B tests are scoped separately.",
      "Variations: pages for several audiences or offers need extra versions and tracking.",
    ],
    results: [
      "A well-built landing page usually lifts conversion rates compared with a general homepage, but the size of the lift depends on your offer, traffic quality and starting point.",
      "We measure conversion rate and enquiries before and after, and we share the data with you. We do not promise a specific uplift, because the offer matters as much as the page.",
    ],
    faqs: [
      {
        q: "What is the difference between a landing page and a website?",
        a: "A website helps visitors explore. A landing page guides them to one action. For a campaign or a specific offer, a focused page usually converts better because there is nothing else to click.",
      },
      {
        q: "How is the cost of a landing page decided?",
        a: "It depends on scope: the number of sections and steps, the copy and design effort, and integrations. We give a fixed quote after a free call.",
      },
      {
        q: "How long does it take to build a landing page?",
        a: "Most pages go live within five to ten working days once the offer, copy direction and assets are approved.",
      },
      {
        q: "What makes a landing page convert well?",
        a: "A clear promise in the headline, proof such as reviews or results, a short form, fast loading, mobile-friendly design and one obvious call to action.",
      },
      {
        q: "Do you build landing pages on WordPress or custom code?",
        a: "Both. We choose the platform based on speed, your team's editing needs and integrations. We can also hand over templates your team can reuse.",
      },
      {
        q: "Can you connect the form to my CRM or WhatsApp?",
        a: "Yes. Leads can flow into HubSpot, Zoho or a custom CRM and trigger instant WhatsApp or email replies, so no enquiry waits for a manual follow-up.",
      },
      {
        q: "What is a sales funnel?",
        a: "A funnel is the path from first click to purchase: a link or search result, a landing page, a form, a follow-up and a sale. We map each step and fix the weakest one first.",
      },
    ],
    related: ["website-design-development", "crm-automation", "analytics-tracking"],
    blog: "local-seo-mumbai-guide",
  },

  "analytics-tracking": {
    h1: "Google Analytics 4 Setup Services for Data You Can Trust",
    intro:
      "Our Google Analytics 4 setup services give you tracking you can trust. We configure GA4, Google Tag Manager and conversion tracking, test every event, and build dashboards so you can see which pages and sources actually bring enquiries and sales.",
    topic: "analytics and tracking",
    what: [
      "Analytics and tracking record what visitors do on your site and connect those actions to the searches, links and campaigns that brought them. Without it, you are making decisions on guesses.",
      "Modern tracking has several moving parts: GA4 events, a tag manager, conversion definitions, server-side events and consent settings. A small mistake in any of them can double count leads or miss them entirely, which makes every report built on top of it misleading.",
    ],
    whoFor: [
      "Businesses whose website reports do not match their real enquiries or sales.",
      "Teams migrating from Universal Analytics who never rebuilt their setup properly.",
      "Online stores that need accurate purchase and revenue tracking.",
      "Companies with several traffic sources who want one clear view of performance.",
      "Businesses that need consent-aware tracking for privacy compliance.",
    ],
    includes: [
      "Tracking audit and measurement plan",
      "GA4 events, conversions and audiences",
      "Google Tag Manager implementation",
      "Conversion tracking for forms, calls, chats and purchases",
      "UTM, cross-domain and consent configuration",
      "Looker Studio dashboards",
    ],
    process: [
      {
        title: "Audit",
        text: "We review what is tracked today, find duplicates and gaps and list the events that matter to your business.",
      },
      {
        title: "Plan",
        text: "We write a measurement plan covering events, conversions, naming and who needs which report.",
      },
      {
        title: "Implement",
        text: "We configure tags, events and server-side tracking inside your own accounts.",
      },
      {
        title: "Test",
        text: "We check every event with debugging tools and compare numbers with your orders or CRM.",
      },
      {
        title: "Report",
        text: "We build dashboards and train your team to read them.",
      },
    ],
    deliverables: [
      "Measurement plan",
      "Verified tracking setup",
      "Custom dashboards",
      "Documentation of every event",
      "Handover session for your team",
    ],
    tools: [
      "Google Analytics 4",
      "Google Tag Manager",
      "Google Search Console",
      "Looker Studio",
      "Server-side Tag Manager",
    ],
    costFactors: [
      "Scope: the number of conversion events and funnels you need to track.",
      "Pages and templates: more page types need more testing.",
      "Features: custom checkout flows, logins and apps take extra work.",
      "Integrations: CRM, payment and booking tools, and server-side tracking.",
      "Dashboards: the number of reports and data sources to connect.",
    ],
    results: [
      "You will see cleaner conversion data within days of go-live. The gain shows up as more confident decisions about which pages, sources and offers deserve effort.",
      "Tracking does not create leads by itself. It tells you where leads come from, so your website, SEO and follow-up can be managed with real numbers.",
    ],
    faqs: [
      {
        q: "Why is my Google Analytics data different from my sales?",
        a: "Common reasons are missing or duplicate events, blocked trackers, attribution differences and refunds. A proper audit and server-side tracking close most of the gap.",
      },
      {
        q: "What is conversion tracking?",
        a: "It records the actions that matter to your business, such as a form submission, a call click, a chat or a purchase, along with where the visitor came from.",
      },
      {
        q: "Do I need Google Tag Manager?",
        a: "It is strongly recommended. Tag Manager lets us add and change tracking without editing site code each time, and it keeps everything organised and testable.",
      },
      {
        q: "How long does GA4 setup take?",
        a: "A standard business site takes three to seven working days including testing. Online stores and multi-site setups can take longer.",
      },
      {
        q: "Is your tracking compliant with Indian privacy rules?",
        a: "We configure consent handling so trackers respect user choices, and we avoid collecting data you do not need. You should still confirm requirements with your legal adviser.",
      },
      {
        q: "Can you track phone calls and WhatsApp clicks?",
        a: "Yes. We track call clicks, form submissions and WhatsApp chat clicks as conversions, so you can see which pages and sources produce them.",
      },
      {
        q: "Will I own my analytics account?",
        a: "Always. We work inside accounts in your name and give you full admin access and documentation.",
      },
    ],
    related: ["seo", "ecommerce-development", "crm-automation"],
    blog: "local-seo-mumbai-guide",
  },
};
