import { Award } from "lucide-react";
import SectionTitle from "../components/common/SectionTitle";

export default function Achievements() {
  return (
    <section>
      <SectionTitle
        as="h1"
        eyebrow="Recognition"
        title="Achievements"
        subtitle="Certifications, hackathons, accomplishments and important milestones in my journey."
      />

      <div className="surface-card flex min-h-64 flex-col items-center justify-center gap-4 p-6 text-center">

        <div className="icon-box">
          <Award size={25} />
        </div>

        <h2 className="text-xl font-semibold">
          Achievements & Certifications
        </h2>

        <p className="max-w-md text-sm leading-relaxed text-muted">
          My certificates, accomplishments and
          learning milestones will appear here.
        </p>

      </div>
    </section>
  );
}