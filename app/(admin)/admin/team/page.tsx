import type { Metadata } from "next";

import TeamManager from "@/components/admin/team/team-manager";

export const metadata: Metadata = {
  title: "Team | Dashboard",
  robots: { index: false },
};

export default function AdminTeamPage() {
  return <TeamManager />;
}
