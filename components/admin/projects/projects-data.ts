export type PublishStatus = "Published" | "Draft";

export type AdminProject = {
  name: string;
  note: string;
  category: string;
  tech: string;
  status: PublishStatus;
  updated: string;
  thumb: string;
};

export const adminProjects: AdminProject[] = [
  {
    name: "Nova Commerce",
    note: "Portfolio concept",
    category: "E-commerce",
    tech: "Next.js · Stripe",
    status: "Published",
    updated: "4 Nov 2026",
    thumb: "#E8EEF9",
  },
  {
    name: "Finova Dashboard",
    note: "Portfolio concept",
    category: "Web application",
    tech: "React · TypeScript",
    status: "Published",
    updated: "3 Nov 2026",
    thumb: "#E8EEF9",
  },
  {
    name: "Elevate Studio",
    note: "Portfolio concept",
    category: "Business website",
    tech: "Next.js · Tailwind",
    status: "Published",
    updated: "2 Nov 2026",
    thumb: "#F9EDE3",
  },
  {
    name: "CloudSync",
    note: "Portfolio concept",
    category: "Web application",
    tech: "React · Node.js",
    status: "Draft",
    updated: "1 Nov 2026",
    thumb: "#E8EEF9",
  },
  {
    name: "MarketHub",
    note: "Portfolio concept",
    category: "E-commerce",
    tech: "Vue.js · Laravel",
    status: "Published",
    updated: "30 Oct 2026",
    thumb: "#F9EDE3",
  },
  {
    name: "TaskFlow",
    note: "Portfolio concept",
    category: "Web application",
    tech: "React · Firebase",
    status: "Draft",
    updated: "28 Oct 2026",
    thumb: "#E8EEF9",
  },
];

export const categoryOptions = [
  "All categories",
  "E-commerce",
  "Web application",
  "Business website",
];
export const statusOptions = ["All statuses", "Published", "Draft"];