import SectionHeader from "@/components/shared/section-header";
import ServiceCard from "./service-card";
import { services } from "./services-data";

export default function ServicesSection() {
  return (
    <section className="w-full bg-white">
      <div className="mx-auto w-full max-w-[1440px] px-4 py-12 md:px-8 md:py-14 lg:px-20 lg:py-16">
         {/* Header */}
        <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between lg:gap-10">
          <SectionHeader
            eyebrow="Our Services"
            title="One team, from first sketch to final launch."
          />

          <p className="max-w-[400px] text-lg font-normal text-[#525252] lg:mt-9">
            Design and engineering under one roof means fewer handoffs, clearer
            decisions and a product that feels consistent from the first screen.
          </p>
        </div>

        {/* Cards */}
        <div className="mt-8 grid grid-cols-1 gap-4 md:mt-10 md:grid-cols-2 lg:mt-16 lg:grid-cols-4 lg:gap-6">
          {services.map((service) => (
            <ServiceCard key={service.title} {...service} />
          ))}
        </div>
      </div>
    </section>
  );
}