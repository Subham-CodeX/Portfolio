import { Quote } from "lucide-react";

import SectionTitle from "../common/SectionTitle";

import { aboutInfo } from "../../data/about";

export default function AboutIntro() {
  return (
    <section className="section-spacing">

      <SectionTitle
        eyebrow={aboutInfo.eyebrow}
        title={aboutInfo.title}
        size="md"
      />

      <div className="space-y-4">

        {aboutInfo.introduction.map((paragraph, index) => (
          <p
            key={index}
            className="text-sm leading-[1.9] text-muted sm:text-base"
          >
            {paragraph}
          </p>
        ))}

      </div>

      <div className="developer-quote mt-7">

        <Quote
          size={28}
          strokeWidth={1.5}
          className="shrink-0 text-primary"
          aria-hidden="true"
        />

        <div>

          <p className="text-sm italic leading-relaxed text-heading sm:text-base">
            "{aboutInfo.philosophy}"
          </p>

          <p className="mt-3 text-xs font-medium uppercase tracking-wider text-primary">
            My Development Philosophy
          </p>

        </div>

      </div>

    </section>
  );
}
