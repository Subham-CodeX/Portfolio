import { useState } from "react";

import {
  Code2,
  Layers,
  Wrench,
  Search,
  ArrowUpRight,
} from "lucide-react";

import SectionTitle from "../components/common/SectionTitle";
import Button from "../components/common/Button";
import SkillFilter from "../components/skills/SkillFilter";
import SkillCategoryCard from "../components/skills/SkillCategoryCard";
import SkillLearning from "../components/skills/SkillLearning";

import ScrollReveal from "../components/common/ScrollReveal";

import {
  technologyGroups,
  skillLevels,
} from "../data/technologies";

const categories = [
  {
    id: "all",
    title: "All",
  },

  ...technologyGroups.map((group) => ({
    id: group.id,
    title: group.title,
  })),
];


const totalTechnologies = new Set(
  technologyGroups.flatMap((group) =>
    group.technologies.map(
      (technology) => technology.name
    )
  )
).size;

const skillOverview = [
  {
    id: "technologies",
    icon: Code2,
    value: totalTechnologies,
    label: "Technologies",
  },

  {
    id: "categories",
    icon: Layers,
    value: technologyGroups.length,
    label: "Skill Categories",
  },

  {
    id: "tools",
    icon: Wrench,

    value:
      technologyGroups.find(
        (group) => group.id === "tools"
      )?.technologies.length ?? 0,

    label: "Development Tools",
  },
];

export default function Skills() {
  const [activeCategory, setActiveCategory] =
    useState("all");

  const [search, setSearch] =
    useState("");

  const normalizedSearch =
    search.trim().toLowerCase();


  const filteredGroups = technologyGroups
    .filter(
      (group) =>
        activeCategory === "all" ||
        group.id === activeCategory
    )
    .map((group) => ({
      ...group,

      technologies: group.technologies.filter(
        (technology) =>
          technology.name
            .toLowerCase()
            .includes(normalizedSearch) ||
          group.title
            .toLowerCase()
            .includes(normalizedSearch)
      ),
    }))
    .filter(
      (group) => group.technologies.length > 0
    );


  const visibleTechnologyCount = new Set(
    filteredGroups.flatMap((group) =>
      group.technologies.map(
        (technology) => technology.name
      )
    )
  ).size;


  const resetFilters = () => {
    setSearch("");
    setActiveCategory("all");
  };


  return (
    <div className="skills-page">

      <ScrollReveal>

        <SectionTitle
          eyebrow="My Technical Toolkit"
          title="Technical Skills"
          subtitle="Technologies I work with, tools I build with and areas I continue to explore."
        />

      </ScrollReveal>


      <ScrollReveal>

        <div className="skill-overview-grid">

          {skillOverview.map((item) => {
            const Icon = item.icon;

            return (
              <article
                key={item.id}
                className="skill-overview-card"
              >

                <Icon
                  size={25}
                  strokeWidth={1.6}
                  className="text-primary"
                />

                <span className="mt-3 font-heading text-3xl font-bold text-heading">
                  {item.value}
                </span>

                <span className="mt-1 text-xs text-muted sm:text-sm">
                  {item.label}
                </span>

              </article>
            );
          })}

        </div>

      </ScrollReveal>


      <ScrollReveal>

        <div className="skill-legend">

          {Object.entries(skillLevels).map(
            ([key, level]) => (
              <div
                key={key}
                title={level.description}
                className={`skill-level skill-level-${key}`}
              >

                <span className="skill-level-dot" />

                {level.label}

              </div>
            )
          )}

        </div>

      </ScrollReveal>



      <ScrollReveal>

        <SkillFilter
          categories={categories}
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
          search={search}
          onSearchChange={setSearch}
        />

      </ScrollReveal>



      <p
        className="mb-4 mt-5 text-xs text-muted"
        aria-live="polite"
      >
        Showing {visibleTechnologyCount} of{" "}
        {totalTechnologies} technologies
      </p>



      {filteredGroups.length > 0 ? (

        <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">

          {filteredGroups.map((group) => (

            <ScrollReveal key={group.id}>

              <SkillCategoryCard
                group={group}
              />

            </ScrollReveal>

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
            No technologies found
          </h2>

          <p className="mt-2 text-sm text-muted">
            Try a different search or select another category.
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



      <ScrollReveal>

        <SkillLearning />

      </ScrollReveal>



      <ScrollReveal>

        <section className="contact-cta section-spacing">

          <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-primary">
            From Knowledge To Creation
          </p>

          <h2 className="font-heading text-2xl font-bold text-heading sm:text-3xl">

            Skills in{" "}

            <span className="gold-gradient-text">
              Action.
            </span>

          </h2>

          <p className="mx-auto mt-4 max-w-lg text-sm leading-relaxed text-muted">
            Explore how I apply these technologies to
            build practical applications and solve
            real-world problems.
          </p>

          <div className="mt-6 flex justify-center">

            <Button
              to="/projects"
              icon={ArrowUpRight}
              iconPosition="right"
            >
              Explore My Projects
            </Button>

          </div>

        </section>

      </ScrollReveal>

    </div>
  );
}