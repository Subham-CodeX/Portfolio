import {
  FaGithub,
  FaLinkedin,
  FaInstagram,
  FaYoutube,
  FaFacebook,
} from "react-icons/fa";

import { Mail } from "lucide-react";

const socialIcons = {
  github: FaGithub,
  linkedin: FaLinkedin,
  instagram: FaInstagram,
  youtube: FaYoutube,
  facebook: FaFacebook,
  email: Mail,
};

export default function SocialLinks({
  links = [],
  className = "",
}) {
  return (
    <div
      className={`
        flex flex-wrap items-center gap-3
        ${className}
      `}
    >
      {links.map((social) => {
        const Icon = socialIcons[social.platform];

        if (!Icon || !social.url) {
          return null;
        }

        const isEmail =
          social.platform === "email";

        return (
          <a
            key={social.platform}
            href={social.url}
            target={isEmail ? undefined : "_blank"}
            rel={
              isEmail
                ? undefined
                : "noopener noreferrer"
            }
            aria-label={social.label}
            title={social.label}
            className="
              flex
              h-11
              w-11
              items-center
              justify-center
              rounded-xl
              border
              border-border
              bg-card
              text-muted
              transition-all
              duration-300
              hover:-translate-y-1
              hover:border-primary/40
              hover:bg-primary/10
              hover:text-primary
              hover:shadow-gold
            "
          >
            <Icon size={18} />
          </a>
        );
      })}
    </div>
  );
}
