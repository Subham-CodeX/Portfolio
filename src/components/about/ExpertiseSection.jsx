import SectionTitle from "../common/SectionTitle";
import ServiceCard from "../cards/ServiceCard";

import { services } from "../../data/services";

export default function ExpertiseSection() {
  return (
    <section className="section-spacing">

      <SectionTitle
        eyebrow="My Expertise"
        title="What I Do"
        subtitle="Combining creativity, technology and problem-solving to build meaningful digital solutions."
        size="md"
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

        {services.map((service, index) => (
          <ServiceCard
            key={service.id}
            title={service.title}
            description={service.description}
            icon={service.icon}
            index={index}
          />
        ))}

      </div>

    </section>
  );
}
