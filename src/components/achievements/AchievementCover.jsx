import { useState } from "react";

import {
  Award,
  Trophy,
  GraduationCap,
  BookOpen,
  Medal,
} from "lucide-react";

const categoryIcons = {
  certification: Award,
  hackathon: Trophy,
  academic: GraduationCap,
  workshop: BookOpen,
  award: Medal,
};

export default function AchievementCover({
  achievement,
  large = false,
}) {
  const [failedImage, setFailedImage] =
    useState(null);

  const Icon =
    categoryIcons[achievement.category] ||
    Award;

  const showImage =
    achievement.image &&
    failedImage !== achievement.image;

  return (
    <div
      className={`achievement-cover ${
        large ? "achievement-cover-large" : ""
      }`}
    >

      {showImage ? (
        <img
          src={achievement.image}
          alt={`${achievement.title} certificate`}
          loading={large ? "eager" : "lazy"}
          onError={() =>
            setFailedImage(achievement.image)
          }
          className="achievement-cover-image"
        />
      ) : (
        <div className="achievement-cover-fallback">

          <div className="achievement-cover-decoration" />

          <div className="achievement-cover-icon">

            <Icon
              size={large ? 54 : 38}
              strokeWidth={1.4}
            />

          </div>

          <span className="achievement-cover-label">
            Achievement
          </span>

          <h3>{achievement.title}</h3>

          <p>{achievement.issuer}</p>

        </div>
      )}

    </div>
  );
}
