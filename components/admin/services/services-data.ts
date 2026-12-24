import type { LucideIcon } from "lucide-react";
import {
  CodeXmlIcon,
  DatabaseIcon,
  HeadphonesIcon,
  LayersIcon,
  RocketIcon,
  ServerIcon,
} from "lucide-react";

export type ServiceStatus = "Active" | "Draft";

export type AdminService = {
  id: string;
  name: string;
  description: string;
  fullDescription: string;
  category: string;
  tech: string;
  order: number;
  status: ServiceStatus;
  updated: string;
  icon: LucideIcon;
};

export const adminServices: AdminService[] = [
  {
    id: "s1",
    name: "UI/UX Design",
    description: "Interfaces & prototypes",
    fullDescription:
      "Design clear, accessible interfaces for websites and web applications. Includes user flows, wireframes, high-fidelity screens and interactive prototypes, with a documented handoff for development.",
    category: "Design",
    tech: "Figma, FigJam",
    order: 1,
    status: "Active",
    updated: "4 Nov 2026",
    icon: LayersIcon,
  },
  {
    id: "s2",
    name: "Frontend Development",
    description: "Responsive web interfaces",
    fullDescription:
      "Build fast, responsive and accessible interfaces with modern frameworks and reusable components.",
    category: "Development",
    tech: "React, Next.js, Tailwind CSS",
    order: 2,
    status: "Active",
    updated: "3 Nov 2026",
    icon: CodeXmlIcon,
  },
  {
    id: "s3",
    name: "Backend Development",
    description: "APIs & data systems",
    fullDescription:
      "Develop secure APIs, databases and server logic that power your product.",
    category: "Development",
    tech: "Node.js, PostgreSQL",
    order: 3,
    status: "Active",
    updated: "2 Nov 2026",
    icon: DatabaseIcon,
  },
  {
    id: "s4",
    name: "Server Setup & Hosting",
    description: "Server configuration",
    fullDescription:
      "Configure servers, hosting, domains and SSL so your product runs reliably.",
    category: "Infrastructure",
    tech: "Linux, Docker",
    order: 4,
    status: "Active",
    updated: "1 Nov 2026",
    icon: ServerIcon,
  },
  {
    id: "s5",
    name: "Deployment",
    description: "Release pipelines",
    fullDescription:
      "Set up automated release pipelines and deploy your product with confidence.",
    category: "DevOps",
    tech: "GitHub Actions",
    order: 5,
    status: "Draft",
    updated: "30 Oct 2026",
    icon: RocketIcon,
  },
  {
    id: "s6",
    name: "Maintenance & Support",
    description: "Updates & issue fixes",
    fullDescription:
      "Keep your product secure, updated and running smoothly after launch.",
    category: "Support",
    tech: "Monitoring, Bug fixing",
    order: 6,
    status: "Active",
    updated: "28 Oct 2026",
    icon: HeadphonesIcon,
  },
];

export const serviceCategories = [
  "Design",
  "Development",
  "Infrastructure",
  "DevOps",
  "Support",
];
export const serviceCategoryOptions = ["All categories", ...serviceCategories];
export const serviceStatusOptions = ["All statuses", "Active", "Draft"];