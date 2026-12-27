import {
  ArrowUpRight,
  FileText,
  Mail,
} from "lucide-react";

import {
  motion as Motion,
  useReducedMotion,
} from "framer-motion";

import Button from "../common/Button";

import { profile } from "../../data/profile";

export default function HeroSection() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="relative border-b border-border pb-10">

      <Motion.div
        initial={reduceMotion ? false : { opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="mb-5 flex flex-wrap items-center gap-3"
      >

        <span className="h-2 w-2 rounded-full bg-primary shadow-[0_0_12px_rgba(245,197,66,0.5)]" />

        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
          {profile.tagline}
        </p>

      </Motion.div>

      <Motion.h1
        initial={reduceMotion ? false : { opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="font-heading text-4xl font-bold leading-[1.15] tracking-tight text-heading sm:text-5xl xl:text-6xl"
      >

        Turning ideas into

        <span className="gold-gradient-text mt-1 block">
          digital reality.
        </span>

      </Motion.h1>

      <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted">

        Hi, I'm{" "}

        <span className="font-semibold text-heading">
          {profile.name}
        </span>

        , a Computer Science student and developer
        passionate about building modern web applications,
        mobile experiences and intelligent solutions.

      </p>

      <div className="mt-7 flex flex-wrap gap-3">

        <Button
          to="/projects"
          icon={ArrowUpRight}
          iconPosition="right"
        >
          Explore Projects
        </Button>

        <Button
          variant="outline"
          to="/resume"
          icon={FileText}
        >
          View Resume
        </Button>

        <Button
          variant="secondary"
          to="/contact"
          icon={Mail}
        >
          Contact Me
        </Button>

      </div>

    </section>
  );
}
