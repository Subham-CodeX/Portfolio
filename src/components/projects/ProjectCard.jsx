import { Link } from "react-router-dom";

import {
  motion as Motion,
  useReducedMotion,
} from "framer-motion";

import {
  ArrowUpRight,
  ExternalLink,
  Star,
} from "lucide-react";

import { FaGithub } from "react-icons/fa";
import ProjectCover from "./ProjectCover";
export default function ProjectCard({ project }) {
  const reduceMotion = useReducedMotion();

  return (
    <Motion.article
      layout={!reduceMotion}
      initial={
        reduceMotion
          ? false
          : { opacity: 0, y: 12 }
      }
      animate={{
        opacity: 1,
        y: 0,
      }}
      transition={{
        duration: reduceMotion ? 0 : 0.3,
      }}
      className="portfolio-project-card"
    >


      <div className="portfolio-project-media">

        <Link
          to={`/projects/${project.slug}`}
          aria-label={`View ${project.title}`}
        >

          <ProjectCover project={project} />

        </Link>

        {project.featured && (
          <span className="portfolio-featured-label">

            <Star
              size={12}
              fill="currentColor"
            />

            Featured

          </span>
        )}

      </div>


      <div className="portfolio-project-body">

        <div className="portfolio-project-meta">

          <span className="portfolio-project-category">
            {project.category}
          </span>

          <span className="portfolio-project-status">

            <span
              className={`portfolio-status-dot ${
                project.status === "Developed"
                  ? "portfolio-status-developed"
                  : ""
              }`}
            />

            {project.status}

          </span>

        </div>

        <Link
          to={`/projects/${project.slug}`}
          className="portfolio-project-title"
        >
          {project.title}
        </Link>

        <p className="portfolio-project-description">
          {project.description}
        </p>


        <div className="portfolio-project-tech">

          {project.technologies
            .slice(0, 4)
            .map((technology) => (
              <span
                key={technology}
                className="portfolio-tech-tag"
              >
                {technology}
              </span>
            ))}

          {project.technologies.length > 4 && (
            <span className="portfolio-tech-tag">

              +{project.technologies.length - 4}

            </span>
          )}

        </div>


        <div className="portfolio-project-footer">

          <Link
            to={`/projects/${project.slug}`}
            className="portfolio-project-link"
          >

            View Project

            <ArrowUpRight size={17} />

          </Link>

          <div className="flex items-center gap-2">

            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="portfolio-project-action"
                aria-label={`${project.title} GitHub repository`}
              >

                <FaGithub size={18} />

              </a>
            )}

            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="portfolio-project-action"
                aria-label={`${project.title} live demo`}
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
