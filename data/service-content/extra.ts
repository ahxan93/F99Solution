import type { ServiceExtra } from "../service-types";

/** Extra sections for every service page. Keyed by service slug. */
export const extraContent: Record<string, ServiceExtra> = {
  seo: {
    approach:
      "We start with what your customers type into Google, not a keyword export. We match each search to a page that answers it, fix what stops Google reading it and build trust signals around it. Local businesses also get a Google Business Profile plan, because maps often appear first in Mumbai.",
    mistakes: [
      "Targeting keywords nobody buys with, so traffic rises but enquiries do not.",
      "Ignoring technical problems such as slow pages, duplicate content and blocked resources.",
      "Publishing thin pages for every area name instead of useful, distinct content.",
      "Buying cheap links that put the site at risk of a penalty.",
    ],
    measure: [
      "Organic enquiries and calls",
      "Impressions and clicks in Search Console",
      "Rankings for priority keywords",
      "Google Business Profile actions",
      "Indexed pages and Core Web Vitals",
    ],
    prepare: [
      "Access to Google Search Console, Analytics and your website CMS.",
      "A list of your main services, locations and best customers.",
      "The competitors you want us to benchmark.",
      "Someone who can approve changes within a few working days.",
    ],
    extraFaq: {
      q: "Is SEO worth it for a small business?",
      a: "Yes, if your customers search for what you sell. Start with a few high-intent services and your local area, then build steadily.",
    },
  },

  "landing-pages-funnels": {
    approach:
      "A landing page succeeds when it answers one visitor question quickly: is this for me, and can I trust it? We write the headline, proof and form around that question, build for phones first and keep the page light. Then we test one change at a time so you learn what actually moves conversion.",
    mistakes: [
      "Adding menus and links that lead visitors away from the offer.",
      "Asking for too many form fields up front.",
      "Making promises without proof.",
      "Launching without checking speed on a mobile connection.",
    ],
    measure: [
      "Conversion rate",
      "Enquiries per page",
      "Form completion rate",
      "Bounce rate and scroll depth",
      "Time to first content on mobile",
    ],
    prepare: [
      "Your offer and any guarantees you can honestly state.",
      "Testimonials, results or logos you have permission to use.",
      "Brand assets and photos.",
      "The tool where leads should arrive.",
    ],
    extraFaq: {
      q: "How do I improve my landing page conversion rate?",
      a: "Clarify the headline, shorten the form, add real proof, speed up loading and place one clear button above the fold. Then run A/B tests, changing one element at a time.",
    },
  },

  "analytics-tracking": {
    approach:
      "We treat tracking as infrastructure. First we decide which actions matter to the business, such as a call, a form, a purchase or a booked demo. Then we implement them once, name them consistently and test them against real orders or CRM records. Dashboards come last, built from data we have verified.",
    mistakes: [
      "Counting every page view as a conversion.",
      "Leaving old Universal Analytics goals unmigrated.",
      "Installing the same tag twice through the theme and Tag Manager.",
      "Ignoring consent settings, which risks both data loss and compliance problems.",
    ],
    measure: [
      "Event accuracy against real orders or leads",
      "Conversion rate by source and campaign",
      "Revenue and enquiries by traffic source",
      "Gaps between tracked and actual leads",
      "How often your team uses the reports",
    ],
    prepare: [
      "Admin access to GA4, Tag Manager and Search Console.",
      "Developer access or a developer contact for site changes.",
      "A list of key actions and funnels.",
      "Orders or lead data to check the numbers against.",
    ],
    extraFaq: {
      q: "What events should I track in GA4?",
      a: "Track actions that show intent and revenue: form submissions, calls, WhatsApp clicks, add to cart, checkout steps and purchases. Start with a small, well-named set rather than every possible click.",
    },
  },

  "ecommerce-development": {
    approach:
      "We build the buying journey first: can a visitor find the product, trust it and pay in a few taps on a phone? Then we make the back office easy, because a store your team struggles to update goes stale. We choose Shopify, WooCommerce or custom code to match the job, not our preference.",
    mistakes: [
      "Picking a platform before listing shipping, tax and integration needs.",
      "Installing many plugins that slow the store and break on updates.",
      "Asking shoppers to create an account before they can pay.",
      "Replacing an old store without redirects, which loses search rankings.",
    ],
    measure: [
      "Checkout completion rate",
      "Conversion rate and average order value",
      "Page speed on mobile",
      "Failed payments and checkout errors",
      "Organic traffic to category and product pages",
    ],
    prepare: [
      "A product list with images, descriptions and stock details.",
      "Business documents needed by your payment gateway.",
      "Shipping, returns and tax rules.",
      "The person who will manage orders after launch.",
    ],
    extraFaq: {
      q: "What do I need before building an online store?",
      a: "A product list with photos, your shipping and returns policy, business details for the payment gateway and a clear idea of who will pack and answer orders.",
    },
  },

  "website-design-development": {
    approach:
      "We plan the site around the questions visitors ask before they contact you. Pages are written to answer them, structured so Google can read them and built with fast, modern tools. You see designs before development starts, so changes happen when they are cheap, and you can edit your own content after launch.",
    mistakes: [
      "Starting design before agreeing the goal of each page.",
      "Using heavy images and plugins that slow the site.",
      "Forgetting redirects when replacing an old site, which loses rankings.",
      "Launching without analytics and form testing.",
    ],
    measure: [
      "Page speed and Core Web Vitals",
      "Enquiries and conversion rate",
      "Organic traffic after launch",
      "Mobile usability issues",
      "Form and tracking accuracy",
    ],
    prepare: [
      "Your logo, brand colours and photos.",
      "Content or interviews so we can write the copy.",
      "Access to your domain and current hosting.",
      "One person who can approve designs.",
    ],
    extraFaq: {
      q: "What should I include on a business website?",
      a: "Clear service pages, an about page with real proof of expertise, reviews, contact details, a simple enquiry form and a fast mobile experience. Add useful content such as guides and FAQs as you grow.",
    },
  },

  "full-stack-development": {
    approach:
      "We build the smallest version that proves the idea, then grow it. That means clear milestones, working software every couple of weeks and honest estimates. We choose reliable technology where we can and document decisions, so the application stays easy to maintain and extend.",
    mistakes: [
      "Trying to build every feature before launch.",
      "Skipping a written scope, which leads to disputes later.",
      "Ignoring security and backups until something breaks.",
      "Choosing tools because they are trendy, not because they fit.",
    ],
    measure: [
      "Milestones delivered against plan",
      "Bugs found before and after release",
      "Page and API response times",
      "User adoption and task completion",
      "Uptime and error rates",
    ],
    prepare: [
      "A description of the problem and who will use the system.",
      "Examples of current spreadsheets or processes.",
      "A list of tools it must connect to.",
      "A decision-maker for scope and priorities.",
    ],
    extraFaq: {
      q: "What is an MVP in software development?",
      a: "An MVP, or minimum viable product, is the first version with only the features needed to test the idea with real users. It lets you launch sooner, learn from feedback and invest in what works.",
    },
  },

  "crm-automation": {
    approach:
      "We copy your real sales process into the CRM before adding any automation. Every stage, field and rule should match how your team works, otherwise people stop using it. Then we automate the slow parts, such as instant replies, assignments and reminders, so leads get a fast, consistent response.",
    mistakes: [
      "Customising the CRM before mapping the sales process.",
      "Adding too many fields, which discourages data entry.",
      "Letting leads from forms, calls and WhatsApp sit outside the system.",
      "Skipping training and then blaming the tool.",
    ],
    measure: [
      "Speed to first response",
      "Lead-to-meeting and lead-to-sale rates",
      "Follow-ups completed on time",
      "Pipeline value by stage",
      "Source-to-revenue reporting",
    ],
    prepare: [
      "A walkthrough of how you handle leads today.",
      "Your lead sources and tools.",
      "Existing contact lists for import.",
      "The team members who will use the CRM.",
    ],
    extraFaq: {
      q: "How do I choose between HubSpot and Zoho?",
      a: "Compare team size, integrations and the features you actually need. HubSpot offers a polished all-in-one experience, while Zoho offers broad features and deep customisation. We can run a short evaluation against your workflow.",
    },
  },
};
