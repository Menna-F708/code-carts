import SectionHeader from "@/components/shared/section-header";
import ServiceDetailCard from "./service-detail-card";
import { serviceDetails } from "./services-data";

export default function ServicesGrid() {
  return (
    <section id="services" className="w-full scroll-mt-28 bg-white">
      <div className="mx-auto w-full max-w-[1440px] px-6 py-14 md:px-8 md:py-16 lg:px-20 lg:py-24">
        <SectionHeader
          eyebrow="Our Expertise"
          title="Complete Digital Solutions, Built Around Your Needs."
          className="max-w-none [&_h2]:text-[28px] [&_h2]:font-bold [&_h2]:leading-[36px] [&_h2]:tracking-[-0.015em] md:[&_h2]:text-4xl md:[&_h2]:leading-[44px] lg:[&_h2]:text-[48px] lg:[&_h2]:leading-[56px] xl:[&_h2]:whitespace-nowrap"
        />

        <p className="mt-4 max-w-[560px] text-base font-normal leading-6 text-[#525252]">
          We combine design, engineering and infrastructure to create digital
          products that are functional, scalable and ready for the real world.
        </p>

        {/* Grid: 6 columns on desktop */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:mt-14 lg:grid-cols-6">
          {serviceDetails.map((service, index) => (
            <div
              key={service.title}
              className={index < 3 ? "lg:col-span-2" : "lg:col-span-3"}
            >
              <ServiceDetailCard {...service} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}