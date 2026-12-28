import { useState } from "react";

import {
  FolderOpen,
  Layers,
  Star,
  Search,
} from "lucide-react";

import SectionTitle from "../components/common/SectionTitle";
import ProjectCard from "../components/projects/ProjectCard";
import ProjectFilter from "../components/projects/ProjectFilter";
import ContactCTA from "../components/about/ContactCTA";
import {
  projects,
  projectCategories,
} from "../data/projects";

const projectStats = [
  {
    id: "projects",
    icon: FolderOpen,
    value: projects.length,
    label: "Total Projects",
  },

  {
    id: "categories",
    icon: Layers,
    value: new Set(
      projects.map(
        (project) => project.categoryId
      )
    ).size,
    label: "Project Categories",
  },

  {
    id: "featured",
    icon: Star,
    value: projects.filter(
      (project) => project.featured
    ).length,
    label: "Featured Projects",
  },
];

export default function Projects() {
  const [activeCategory, setActiveCategory] =
    useState("all");

  const [search, setSearch] =
    useState("");

  const normalizedSearch =
    search.trim().toLowerCase();

  const filteredProjects = projects.filter(
    (project) => {
      const matchesCategory =
        activeCategory === "all" ||
        project.categoryId === activeCategory;

      const searchableContent = [
        project.title,
        project.category,
        project.description,
        ...project.technologies,
      ]
        .join(" ")
        .toLowerCase();

      const matchesSearch =
        searchableContent.includes(
          normalizedSearch
        );

      return (
        matchesCategory &&
        matchesSearch
      );
    }
  );

  const resetFilters = () => {
    setActiveCategory("all");
    setSearch("");
  };

  return (
    <div className="projects-page">

      <SectionTitle
        eyebrow="My Work & Creations"
        title="Projects"
        subtitle="A collection of applications, experiments and digital solutions built through practical development and continuous learning."
      />

      <div className="skill-overview-grid">

        {projectStats.map((stat) => {
          const Icon = stat.icon;

          return (
            <article
              key={stat.id}
              className="skill-overview-card"
            >

              <Icon
                size={26}
                strokeWidth={1.6}
                className="text-primary"
              />

              <span className="mt-3 font-heading text-3xl font-bold text-heading">
                {stat.value}
              </span>

              <span className="mt-1 text-xs text-muted sm:text-sm">
                {stat.label}
              </span>

            </article>
          );
        })}

      </div>


      <ProjectFilter
        categories={projectCategories}
        activeCategory={activeCategory}
        onCategoryChange={setActiveCategory}
        search={search}
        onSearchChange={setSearch}
      />

      <p
        className="mb-4 mt-5 text-xs text-muted"
        aria-live="polite"
      >

        Showing {filteredProjects.length} of{" "}
        {projects.length} projects

      </p>


      {filteredProjects.length > 0 ? (
        <div className="portfolio-project-grid">

          {filteredProjects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
            />
          ))}

        </div>
      ) : (
        <div className="skill-empty-state">

          <Search
            size={38}
            strokeWidth={1.4}
            className="mx-auto text-primary"
          />

          <h2 className="mt-4 text-xl font-semibold text-heading">
            No projects found
          </h2>

          <p className="mt-2 text-sm text-muted">
            Try another search or project category.
          </p>

          <button
            type="button"
            onClick={resetFilters}
            className="resume-download-button mx-auto mt-5"
          >

            Reset Filters

          </button>

        </div>
      )}

      <ContactCTA />

    </div>
  );
}
