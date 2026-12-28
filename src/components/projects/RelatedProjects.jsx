import SectionTitle from "../common/SectionTitle";
import ProjectCard from "./ProjectCard";
import { projects } from "../../data/projects";

export default function RelatedProjects({
  currentProject,
}) {
  const availableProjects = projects.filter(
    (project) =>
      project.id !== currentProject.id
  );

  const relatedProjects = [
    ...availableProjects.filter(
      (project) =>
        project.categoryId ===
        currentProject.categoryId
    ),

    ...availableProjects.filter(
      (project) =>
        project.categoryId !==
          currentProject.categoryId &&
        project.featured
    ),

    ...availableProjects.filter(
      (project) =>
        project.categoryId !==
          currentProject.categoryId &&
        !project.featured
    ),
  ].slice(0, 2);

  if (relatedProjects.length === 0) {
    return null;
  }

  return (
    <section className="section-spacing">

      <SectionTitle
        eyebrow="Discover More"
        title="Related Projects"
        subtitle="Explore more applications and development experiences."
        size="md"
      />

      <div className="portfolio-project-grid">

        {relatedProjects.map((project) => (
          <ProjectCard
            key={project.id}
            project={project}
          />
        ))}

      </div>

    </section>
  );
}
