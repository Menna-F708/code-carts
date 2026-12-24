import type { LucideIcon } from "lucide-react";
import {
  ArrowUpRightIcon,
  BriefcaseIcon,
  FolderIcon,
  FolderOpenIcon,
  InboxIcon,
  LayersIcon,
  LayoutGridIcon,
  PlusIcon,
  UserPlusIcon,
  UsersIcon,
  CheckIcon,
  FileTextIcon,
} from "lucide-react";

export const adminNav: { label: string; href: string; icon: LucideIcon }[] = [
  { label: "Overview", href: "/admin", icon: LayoutGridIcon },
  { label: "Projects", href: "/admin/projects", icon: FolderIcon },
  { label: "Services", href: "/admin/services", icon: LayersIcon },
  { label: "Team", href: "/admin/team", icon: UsersIcon },
  { label: "Client Requests", href: "/admin/requests", icon: InboxIcon },
];

export const stats: {
  label: string;
  value: number;
  note: string;
  icon: LucideIcon;
}[] = [
  {
    label: "Total Projects",
    value: 24,
    note: "Across the workspace",
    icon: FolderIcon,
  },
  {
    label: "Active Projects",
    value: 8,
    note: "Currently in progress",
    icon: FolderOpenIcon,
  },
  {
    label: "New Requests",
    value: 5,
    note: "Awaiting first review",
    icon: InboxIcon,
  },
  {
    label: "Total Services",
    value: 6,
    note: "Available to clients",
    icon: LayersIcon,
  },
];

export type RequestStatus = "New" | "In review" | "Contacted";

export const recentRequests: {
  initials: string;
  name: string;
  type: string;
  date: string;
  status: RequestStatus;
}[] = [
  {
    initials: "MB",
    name: "Maya Bennett",
    type: "Web application",
    date: "4 Nov 2026",
    status: "New",
  },
  {
    initials: "OH",
    name: "Oliver Hayes",
    type: "E-commerce website",
    date: "3 Nov 2026",
    status: "New",
  },
  {
    initials: "NP",
    name: "Nina Patel",
    type: "UI/UX design",
    date: "2 Nov 2026",
    status: "In review",
  },
  {
    initials: "EB",
    name: "Ethan Brooks",
    type: "Business website",
    date: "1 Nov 2026",
    status: "Contacted",
  },
  {
    initials: "SR",
    name: "Sofia Reed",
    type: "Backend development",
    date: "30 Oct 2026",
    status: "In review",
  },
];

export const statusStyles: Record<
  RequestStatus,
  { badge: string; dot: string }
> = {
  New: { badge: "bg-[#EAF2FF] text-[#2563EB]", dot: "bg-[#2563EB]" },
  "In review": { badge: "bg-[#FFF1E8] text-[#E85D04]", dot: "bg-[#E85D04]" },
  Contacted: { badge: "bg-[#E8F7EE] text-[#16A34A]", dot: "bg-[#16A34A]" },
};

export const activity: {
  title: string;
  text: string;
  time: string;
  icon: LucideIcon;
}[] = [
  {
    title: "Project updated",
    text: "Alex updated the Northline client portal.",
    time: "12 min ago",
    icon: BriefcaseIcon,
  },
  {
    title: "Service added",
    text: "Jordan added API integration to Services.",
    time: "48 min ago",
    icon: LayersIcon,
  },
  {
    title: "Team member invited",
    text: "Alex invited Morgan Lee as a developer.",
    time: "1 hr ago",
    icon: UserPlusIcon,
  },
  {
    title: "Request reviewed",
    text: "Alex moved Nina Patel's request to In review.",
    time: "2 hrs ago",
    icon: CheckIcon,
  },
];

export const quickActions: {
  title: string;
  text: string;
  href: string;
  icon: LucideIcon;
}[] = [
  {
    title: "Add Project",
    text: "Create a project",
    href: "/admin/projects",
    icon: PlusIcon,
  },
  {
    title: "Add Service",
    text: "Expand your services",
    href: "/admin/services",
    icon: LayersIcon,
  },
  {
    title: "Add Team Member",
    text: "Invite a teammate",
    href: "/admin/team",
    icon: UserPlusIcon,
  },
  {
    title: "View New Requests",
    text: "5 awaiting review",
    href: "/admin/requests",
    icon: FileTextIcon,
  },
];

export const arrowIcon = ArrowUpRightIcon;