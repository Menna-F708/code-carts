export type PublishStatus = "Published" | "Draft";

export type AdminProject = {
  id: string;
  name: string;
  note: string;
  description: string;
  details: string;
  category: string;
  tech: string;
  status: PublishStatus;
  updated: string;
  thumb: string;
  image?: string;
};

const desc =
  "A modern concept with thoughtful product discovery and a streamlined experience.";
const det =
  "Concept brief: design an accessible storefront for a fictional brand. No real client or commercial results are represented.";

export const adminProjects: AdminProject[] = [
  {
    id: "p1",
    name: "Nova Commerce",
    note: "Portfolio concept",
    description: desc,
    details: det,
    category: "E-commerce",
    tech: "Next.js · Stripe",
    status: "Published",
    updated: "4 Nov 2026",
    thumb: "#E3EFE9",
  },
  {
    id: "p2",
    name: "Finova Dashboard",
    note: "Portfolio concept",
    description: desc,
    details: det,
    category: "Web application",
    tech: "React · TypeScript",
    status: "Published",
    updated: "3 Nov 2026",
    thumb: "#E8E9F6",
  },
  {
    id: "p3",
    name: "Elevate Studio",
    note: "Portfolio concept",
    description: desc,
    details: det,
    category: "Business website",
    tech: "Next.js · Tailwind",
    status: "Published",
    updated: "2 Nov 2026",
    thumb: "#F5E8E0",
  },
  {
    id: "p4",
    name: "CloudSync",
    note: "Portfolio concept",
    description: desc,
    details: det,
    category: "Web application",
    tech: "React · Node.js",
    status: "Draft",
    updated: "1 Nov 2026",
    thumb: "#E2ECF5",
  },
  {
    id: "p5",
    name: "MarketHub",
    note: "Portfolio concept",
    description: desc,
    details: det,
    category: "E-commerce",
    tech: "Vue.js · Laravel",
    status: "Published",
    updated: "30 Oct 2026",
    thumb: "#F2ECDD",
  },
  {
    id: "p6",
    name: "TaskFlow",
    note: "Portfolio concept",
    description: desc,
    details: det,
    category: "Web application",
    tech: "React · Firebase",
    status: "Draft",
    updated: "28 Oct 2026",
    thumb: "#EDE8F0",
    image: "/images/Thumbnail preview2.png",
  },
];

export const projectCategories = [
  "E-commerce",
  "Web application",
  "Business website",
];
export const categoryOptions = ["All categories", ...projectCategories];
export const statusOptions = ["All statuses", "Published", "Draft"];