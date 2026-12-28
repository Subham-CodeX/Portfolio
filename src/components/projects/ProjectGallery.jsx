import {
  useRef,
  useState,
} from "react";

import {
  X,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Image,
} from "lucide-react";

import SectionTitle from "../common/SectionTitle";

export default function ProjectGallery({
  screenshots = [],
}) {
  const dialogRef = useRef(null);

  const [activeIndex, setActiveIndex] =
    useState(0);

  const activeImage =
    screenshots[activeIndex];

  const openImage = (index) => {
    setActiveIndex(index);

    dialogRef.current?.showModal();
  };

  const closeImage = () => {
    dialogRef.current?.close();
  };

  const nextImage = () => {
    setActiveIndex(
      (previous) =>
        (previous + 1) % screenshots.length
    );
  };

  const previousImage = () => {
    setActiveIndex(
      (previous) =>
        (
          previous -
          1 +
          screenshots.length
        ) % screenshots.length
    );
  };

  const handleKeyDown = (event) => {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      nextImage();
    }

    if (event.key === "ArrowLeft") {
      event.preventDefault();
      previousImage();
    }
  };

  return (
    <section className="section-spacing">

      <SectionTitle
        eyebrow="Application Preview"
        title="Project Screenshots"
        subtitle="A closer look at the application interface and user experience."
        size="md"
      />

      {screenshots.length === 0 ? (
        <div className="portfolio-gallery-empty">

          <Image
            size={34}
            strokeWidth={1.5}
            className="mx-auto text-primary"
          />

          <h3 className="mt-3 font-semibold text-heading">
            Screenshots Coming Soon
          </h3>

          <p className="mt-2 text-sm text-muted">
            Application previews will be added here.
          </p>

        </div>
      ) : (
        <>

          <div className="portfolio-gallery-grid">

            {screenshots.map((screenshot, index) => (
              <button
                key={screenshot.src}
                type="button"
                onClick={() => openImage(index)}
                className="portfolio-gallery-item"
                aria-label={`Enlarge ${screenshot.alt}`}
              >

                <img
                  src={screenshot.src}
                  alt={screenshot.alt}
                  loading="lazy"
                />

                <div className="portfolio-gallery-caption">

                  <span>
                    {screenshot.alt}
                  </span>

                  <Maximize2 size={17} />

                </div>

              </button>
            ))}

          </div>


          <dialog
            ref={dialogRef}
            className="portfolio-lightbox"
            aria-label="Project screenshot preview"
            onKeyDown={handleKeyDown}
            onClick={(event) => {
              if (
                event.target === event.currentTarget
              ) {
                closeImage();
              }
            }}
          >

            <div className="portfolio-lightbox-content">

              <button
                type="button"
                onClick={closeImage}
                className="portfolio-lightbox-close"
                aria-label="Close image preview"
              >

                <X size={24} />

              </button>

              {activeImage && (
                <img
                  src={activeImage.src}
                  alt={activeImage.alt}
                  className="portfolio-lightbox-image"
                />
              )}

              <div className="portfolio-lightbox-controls">

                <button
                  type="button"
                  onClick={previousImage}
                  disabled={screenshots.length <= 1}
                  aria-label="Previous screenshot"
                >

                  <ChevronLeft size={24} />

                </button>

                <div className="text-center">

                  <p className="text-sm text-heading">
                    {activeImage?.alt}
                  </p>

                  <p className="mt-1 text-xs text-muted">

                    {activeIndex + 1} /{" "}
                    {screenshots.length}

                  </p>

                </div>

                <button
                  type="button"
                  onClick={nextImage}
                  disabled={screenshots.length <= 1}
                  aria-label="Next screenshot"
                >

                  <ChevronRight size={24} />

                </button>

              </div>

            </div>

          </dialog>

        </>
      )}

    </section>
  );
}
