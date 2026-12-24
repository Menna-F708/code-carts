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
  name: string;
  description: string;
  category: string;
  status: ServiceStatus;
  updated: string;
  icon: LucideIcon;
};

export const adminServices: AdminService[] = [
  {
    name: "UI/UX Design",
    description: "Interfaces & prototypes",
    category: "Design",
    status: "Active",
    updated: "4 Nov 2026",
    icon: LayersIcon,
  },
  {
    name: "Frontend Development",
    description: "Responsive web interfaces",
    category: "Development",
    status: "Active",
    updated: "3 Nov 2026",
    icon: CodeXmlIcon,
  },
  {
    name: "Backend Development",
    description: "APIs & data systems",
    category: "Development",
    status: "Active",
    updated: "2 Nov 2026",
    icon: DatabaseIcon,
  },
  {
    name: "Server Setup & Hosting",
    description: "Server configuration",
    category: "Infrastructure",
    status: "Active",
    updated: "1 Nov 2026",
    icon: ServerIcon,
  },
  {
    name: "Deployment",
    description: "Release pipelines",
    category: "DevOps",
    status: "Draft",
    updated: "30 Oct 2026",
    icon: RocketIcon,
  },
  {
    name: "Maintenance & Support",
    description: "Updates & issue fixes",
    category: "Support",
    status: "Active",
    updated: "28 Oct 2026",
    icon: HeadphonesIcon,
  },
];

export const serviceCategoryOptions = [
  "All categories",
  "Design",
  "Development",
  "Infrastructure",
  "DevOps",
  "Support",
];
export const serviceStatusOptions = ["All statuses", "Active", "Draft"];
