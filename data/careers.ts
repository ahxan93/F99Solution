/**
 * Open roles. Leave the array EMPTY when you are not hiring — the page then shows an
 * "open application" message. Add real roles like this:
 *
 *   { title: "SEO Executive", type: "Full-time", location: "Mumbai",
 *     summary: "Run technical and local SEO for service and ecommerce clients.",
 *     requirements: ["1+ years doing SEO", "Strong reporting skills"] }
 */
export interface Role {
  title: string;
  type: "Full-time" | "Part-time" | "Internship" | "Freelance";
  location: string;
  summary: string;
  requirements: string[];
}

export const openRoles: Role[] = [];

export const careerValues = [
  {
    title: "Learn on real work",
    text: "Work on live websites, SEO projects and automations from your first month.",
  },
  {
    title: "Direct access to senior specialists",
    text: "A focused team means fast feedback, clear ownership and no layers of management.",
  },
  {
    title: "SEO + technology",
    text: "Learn across SEO, design and development instead of being boxed into one tool.",
  },
];
