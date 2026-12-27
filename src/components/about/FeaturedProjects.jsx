import { ArrowUpRight } from "lucide-react";

import SectionTitle from "../common/SectionTitle";
import Button from "../common/Button";

import FeaturedProjectCard from "../cards/FeaturedProjectCard";

import { projects } from "../../data/projects";

export default function FeaturedProjects() {
  const featuredProjects = projects
    .filter((project) => project.featured)
    .slice(0, 3);

  if (featuredProjects.length === 0) {
    return null;
  }

  return (
    <section className="section-spacing">

      <SectionTitle
        eyebrow="Selected Work"
        title="Featured Projects"
        subtitle="A selection of projects that reflect my interests, technical skills and approach to solving real-world problems."
        size="md"
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 min-[1400px]:grid-cols-3">

        {featuredProjects.map((project) => (
          <FeaturedProjectCard
            key={project.id}
            project={project}
          />
        ))}

      </div>

      <div className="mt-6 flex justify-center">

        <Button
          to="/projects"
          variant="outline"
          icon={ArrowUpRight}
          iconPosition="right"
        >
          View All Projects
        </Button>

      </div>

    </section>
  );
}
