import type { LucideIcon } from "lucide-react";
import { MailIcon, MapPinIcon, PhoneIcon, Share2Icon } from "lucide-react";

export const contactCards: {
  label: string;
  value: string;
  icon: LucideIcon;
}[] = [
  { label: "Email", value: "[Company email]", icon: MailIcon },
  { label: "Phone", value: "[Company phone number]", icon: PhoneIcon },
  { label: "Location", value: "[City, Country]", icon: MapPinIcon },
  {
    label: "Social media",
    value: "[Company social profile links]",
    icon: Share2Icon,
  },
];

export const services = [
  "UI/UX Design",
  "Frontend Development",
  "Backend Development",
  "Hosting & Server Setup",
  "Maintenance & Support",
  "Full Product",
];