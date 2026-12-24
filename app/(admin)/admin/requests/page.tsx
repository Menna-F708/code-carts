import type { Metadata } from "next";

import RequestsManager from "@/components/admin/requests/requests-manager";

export const metadata: Metadata = {
  title: "Client Requests | Dashboard",
  robots: { index: false },
};

export default function AdminRequestsPage() {
  return <RequestsManager />;
}
