import type { Metadata } from "next";
import ContactSection from "@/components/sections/contact/contact-section";

export const metadata: Metadata = { title: "Contact | Code Crest" };

export default function ContactPage() {
  return (
    <div className="pt-24">
      <ContactSection />
    </div>
  );
}
