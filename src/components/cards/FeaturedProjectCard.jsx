import { useState } from "react";

import {
  ArrowUpRight,
  ExternalLink,
} from "lucide-react";

import { FaGithub } from "react-icons/fa";

import {
  motion as Motion,
  useReducedMotion,
} from "framer-motion";

import { Link } from "react-router-dom";

export default function FeaturedProjectCard({ project }) {
  const [imageError, setImageError] = useState(false);

  const reduceMotion = useReducedMotion();

  return (
    <Motion.article
      whileHover={
        reduceMotion ? undefined : { y: -5 }
      }
      className="featured-project-card group"
    >

      <div
        className="featured-project-image"
        style={{
          "--project-accent": project.accent,
        }}
      >

        {project.image && !imageError ? (
          <img
            src={project.image}
            alt={`${project.title} application preview`}
            loading="lazy"
            decoding="async"
            onError={() => setImageError(true)}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transform-none"
          />
        ) : (
          <div className="project-image-fallback">

            <span className="project-initials">
              {project.initials}
            </span>

            <span className="mt-2 text-xs uppercase tracking-[0.2em] text-muted">
              {project.title}
            </span>

          </div>
        )}

      </div>

      <div className="flex flex-1 flex-col p-5">

        <p className="mb-2 text-[10px] font-semibold uppercase tracking-wider text-primary">
          {project.category}
        </p>

        <h3 className="font-heading text-xl font-bold text-heading">
          {project.title}
        </h3>

        <p className="mt-3 text-sm leading-relaxed text-muted">
          {project.description}
        </p>

        <div className="mb-5 mt-4 flex flex-wrap gap-2">

          {project.technologies.slice(0, 4).map((technology) => (
            <span
              key={technology}
              className="project-tech-tag"
            >
              {technology}
            </span>
          ))}

        </div>

        <div className="mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">

          <Link
            to="/projects"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-primary transition-colors hover:text-heading"
          >

            Explore Project

            <ArrowUpRight size={15} />

          </Link>

          <div className="flex items-center gap-3">

            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.title} GitHub repository`}
                className="text-muted transition-colors hover:text-primary"
              >
                <FaGithub size={17} />
              </a>
            )}

            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.title} live website`}
                className="text-muted transition-colors hover:text-primary"
              >
                <ExternalLink size={17} />
              </a>
            )}

          </div>

        </div>

      </div>

    </Motion.article>
  );
}
