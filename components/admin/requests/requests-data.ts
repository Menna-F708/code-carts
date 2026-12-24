export type RequestStatus =
  | "New"
  | "Contacted"
  | "In Discussion"
  | "Accepted"
  | "Rejected";

export type ClientRequest = {
  id: string;
  name: string;
  email: string;
  phone: string;
  service: string;
  budget: string;
  description: string;
  date: string; // ISO
  status: RequestStatus;
};

export const requestStatuses: RequestStatus[] = [
  "New",
  "Contacted",
  "In Discussion",
  "Accepted",
  "Rejected",
];

export const serviceOptions = [
  "UI/UX Design",
  "Frontend Development",
  "Backend Development",
  "Server Setup & Hosting",
  "Maintenance & Support",
];

const desc =
  "A responsive client portal with secure sign-in, project progress tracking and document sharing. Clients should be able to view milestones, upload files and access their project documents in one simple dashboard.";

export const clientRequests: ClientRequest[] = [
  {
    id: "r1",
    name: "Maya Bennett",
    email: "maya.bennett@example.com",
    phone: "+1 (202) 555-0142",
    service: "Frontend Development",
    budget: "$5,000–$10,000",
    description: desc,
    date: "2026-11-04",
    status: "New",
  },
  {
    id: "r2",
    name: "Oliver Hayes",
    email: "oliver.hayes@example.com",
    phone: "+1 (202) 555-0178",
    service: "Frontend Development",
    budget: "$10,000–$15,000",
    description: desc,
    date: "2026-11-03",
    status: "New",
  },
  {
    id: "r3",
    name: "Nina Patel",
    email: "nina.patel@example.com",
    phone: "+1 (202) 555-0113",
    service: "UI/UX Design",
    budget: "$3,000–$5,000",
    description: desc,
    date: "2026-11-02",
    status: "In Discussion",
  },
  {
    id: "r4",
    name: "Ethan Brooks",
    email: "ethan.brooks@example.com",
    phone: "+1 (202) 555-0166",
    service: "Server Setup & Hosting",
    budget: "Not specified",
    description: desc,
    date: "2026-11-01",
    status: "Contacted",
  },
  {
    id: "r5",
    name: "Sofia Reed",
    email: "sofia.reed@example.com",
    phone: "+1 (202) 555-0190",
    service: "Backend Development",
    budget: "$8,000–$12,000",
    description: desc,
    date: "2026-10-30",
    status: "Accepted",
  },
  {
    id: "r6",
    name: "Leo Martinez",
    email: "leo.martinez@example.com",
    phone: "+1 (202) 555-0121",
    service: "Maintenance & Support",
    budget: "$1,000–$2,000",
    description: desc,
    date: "2026-10-28",
    status: "Rejected",
  },
];

export const statusFilterOptions = ["All statuses", ...requestStatuses];
export const serviceFilterOptions = ["All services", ...serviceOptions];
export const dateFilterOptions = [
  "Any date",
  "Last 7 days",
  "Last 30 days",
  "Older",
];

export const statusStyles: Record<
  RequestStatus,
  { badge: string; dot: string }
> = {
  New: { badge: "bg-[#EAF2FF] text-[#2563EB]", dot: "bg-[#2563EB]" },
  Contacted: { badge: "bg-[#E8F7EE] text-[#16A34A]", dot: "bg-[#16A34A]" },
  "In Discussion": {
    badge: "bg-[#FFF1E8] text-[#E85D04]",
    dot: "bg-[#E85D04]",
  },
  Accepted: { badge: "bg-[#E8F7EE] text-[#16A34A]", dot: "bg-[#16A34A]" },
  Rejected: { badge: "bg-[#FEF2F2] text-[#DC2626]", dot: "bg-[#DC2626]" },
};

export function formatDate(iso: string) {
  return new Date(iso + "T00:00:00").toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}
