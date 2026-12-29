import {
  Award,
  Trophy,
  GraduationCap,
  BookOpen,
  Medal,
} from "lucide-react";

export default function AchievementStats({
  achievements = [],
}) {
  const statistics = [
    {
      id: "certification",
      label: "Certifications",
      icon: Award,
    },
    {
      id: "hackathon",
      label: "Hackathons",
      icon: Trophy,
    },
    {
      id: "academic",
      label: "Academic",
      icon: GraduationCap,
    },
    {
      id: "workshop",
      label: "Workshops",
      icon: BookOpen,
    },
    {
      id: "award",
      label: "Awards",
      icon: Medal,
    },
  ];

  return (
    <div className="achievement-stats-grid">

      {statistics.map((stat) => {
        const Icon = stat.icon;

        const count = achievements.filter(
          (item) => item.category === stat.id
        ).length;

        return (
          <article
            key={stat.id}
            className="achievement-stat-card"
          >

            <div className="achievement-stat-icon">

              <Icon
                size={25}
                strokeWidth={1.6}
              />

            </div>

            <h3>
              {String(count).padStart(2, "0")}
            </h3>

            <p>{stat.label}</p>

          </article>
        );
      })}

    </div>
  );
}
