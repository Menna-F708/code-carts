import type { LucideIcon } from "lucide-react";
import {
  CodeXmlIcon,
  CloudIcon,
  DatabaseIcon,
  LayersIcon,
  LayoutTemplateIcon,
  PenToolIcon,
  ShieldCheckIcon,
  TargetIcon,
  UsersIcon,
  ZapIcon,
  EyeIcon,
} from "lucide-react";

export const headingClass =
  "max-w-none [&_h2]:text-[28px] [&_h2]:font-bold [&_h2]:leading-[36px] [&_h2]:tracking-[-0.015em] md:[&_h2]:text-4xl md:[&_h2]:leading-[44px] lg:[&_h2]:text-[48px] lg:[&_h2]:leading-[56px]";

export const missionVision = [
  {
    title: "Mission",
    icon: LayersIcon,
    text: "To help businesses transform their ideas into reliable digital products through thoughtful design and innovative technology.",
    highlighted: false,
  },
  {
    title: "Vision",
    icon: EyeIcon,
    text: "To become a trusted technology partner known for building meaningful digital experiences and delivering complete web solutions.",
    highlighted: true,
  },
];

export const values: { title: string; text: string; icon: LucideIcon }[] = [
  {
    title: "Innovation",
    text: "We continuously explore better ways to solve problems through technology and creativity.",
    icon: ZapIcon,
  },
  {
    title: "Quality",
    text: "We care about every detail, from the first design decision to the final deployment.",
    icon: LayersIcon,
  },
  {
    title: "Collaboration",
    text: "We believe great digital products are built through communication and teamwork.",
    icon: UsersIcon,
  },
  {
    title: "Reliability",
    text: "We build dependable solutions and value long-term relationships with our clients.",
    icon: ShieldCheckIcon,
  },
];

export const teamMembers = [1, 2, 3, 4].map((n) => ({
  name: `Team member 0${n}`,
  role: "Role to be added",
  bio: "Add a short introduction about this team member and their contribution.",
  image: null as string | null,
}));

export const collabSteps = [
  { number: "01", title: "Understand", description: "We understand the client's goals and project requirements." },
  { number: "02", title: "Design", description: "We create user-centered experiences and clear visual interfaces." },
  { number: "03", title: "Develop", description: "We turn designs into functional and scalable digital products." },
  { number: "04", title: "Deploy", description: "We configure the infrastructure and launch the final product." },
  { number: "05", title: "Support", description: "We continue improving and maintaining the delivered solution." },
];

export const capabilities: {
  title: string;
  icon: LucideIcon;
}[] = [
  { title: "Frontend Development", icon: LayoutTemplateIcon },
  { title: "Backend Development", icon: CodeXmlIcon },
  { title: "Databases", icon: DatabaseIcon },
  { title: "Tools & Infrastructure", icon: CloudIcon },
  { title: "Design & Prototyping", icon: PenToolIcon },
];

export const diagramNodes = { TargetIcon }; 