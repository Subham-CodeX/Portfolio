import { FolderCode } from "lucide-react";
import SectionTitle from "../components/common/SectionTitle";

export default function Projects() {
  return (
    <section>
      <SectionTitle
        as="h1"
        eyebrow="Selected Work"
        title="Projects"
        subtitle="A collection of applications, experiments and solutions built through technology."
      />

      <div className="surface-card flex min-h-64 flex-col items-center justify-center gap-4 p-6 text-center">

        <div className="icon-box">
          <FolderCode size={25} />
        </div>

        <h2 className="text-xl font-semibold">
          Project Showcase
        </h2>

        <p className="max-w-md text-sm leading-relaxed text-muted">
          Explore my web applications, mobile apps,
          AI projects and blockchain experiments.
        </p>

      </div>
    </section>
  );
}