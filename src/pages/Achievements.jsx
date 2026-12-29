import { useState } from "react";

import {
  Award,
  Search,
} from "lucide-react";

import SectionTitle from "../components/common/SectionTitle";
import ContactCTA from "../components/about/ContactCTA";
import AchievementStats from "../components/achievements/AchievementStats";
import AchievementFilter from "../components/achievements/AchievementFilter";
import AchievementCard from "../components/achievements/AchievementCard";
import AchievementModal from "../components/achievements/AchievementModal";
import AchievementTimeline from "../components/achievements/AchievementTimeline";

import ScrollReveal from "../components/common/ScrollReveal";

import {
  achievementCategories,
  getPublishedAchievements,
  getCategoryLabel,
} from "../data/achievements";

const achievements =
  getPublishedAchievements();

export default function Achievements() {
  const [activeCategory, setActiveCategory] =
    useState("all");

  const [search, setSearch] =
    useState("");

  const [view, setView] =
    useState("grid");

  const [
    selectedAchievement,
    setSelectedAchievement,
  ] = useState(null);


  const normalizedSearch =
    search.trim().toLowerCase();

  const filteredAchievements =
    achievements.filter((achievement) => {

      const matchesCategory =
        activeCategory === "all" ||
        achievement.category === activeCategory;

      const searchableContent = [
        achievement.title,
        achievement.issuer,
        achievement.description,
        achievement.credentialId,

        getCategoryLabel(
          achievement.category
        ),

        ...(achievement.skills || []),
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
    });


  const resetFilters = () => {
    setActiveCategory("all");
    setSearch("");
  };


  return (
    <div className="achievements-page">

      <ScrollReveal>

        <SectionTitle
          eyebrow="My Learning Journey"
          title="Achievements & Certifications"
          subtitle="A collection of professional credentials, academic accomplishments, technical events and milestones that reflect my commitment to continuous learning."
        />

      </ScrollReveal>


      <ScrollReveal>

        <AchievementStats
          achievements={achievements}
        />

      </ScrollReveal>


      <ScrollReveal>

        <AchievementFilter
          categories={achievementCategories}
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
          search={search}
          onSearchChange={setSearch}
          view={view}
          onViewChange={setView}
        />

      </ScrollReveal>


      <div className="achievement-result-header">

        <p
          className="text-xs text-muted"
          aria-live="polite"
        >

          Showing {filteredAchievements.length} of{" "}
          {achievements.length} achievements

        </p>

        <span className="text-xs text-muted">

          {view === "grid"
            ? "Gallery View"
            : "Timeline View"}

        </span>

      </div>


      {achievements.length === 0 ? (

        <ScrollReveal>

          <div className="achievement-empty-state">

            <div className="achievement-empty-icon">

              <Award
                size={42}
                strokeWidth={1.4}
              />

            </div>

            <h2 className="mt-5 text-xl font-semibold text-heading">

              The Journey Continues

            </h2>

            <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-muted">

              New certifications, technical
              accomplishments and learning milestones
              will be added here as my professional
              journey progresses.

            </p>

          </div>

        </ScrollReveal>

      ) : filteredAchievements.length === 0 ? (

        <div className="achievement-empty-state">

          <div className="achievement-empty-icon">

            <Search
              size={36}
              strokeWidth={1.5}
            />

          </div>

          <h2 className="mt-5 text-xl font-semibold text-heading">

            No Achievements Found

          </h2>

          <p className="mt-3 text-sm text-muted">

            Try another search or category.

          </p>

          <button
            type="button"
            onClick={resetFilters}
            className="resume-download-button mx-auto mt-6"
          >

            Reset Filters

          </button>

        </div>

      ) : view === "grid" ? (

        <div className="achievement-grid">

          {filteredAchievements.map(
            (achievement) => (

              <ScrollReveal key={achievement.id}>

                <AchievementCard
                  achievement={achievement}
                  onView={setSelectedAchievement}
                />

              </ScrollReveal>

            )
          )}

        </div>

      ) : (

        <ScrollReveal>

          <AchievementTimeline
            achievements={filteredAchievements}
            onView={setSelectedAchievement}
          />

        </ScrollReveal>

      )}


      <AchievementModal
        achievement={selectedAchievement}
        onClose={() =>
          setSelectedAchievement(null)
        }
      />


      <ScrollReveal>

        <section className="achievement-learning-section">

          <div className="achievement-learning-icon">

            <Award
              size={32}
              strokeWidth={1.5}
            />

          </div>

          <div>

            <h2 className="font-heading text-xl font-semibold text-heading">

              Learning Never Stops

            </h2>

            <p className="mt-3 text-sm leading-relaxed text-muted">

              I believe that every project, challenge,
              certification and technical experience
              contributes to becoming a better
              developer. My goal is to continuously
              explore new technologies, strengthen my
              fundamentals and build meaningful
              software solutions.

            </p>

          </div>

        </section>

      </ScrollReveal>


      <ScrollReveal>

        <ContactCTA />

      </ScrollReveal>

    </div>
  );
}