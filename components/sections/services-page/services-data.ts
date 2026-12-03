import type { LucideIcon } from "lucide-react";
import {
  CloudIcon,
  Code2Icon,
  HeartHandshakeIcon,
  LayersIcon,
  LayoutTemplateIcon,
  PuzzleIcon,
  ServerIcon,
  WrenchIcon,
  ZapIcon,
} from "lucide-react";

export type ServiceDetail = {
  number: string;
  tag: string;
  title: string;
  description: string;
  features: string[];
  icon: LucideIcon;
  href: string;
};

export const serviceDetails: ServiceDetail[] = [
  {
    number: "01",
    tag: "Design",
    title: "UI/UX Design",
    description:
      "We design intuitive digital experiences that combine user needs, business goals and beautiful interfaces.",
    features: [
      "User Research",
      "User Flows & Wireframes",
      "UI Design",
      "Interactive Prototypes",
      "Design Systems",
    ],
    icon: LayoutTemplateIcon,
    href: "/contact",
  },
  {
    number: "02",
    tag: "Development",
    title: "Frontend Development",
    description:
      "We build responsive, high-performance interfaces that turn designs into seamless user experiences.",
    features: [
      "Responsive Web Development",
      "Modern Frontend Frameworks",
      "Interactive Interfaces",
      "Performance Optimization",
      "Cross-Browser Compatibility",
    ],
    icon: Code2Icon,
    href: "/contact",
  },
  {
    number: "03",
    tag: "Development",
    title: "Backend Development",
    description:
      "We develop reliable server-side systems that power your applications with security and scalability.",
    features: [
      "API Development",
      "Database Design",
      "Authentication & Authorization",
      "Business Logic",
      "System Integration",
    ],
    icon: ServerIcon,
    href: "/contact",
  },
  {
    number: "04",
    tag: "Infrastructure",
    title: "Server Setup & Hosting",
    description:
      "We provide the infrastructure needed to host, deploy, and keep your digital products running reliably.",
    features: [
      "Server Configuration",
      "Hosting Setup",
      "Domain & SSL Configuration",
      "Deployment",
      "Server Monitoring",
    ],
    icon: CloudIcon,
    href: "/contact",
  },
  {
    number: "05",
    tag: "Ongoing care",
    title: "Maintenance & Support",
    description:
      "We help keep your digital products secure, updated, and performing smoothly after launch.",
    features: [
      "Bug Fixing",
      "Performance Monitoring",
      "Security Updates",
      "Technical Support",
      "Continuous Improvements",
    ],
    icon: WrenchIcon,
    href: "/contact",
  },
];

export const whyChooseUs = [
  {
    title: "End-to-End Solutions",
    description: "Everything from design to deployment under one team.",
    icon: LayersIcon,
  },
  {
    title: "Unified Workflow",
    description:
      "Designers and developers work together for a consistent result.",
    icon: PuzzleIcon,
  },
  {
    title: "Built for Performance",
    description: "Reliable, scalable, and optimized digital products.",
    icon: ZapIcon,
  },
  {
    title: "Ongoing Partnership",
    description: "Support and maintenance beyond the initial launch.",
    icon: HeartHandshakeIcon,
  },
];

export const workSteps = [
  {
    number: "01",
    title: "Discover",
    description: "Understand the client's idea, goals, and requirements.",
  },
  {
    number: "02",
    title: "Plan & Design",
    description:
      "Define the structure and create the user experience and interface.",
  },
  {
    number: "03",
    title: "Develop",
    description: "Build the frontend, backend, and database.",
  },
  {
    number: "04",
    title: "Test & Refine",
    description:
      "Ensure quality, functionality, responsiveness, and performance.",
  },
  {
    number: "05",
    title: "Deploy",
    description: "Configure the server and launch the product.",
  },
  {
    number: "06",
    title: "Support",
    description: "Maintain, monitor, and improve the product.",
  },
];

export const techStack = [
  {
    title: "Frontend",
    items: ["React", "Next.js", "HTML", "CSS", "JavaScript"],
  },
  { title: "Backend", items: ["Node.js", "Express"] },
  { title: "Database", items: ["MongoDB", "PostgreSQL"] },
  {
    title: "Tools & Infrastructure",
    items: ["Git", "GitHub", "Docker", "Linux"],
  },
];

export const serviceFaqs = [
  {
    question: "What services does Code Crest provide?",
    answer:
      "We provide UI/UX design, frontend and backend development, server setup and hosting, and maintenance and support. We can help with one part of your product or work with you from the initial idea through deployment and ongoing care.",
  },
  {
    question: "Can I request only UI/UX design?",
    answer:
      "Yes. You can request design only, development only, or the full process.",
  },
  {
    question: "Do you handle both frontend and backend development?",
    answer: "Yes. Our team covers both sides so your product stays consistent.",
  },
  {
    question: "Do you provide hosting and server setup?",
    answer: "Yes. We configure servers, domains, SSL and deployment.",
  },
  {
    question: "Will I own the source code after delivery?",
    answer:
      "Yes. All code and design files are handed over to you at delivery.",
  },
  {
    question: "Do you offer maintenance after launch?",
    answer: "Yes. We offer maintenance, monitoring and support after launch.",
  },
  {
    question: "How long does a typical project take?",
    answer:
      "It depends on scope. We agree a timeline with you after the discovery stage.",
  },
];