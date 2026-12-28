import {
  ArrowDown,
  Layers,
} from "lucide-react";

import SectionTitle from "../common/SectionTitle";

export default function ProjectArchitecture({
  architecture = [],
}) {
  if (architecture.length === 0) {
    return null;
  }

  return (
    <section className="section-spacing">

      <SectionTitle
        eyebrow="Behind The Application"
        title="System Architecture"
        subtitle="A simplified overview of the major application layers and integrations."
        size="md"
      />

      <div className="portfolio-architecture">

        {architecture.map((layer, index) => (
          <div
            key={`${layer.title}-${index}`}
            className="portfolio-architecture-step"
          >

            <article className="portfolio-architecture-node">

              <div className="portfolio-architecture-number">

                {String(index + 1).padStart(2, "0")}

              </div>

              <div className="min-w-0 flex-1">

                <h3 className="font-heading text-base font-semibold text-heading">
                  {layer.title}
                </h3>

                <p className="mt-1 text-sm text-muted">
                  {layer.description}
                </p>

              </div>

              <Layers
                size={21}
                className="shrink-0 text-primary"
              />

            </article>

            {index < architecture.length - 1 && (
              <div className="portfolio-architecture-connector">

                <ArrowDown
                  size={20}
                  strokeWidth={1.6}
                />

              </div>
            )}

          </div>
        ))}

      </div>

      <p className="mt-3 text-xs leading-relaxed text-muted">
        Conceptual architecture. Components may
        communicate through multiple paths rather
        than a strictly sequential flow.
      </p>

    </section>
  );
}
