import { useState } from "react";

import {
  Mail,
  Phone,
  MapPin,
  GraduationCap,
  University,
  Download,
  ChevronDown,
  UserRound,
} from "lucide-react";

import {
  motion as Motion,
  AnimatePresence,
  useReducedMotion,
} from "framer-motion";

// import Button from "../common/Button";
import SocialLinks from "../common/SocialLinks";
import { profile } from "../../data/profile";
import { resumeInfo } from "../../data/resume";

function ProfileInfoItem({
  icon: Icon,
  label,
  value,
  href,
}) {
  if (!value) return null;

  return (
    <div className="flex min-w-0 items-center gap-3">

      <div className="profile-info-icon">
        <Icon size={19} strokeWidth={1.7} />
      </div>

      <div className="min-w-0 flex-1">

        <p className="mb-1 text-[10px] font-medium uppercase tracking-wider text-muted">
          {label}
        </p>

        {href ? (
          <a
            href={href}
            title={value}
            className="block break-all text-xs leading-relaxed text-heading transition-colors hover:text-primary"
          >
            {value}
          </a>
        ) : (
          <p className="text-xs leading-relaxed text-heading">
            {value}
          </p>
        )}

      </div>
    </div>
  );
}


function ProfileDetails() {
  return (
    <>
      <div className="my-6 border-t border-border" />

      <div className="flex flex-col gap-5">

        <ProfileInfoItem
          icon={Mail}
          label="Email"
          value={profile.email}
          href={`mailto:${profile.email}`}
        />

        <ProfileInfoItem
          icon={Phone}
          label="Phone"
          value={profile.phone}
          href={`tel:${profile.phone}`}
        />

        <ProfileInfoItem
          icon={GraduationCap}
          label="Education"
          value={profile.education}
        />

        <ProfileInfoItem
          icon={University}
          label="University"
          value={profile.university}
        />

        <ProfileInfoItem
          icon={MapPin}
          label="Location"
          value={profile.location}
        />

      </div>

      <div className="my-6 border-t border-border" />

          {resumeInfo.pdfAvailable ? (
            <a
              href={resumeInfo.pdfUrl}
              download="Subham-Resume.pdf"
              className="resume-download-button w-full"
            >
              <Download size={18} />
              Download Resume
            </a>
          ) : (
            <button
              type="button"
              disabled
              className="resume-download-button w-full"
            >
              <Download size={18} />
              Download Resume
            </button>
    )}

      <SocialLinks
        links={profile.socialLinks}
        className="mt-5 justify-center"
      />
    </>
  );
}


export default function Sidebar() {
  const [expanded, setExpanded] = useState(false);

  const [imageError, setImageError] =
    useState(false);

  const reduceMotion = useReducedMotion();

  return (
    <aside
      className="portfolio-sidebar panel p-5 sm:p-6"
      aria-label="Developer profile"
    >

      {/* Profile header */}
      <div className="flex items-center gap-4 sm:gap-6 min-[1101px]:flex-col min-[1101px]:text-center">

        {/* Profile photograph */}
        <div className="profile-image-frame shrink-0">

          {!imageError && profile.image ? (
            <img
              src={profile.image}
              alt={`${profile.name} profile`}
              onError={() => setImageError(true)}
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center rounded-[18px] bg-card">

              <UserRound
                size={48}
                strokeWidth={1.3}
                className="text-primary"
              />

            </div>
          )}

        </div>

        <div className="min-w-0 flex-1">

          <h1 className="font-heading text-2xl font-bold tracking-tight text-heading sm:text-3xl">
            {profile.name}
            <span className="text-primary">.</span>
          </h1>

          <div className="mt-3 inline-flex rounded-lg border border-primary/15 bg-primary/5 px-3 py-1.5">

            <span className="text-xs font-medium text-primary">
              {profile.role}
            </span>

          </div>

          {profile.availableForWork && (
            <div className="mt-4 flex items-center gap-2 min-[1101px]:justify-center">

              <span className="relative flex h-2 w-2">

                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-success opacity-60 motion-reduce:animate-none" />

                <span className="relative inline-flex h-2 w-2 rounded-full bg-success" />

              </span>

              <span className="text-[11px] text-muted">
                Available for opportunities
              </span>

            </div>
          )}

        </div>

        <button
          type="button"
          aria-expanded={expanded}
          aria-controls="mobile-profile-details"
          aria-label={
            expanded
              ? "Hide profile details"
              : "Show profile details"
          }
          onClick={() => setExpanded((prev) => !prev)}
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-border bg-card text-primary transition-colors hover:border-primary/40 md:hidden"
        >

          <Motion.span
            animate={{
              rotate: expanded ? 180 : 0,
            }}
            transition={{
              duration: reduceMotion ? 0 : 0.25,
            }}
          >
            <ChevronDown size={19} />
          </Motion.span>

        </button>

      </div>

      <div className="hidden md:block">
        <ProfileDetails />
      </div>

      <div
        id="mobile-profile-details"
        className="md:hidden"
      >
        <AnimatePresence initial={false}>

          {expanded && (
            <Motion.div
              key="profile-details"
              initial={{
                height: 0,
                opacity: 0,
              }}
              animate={{
                height: "auto",
                opacity: 1,
              }}
              exit={{
                height: 0,
                opacity: 0,
              }}
              transition={{
                duration: reduceMotion ? 0 : 0.3,
              }}
              className="overflow-hidden"
            >
              <ProfileDetails />
            </Motion.div>
          )}

        </AnimatePresence>
      </div>

    </aside>
  );
}
