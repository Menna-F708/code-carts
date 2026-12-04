import "./globals.css";
import { SiteHeader } from "@/components/shared/navbar";
import  Footer from '../components/shared/footer'
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body suppressHydrationWarning>
        <SiteHeader />
        {children}
          <Footer />

      </body>
    </html>
  );
}