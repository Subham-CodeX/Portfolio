import { Mail } from "lucide-react";

import SectionTitle from "../components/common/SectionTitle";
import Button from "../components/common/Button";

import { profile } from "../data/profile";

export default function Contact() {
  return (
    <section>
      <SectionTitle
        as="h1"
        eyebrow="Let's Connect"
        title="Contact"
        subtitle="Have a project, opportunity or idea? I would love to hear from you."
      />

      <div className="surface-card flex min-h-64 flex-col items-center justify-center gap-4 p-6 text-center">

        <div className="icon-box">
          <Mail size={25} />
        </div>

        <h2 className="text-xl font-semibold">
          Let's Build Something Together
        </h2>

        <p className="max-w-md text-sm leading-relaxed text-muted">
          Feel free to connect with me for
          collaborations, development projects
          and professional opportunities.
        </p>

        {profile.email && (
          <Button
            href={`mailto:${profile.email}`}
            icon={Mail}
          >
            Send Email
          </Button>
        )}

      </div>
    </section>
  );
}