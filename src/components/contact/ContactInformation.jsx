import {
  Mail,
  Phone,
  MapPin,
} from "lucide-react";

import {
  FaLinkedinIn,
  FaGithub,
} from "react-icons/fa";

import { profile } from "../../data/profile";
import SocialLinks from "../common/SocialLinks";
import ContactInfoCard from "./ContactInfoCard";

export default function ContactInformation() {
  const socialLinks =
    profile.socialLinks || [];

  const linkedin = socialLinks.find(
    (item) =>
      item.platform?.toLowerCase() ===
      "linkedin"
  );

  const github = socialLinks.find(
    (item) =>
      item.platform?.toLowerCase() ===
      "github"
  );

  const phoneHref = profile.phone
    ? `tel:${profile.phone.replace(
        /[^\d+]/g,
        ""
      )}`
    : undefined;

  return (
    <section
      className="contact-information"
      aria-label="Contact information"
    >

      <div className="contact-section-heading">

        <h2>Contact Information</h2>

        <p>
          Choose your preferred way to
          connect with me.
        </p>

      </div>

      <div className="contact-info-grid">

        {profile.email && (
          <ContactInfoCard
            icon={Mail}
            title="Email Address"
            value={profile.email}
            href={`mailto:${profile.email}`}
            copyable
          />
        )}

        {profile.phone && (
          <ContactInfoCard
            icon={Phone}
            title="Phone Number"
            value={profile.phone}
            href={phoneHref}
            copyable
          />
        )}

        {profile.location && (
          <ContactInfoCard
            icon={MapPin}
            title="Location"
            value={profile.location}
          />
        )}

        {linkedin?.url && (
          <ContactInfoCard
            icon={FaLinkedinIn}
            title="LinkedIn"
            value="Connect on LinkedIn"
            href={linkedin.url}
            external
          />
        )}

        {github?.url && (
          <ContactInfoCard
            icon={FaGithub}
            title="GitHub"
            value="Explore my repositories"
            href={github.url}
            external
          />
        )}

      </div>

      <div className="contact-social-section">

        <h3>Find Me Online</h3>

        <p>
          Follow my development journey
          and explore my latest work.
        </p>

        <SocialLinks links={socialLinks} />

      </div>

    </section>
  );
}
