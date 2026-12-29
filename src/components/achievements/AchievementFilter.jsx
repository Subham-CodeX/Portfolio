import {
  Search,
  X,
  LayoutGrid,
  List,
} from "lucide-react";

export default function AchievementFilter({
  categories,
  activeCategory,
  onCategoryChange,
  search,
  onSearchChange,
  view,
  onViewChange,
}) {
  return (
    <div className="achievement-filter">

      <div className="achievement-filter-top">

        <div className="skill-search">

          <Search
            size={19}
            className="shrink-0 text-muted"
          />

          <input
            type="search"
            value={search}
            onChange={(event) =>
              onSearchChange(event.target.value)
            }
            placeholder="Search achievements..."
            aria-label="Search achievements"
            className="min-w-0 flex-1 bg-transparent text-sm text-heading outline-none placeholder:text-muted"
          />

          {search && (
            <button
              type="button"
              onClick={() => onSearchChange("")}
              aria-label="Clear search"
              className="text-muted hover:text-primary"
            >

              <X size={18} />

            </button>
          )}

        </div>


        <div
          className="achievement-view-switcher"
          role="group"
          aria-label="Achievement display mode"
        >

          <button
            type="button"
            onClick={() => onViewChange("grid")}
            aria-label="Grid view"
            aria-pressed={view === "grid"}
            className={
              view === "grid" ? "active" : ""
            }
          >

            <LayoutGrid size={19} />

          </button>

          <button
            type="button"
            onClick={() => onViewChange("timeline")}
            aria-label="Timeline view"
            aria-pressed={view === "timeline"}
            className={
              view === "timeline" ? "active" : ""
            }
          >

            <List size={21} />

          </button>

        </div>

      </div>


      <div
        className="skill-filter-list"
        role="group"
        aria-label="Achievement categories"
      >

        {categories.map((category) => (
          <button
            key={category.id}
            type="button"
            onClick={() =>
              onCategoryChange(category.id)
            }
            aria-pressed={
              activeCategory === category.id
            }
            className={`skill-filter-button ${
              activeCategory === category.id
                ? "skill-filter-active"
                : ""
            }`}
          >

            {category.label}

          </button>
        ))}

      </div>

    </div>
  );
}
