import { useEffect } from "react";

import {
  Link,
  useParams,
} from "react-router-dom";

import {
  ArrowLeft,
  ArrowUpRight,
  ExternalLink,
  Download,
  CheckCircle,
  Target,
  Lightbulb,
  Monitor,
  FolderOpen,
  BookOpen,
} from "lucide-react";

import { FaGithub } from "react-icons/fa";
import SectionTitle from "../components/common/SectionTitle";
import ProjectCover from "../components/projects/ProjectCover";
import ProjectGallery from "../components/projects/ProjectGallery";
import ProjectArchitecture from "../components/projects/ProjectArchitecture";
import RelatedProjects from "../components/projects/RelatedProjects";
import ContactCTA from "../components/about/ContactCTA";

import {
  getProjectBySlug,
} from "../data/projects";

import {
  projectDetails,
} from "../data/projectDetails";


export default function ProjectDetails() {
  const { slug } = useParams();

  const project = getProjectBySlug(slug);

  const details = projectDetails[slug];


  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "instant",
    });

    const previousTitle = document.title;

    document.title = project
      ? `${project.title} | Subham Portfolio`
      : "Project Not Found | Subham Portfolio";

    return () => {
      document.title = previousTitle;
    };
  }, [slug, project]);


  if (!project || !details) {
    return (
      <div className="skill-empty-state">

        <FolderOpen
          size={44}
          strokeWidth={1.5}
          className="mx-auto text-primary"
        />

        <h1 className="mt-5 text-2xl font-bold text-heading">
          Project Not Found
        </h1>

        <p className="mt-3 text-sm text-muted">
          The requested project could not be found.
        </p>

        <Link
          to="/projects"
          className="resume-download-button mx-auto mt-6"
        >

          <ArrowLeft size={17} />

          Back to Projects

        </Link>

      </div>
    );
  }

  return (
    <div className="project-details-page">

      <Link
        to="/projects"
        className="portfolio-back-link"
      >

        <ArrowLeft size={18} />

        Back to Projects

      </Link>


      <div className="portfolio-details-hero">

        <ProjectCover
          key={project.slug}
          project={project}
          large
        />

        <div className="portfolio-details-heading">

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

          <h1 className="mt-4 font-heading text-4xl font-bold text-heading sm:text-5xl">

            {project.title}

            <span className="text-primary">.</span>

          </h1>

          <p className="mt-3 text-lg font-medium text-primary">
            {project.tagline}
          </p>

          <p className="mt-4 max-w-3xl text-sm leading-relaxed text-muted sm:text-base">
            {project.description}
          </p>


          <div className="mt-6 flex flex-wrap gap-3">

            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="resume-download-button"
              >

                <ExternalLink size={17} />

                Live Demo

              </a>
            )}

            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="portfolio-outline-button"
              >

                <FaGithub size={19} />

                Source Code

                <ArrowUpRight size={15} />

              </a>
            )}

            {project.downloadUrl && (
              <a
                href={project.downloadUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="portfolio-outline-button"
              >

                <Download size={18} />

                Download App

              </a>
            )}

          </div>

        </div>

      </div>


      <div className="portfolio-details-meta-grid">

        <article className="portfolio-details-meta-card">

          <Monitor
            size={22}
            className="text-primary"
          />

          <p className="mt-3 text-xs text-muted">
            Platform
          </p>

          <h3 className="mt-1 text-sm font-semibold text-heading">
            {project.platform}
          </h3>

        </article>

        <article className="portfolio-details-meta-card">

          <FolderOpen
            size={22}
            className="text-primary"
          />

          <p className="mt-3 text-xs text-muted">
            Project Type
          </p>

          <h3 className="mt-1 text-sm font-semibold text-heading">
            Personal Project
          </h3>

        </article>

        <article className="portfolio-details-meta-card">

          <CheckCircle
            size={22}
            className="text-primary"
          />

          <p className="mt-3 text-xs text-muted">
            Development Status
          </p>

          <h3 className="mt-1 text-sm font-semibold text-heading">
            {project.status}
          </h3>

        </article>

      </div>


      <section className="section-spacing">

        <SectionTitle
          eyebrow="Introduction"
          title="Project Overview"
          size="md"
        />

        <p className="text-sm leading-loose text-muted sm:text-base">
          {details.overview}
        </p>

      </section>


      <section className="section-spacing">

        <SectionTitle
          eyebrow="Purpose & Approach"
          title="Problem & Solution"
          size="md"
        />

        <div className="portfolio-case-grid">

          <article className="portfolio-case-card">

            <div className="icon-box">

              <Target size={24} />

            </div>

            <h3 className="mt-4 text-lg font-semibold text-heading">
              The Problem
            </h3>

            <p className="mt-3 text-sm leading-relaxed text-muted">
              {details.problem}
            </p>

          </article>

          <article className="portfolio-case-card">

            <div className="icon-box">

              <Lightbulb size={24} />

            </div>

            <h3 className="mt-4 text-lg font-semibold text-heading">
              The Solution
            </h3>

            <p className="mt-3 text-sm leading-relaxed text-muted">
              {details.solution}
            </p>

          </article>

        </div>

      </section>


      <section className="section-spacing">

        <SectionTitle
          eyebrow="Application Capabilities"
          title="Key Features"
          size="md"
        />

        <div className="portfolio-case-grid">

          {details.features.map((feature) => (
            <article
              key={feature.title}
              className="portfolio-feature-card"
            >

              <CheckCircle
                size={21}
                strokeWidth={1.7}
                className="mt-1 shrink-0 text-primary"
              />

              <div className="min-w-0">

                <h3 className="text-base font-semibold text-heading">
                  {feature.title}
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {feature.description}
                </p>

              </div>

            </article>
          ))}

        </div>

      </section>


      <section className="section-spacing">

        <SectionTitle
          eyebrow="Development Toolkit"
          title="Technology Stack"
          size="md"
        />

        <div className="portfolio-details-tech">

          {project.technologies.map(
            (technology) => (
              <span
                key={technology}
                className="portfolio-tech-tag"
              >

                {technology}

              </span>
            )
          )}

        </div>

      </section>


      <ProjectArchitecture
        architecture={details.architecture}
      />


      <ProjectGallery
        key={project.slug}
        screenshots={details.screenshots}
      />


      <section className="section-spacing">

        <SectionTitle
          eyebrow="Development Journey"
          title="Challenges & Learnings"
          size="md"
        />

        <div className="portfolio-case-grid">

          <article className="portfolio-case-card">

            <div className="mb-5 flex items-center gap-3">

              <div className="icon-box">

                <Target size={22} />

              </div>

              <h3 className="text-lg font-semibold text-heading">
                Technical Challenges
              </h3>

            </div>

            <ul className="resume-highlights">

              {details.challenges.map(
                (challenge) => (
                  <li key={challenge}>
                    {challenge}
                  </li>
                )
              )}

            </ul>

          </article>

          <article className="portfolio-case-card">

            <div className="mb-5 flex items-center gap-3">

              <div className="icon-box">

                <BookOpen size={22} />

              </div>

              <h3 className="text-lg font-semibold text-heading">
                Learning Outcomes
              </h3>

            </div>

            <ul className="resume-highlights">

              {details.learnings.map(
                (learning) => (
                  <li key={learning}>
                    {learning}
                  </li>
                )
              )}

            </ul>

          </article>

        </div>

      </section>


      <RelatedProjects
        currentProject={project}
      />


      <ContactCTA />

    </div>
  );
}
