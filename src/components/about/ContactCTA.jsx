import {
  ArrowUpRight,
  Mail,
  Sparkles,
} from "lucide-react";

import Button from "../common/Button";

export default function ContactCTA() {
  return (
    <section className="contact-cta section-spacing">

      <div
        className="contact-cta-decoration"
        aria-hidden="true"
      />

      <div className="relative z-10">

        <div className="mb-4 flex justify-center">

          <div className="icon-box">
            <Sparkles size={25} strokeWidth={1.6} />
          </div>

        </div>

        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-primary">
          Let's Collaborate
        </p>

        <h2 className="font-heading text-2xl font-bold leading-tight text-heading sm:text-3xl">

          Let's build something

          <span className="gold-gradient-text block">
            extraordinary.
          </span>

        </h2>

        <p className="mx-auto mt-4 max-w-lg text-sm leading-relaxed text-muted sm:text-base">

          Have an interesting project, internship opportunity
          or innovative idea? I'd love to connect, collaborate
          and create something meaningful together.

        </p>

        <div className="mt-6 flex flex-wrap justify-center gap-3">

          <Button
            to="/contact"
            icon={Mail}
          >
            Get In Touch
          </Button>

          <Button
            to="/projects"
            variant="outline"
            icon={ArrowUpRight}
            iconPosition="right"
          >
            Explore My Work
          </Button>

        </div>

      </div>

    </section>
  );
}
