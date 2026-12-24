export type Visibility = "Visible" | "Hidden";

export type TeamMember = {
  id: string;
  name: string;
  title: string;
  specialization: string;
  bio: string;
  skills: string;
  social: "LinkedIn" | "GitHub" | null;
  linkedin: string;
  github: string;
  portfolio: string;
  visibility: Visibility;
};

export const teamMembers: TeamMember[] = [
  { id: "t1", name: "Alex Lawson", title: "Project Lead", specialization: "Delivery & strategy", bio: "Leads delivery and keeps every project on track.", skills: "Planning, Communication", social: "LinkedIn", linkedin: "", github: "", portfolio: "", visibility: "Visible" },
  { id: "t2", name: "Jordan Lee", title: "Frontend Developer", specialization: "React & TypeScript", bio: "Jordan builds accessible, performant web interfaces and turns design systems into thoughtful React experiences.", skills: "React, TypeScript, Next.js, Accessibility", social: "GitHub", linkedin: "", github: "", portfolio: "", visibility: "Visible" },
  { id: "t3", name: "Morgan Chen", title: "UI/UX Designer", specialization: "Interfaces & systems", bio: "Designs clear interfaces and scalable design systems.", skills: "Figma, Prototyping", social: "LinkedIn", linkedin: "", github: "", portfolio: "", visibility: "Visible" },
  { id: "t4", name: "Sam Rivera", title: "Backend Developer", specialization: "APIs & databases", bio: "Builds secure APIs and reliable data layers.", skills: "Node.js, PostgreSQL", social: "GitHub", linkedin: "", github: "", portfolio: "", visibility: "Visible" },
  { id: "t5", name: "Casey Brooks", title: "DevOps Engineer", specialization: "Cloud & CI/CD", bio: "Automates deployment and keeps infrastructure healthy.", skills: "Docker, Linux, CI/CD", social: "GitHub", linkedin: "", github: "", portfolio: "", visibility: "Visible" },
  { id: "t6", name: "Taylor Reed", title: "QA Engineer", specialization: "Test automation", bio: "Tests every release so nothing ships broken.", skills: "Playwright, Testing", social: null, linkedin: "", github: "", portfolio: "", visibility: "Hidden" },
];

export const roleOptions = [
  "All roles",
  "Project Lead",
  "Frontend Developer",
  "UI/UX Designer",
  "Backend Developer",
  "DevOps Engineer",
  "QA Engineer",
];
export const visibilityOptions = ["All statuses", "Visible", "Hidden"];

export function initials(name: string) {
  return name
    .split(" ")
    .map((w) => w[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
} 