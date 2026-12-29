import SectionTitle from "../components/common/SectionTitle";
import ContactInformation from "../components/contact/ContactInformation";
import ContactForm from "../components/contact/ContactForm";
import ContactAvailability from "../components/contact/ContactAvailability";
import ScrollReveal from "../components/common/ScrollReveal";

import {
  contactConfig,
} from "../data/contact";

export default function Contact() {
  return (
    <div className="contact-page">

      <SectionTitle
        eyebrow="Let's Connect"
        title={contactConfig.title}
        subtitle={contactConfig.subtitle}
      />

      <ScrollReveal>
        <ContactAvailability />
      </ScrollReveal>

      <ScrollReveal>
        <ContactInformation />
      </ScrollReveal>

      <ScrollReveal>
        <ContactForm />
      </ScrollReveal>

    </div>
  );
}
