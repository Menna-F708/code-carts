import Footer from "@/components/shared/footer";
import { SiteHeader } from "@/components/shared/navbar";

export default function SiteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <SiteHeader />
      {children}
      <Footer />
    </>
  );
}