import {
  useEffect,
  useRef,
} from "react";

import {
  X,
  Download,
  ExternalLink,
  CalendarDays,
  Building2,
  Fingerprint,
  Award,
} from "lucide-react";

import AchievementCover from "./AchievementCover";

import {
  getCategoryLabel,
  formatAchievementDate,
} from "../../data/achievements";

export default function AchievementModal({
  achievement,
  onClose,
}) {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;

    if (!dialog) {
      return;
    }

    if (achievement && !dialog.open) {
      dialog.showModal();
    }

    if (!achievement && dialog.open) {
      dialog.close();
    }
  }, [achievement]);

  const handleClose = () => {
    dialogRef.current?.close();
    onClose();
  };

  return (
    <dialog
      ref={dialogRef}
      className="achievement-modal"
      aria-labelledby="achievement-modal-title"
      onCancel={(event) => {
        event.preventDefault();
        handleClose();
      }}
      onClick={(event) => {
        if (
          event.target === event.currentTarget
        ) {
          handleClose();
        }
      }}
    >

      {achievement && (
        <div className="achievement-modal-content">

          {/* Header */}

          <div className="achievement-modal-header">

            <div className="flex items-center gap-3">

              <div className="achievement-stat-icon">

                <Award size={23} />

              </div>

              <div>

                <p className="achievement-category">
                  Credential Details
                </p>

                <h2
                  id="achievement-modal-title"
                  className="text-lg font-semibold text-heading"
                >

                  Achievement

                </h2>

              </div>

            </div>

            <button
              type="button"
              onClick={handleClose}
              aria-label="Close achievement details"
              className="achievement-modal-close"
            >

              <X size={23} />

            </button>

          </div>


          <AchievementCover
            key={achievement.id}
            achievement={achievement}
            large
          />


          <div className="achievement-modal-body">

            <span className="achievement-category">

              {getCategoryLabel(
                achievement.category
              )}

            </span>

            <h2 className="mt-3 font-heading text-2xl font-bold text-heading sm:text-3xl">

              {achievement.title}

            </h2>

            <p className="mt-4 text-sm leading-relaxed text-muted">

              {achievement.description}

            </p>


            <div className="achievement-modal-meta">

              <div>

                <Building2 size={21} />

                <div>

                  <span>Issued By</span>

                  <h4>{achievement.issuer}</h4>

                </div>

              </div>

              <div>

                <CalendarDays size={21} />

                <div>

                  <span>Issued Date</span>

                  <h4>

                    {formatAchievementDate(
                      achievement.date
                    )}

                  </h4>

                </div>

              </div>

              {achievement.credentialId && (
                <div>

                  <Fingerprint size={21} />

                  <div>

                    <span>Credential ID</span>

                    <h4>
                      {achievement.credentialId}
                    </h4>

                  </div>

                </div>
              )}

            </div>


            {achievement.skills?.length > 0 && (
              <section className="mt-6">

                <h3 className="mb-3 font-semibold text-heading">

                  Associated Skills

                </h3>

                <div className="achievement-skills">

                  {achievement.skills.map(
                    (skill) => (
                      <span
                        key={skill}
                        className="portfolio-tech-tag"
                      >

                        {skill}

                      </span>
                    )
                  )}

                </div>

              </section>
            )}


            <div className="achievement-modal-actions">

              {achievement.verificationUrl && (
                <a
                  href={achievement.verificationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="resume-download-button"
                >

                  <ExternalLink size={18} />

                  Verify Credential

                </a>
              )}

              {achievement.certificateUrl && (
                <a
                  href={achievement.certificateUrl}
                  download
                  className="portfolio-outline-button"
                >

                  <Download size={18} />

                  Download Certificate

                </a>
              )}

              {!achievement.verificationUrl &&
                !achievement.certificateUrl && (
                  <p className="text-xs text-muted">

                    No public credential links
                    have been provided.

                  </p>
                )}

            </div>

          </div>

        </div>
      )}

    </dialog>
  );
}
