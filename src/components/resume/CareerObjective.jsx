import { Target } from "lucide-react";

import { resumeInfo } from "../../data/resume";

export default function CareerObjective() {
  return (
    <section className="career-objective">

      <div className="icon-box shrink-0">

        <Target
          size={25}
          strokeWidth={1.7}
        />

      </div>

      <div className="min-w-0">

        <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-primary">
          My Professional Goal
        </p>

        <h2 className="font-heading text-xl font-bold text-heading">
          Career Objective
        </h2>

        <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
          {resumeInfo.careerObjective}
        </p>

      </div>

    </section>
  );
}
