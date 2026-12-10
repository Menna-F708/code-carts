export const categories = [
  "All Projects",
  "Websites",
  "E-commerce",
  "Web Applications",
  "SaaS Platforms",
  "UI/UX Design",
] as const;

export type Category = (typeof categories)[number];

export type DiscoveryProject = {
  slug: string;
  name: string;
  category: Exclude<Category, "All Projects">;
  label: string;
  description: string;
  image: string;
  tags: string[];
};

export const discoveryProjects: DiscoveryProject[] = [
  {
    slug: "nova-commerce",
    name: "Nova Commerce",
    category: "E-commerce",
    label: "E-commerce",
    description:
      "A modern online shopping experience designed for seamless product discovery and checkout.",
    image: "/images/Preview5.jpg",
    tags: ["React", "Node.js"],
  },
  {
    slug: "finova-dashboard",
    name: "Finova Dashboard",
    category: "Web Applications",
    label: "Web Application",
    description:
      "A modern digital finance management platform with intuitive dashboard and analytics.",
    image: "/images/Product interface3.jpg",
    tags: ["React", "TypeScript"],
  },
  {
    slug: "elevate-studio",
    name: "Elevate Studio",
    category: "Websites",
    label: "Business Website",
    description:
      "A responsive digital presence designed to showcase services and generate qualified leads.",
    image: "/images/Product interface.jpg",
    tags: ["Next.js", "Tailwind CSS"],
  },
  {
    slug: "cloudsync",
    name: "CloudSync",
    category: "SaaS Platforms",
    label: "SaaS Platform",
    description:
      "A scalable cloud management platform designed to simplify digital workflows.",
    image: "/images/Preview3.jpg",
    tags: ["Next.js", "Node.js"],
  },
  {
    slug: "marketHub",
    name: "MarketHub",
    category: "E-commerce",
    label: "E-commerce",
    description:
      "A complete e-commerce experience with product management and streamlined shopping.",
    image: "/images/Preview2.jpg",
    tags: ["React", "MongoDB"],
  },
  {
    slug: "taskflow",
    name: "TaskFlow",
    category: "Web Applications",
    label: "Web Application",
    description:
      "A collaborative project management platform designed to improve team productivity.",
    image: "/images/Preview.jpg",
    tags: ["React", "Express"],
  },
];

export const PAGE_SIZE = 6; 