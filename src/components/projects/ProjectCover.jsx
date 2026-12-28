import { useState } from "react";

import {
  Smartphone,
  ShoppingBag,
  Boxes,
  BrainCircuit,
  ShieldCheck,
  Music,
  Code,
} from "lucide-react";

const projectIcons = {
  taskflow: Smartphone,
  rebuzzar: ShoppingBag,
  xerxes: Boxes,
  karmatrack: BrainCircuit,
  phishingtrack: ShieldCheck,
  oporajita: Music,
};

export default function ProjectCover({
  project,
  large = false,
}) {
  const [failedImage, setFailedImage] =
    useState(null);

  const Icon =
    projectIcons[project.slug] || Code;

  const showImage =
    project.image &&
    failedImage !== project.image;

  return (
    <div
      className={`portfolio-project-cover ${
        large ? "portfolio-project-cover-large" : ""
      }`}
      style={{
        "--project-accent":
          project.accent || "#F5C542",
      }}
    >

      <div className="portfolio-cover-grid" />

      {showImage ? (
        <img
          src={project.image}
          alt={`${project.title} application preview`}
          loading={large ? "eager" : "lazy"}
          onError={() =>
            setFailedImage(project.image)
          }
          className="portfolio-cover-image"
        />
      ) : (
        <div className="portfolio-cover-fallback">

          <div className="portfolio-cover-icon">

            <Icon
              size={large ? 52 : 36}
              strokeWidth={1.5}
            />

          </div>

          <h3>{project.title}</h3>

          <p>{project.category}</p>

        </div>
      )}

    </div>
  );
}
