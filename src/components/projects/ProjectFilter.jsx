import {
  Search,
  X,
} from "lucide-react";

export default function ProjectFilter({
  categories,
  activeCategory,
  onCategoryChange,
  search,
  onSearchChange,
}) {
  return (
    <div className="portfolio-project-filter">

      {/* Search */}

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
          placeholder="Search projects or technologies..."
          aria-label="Search projects"
          className="min-w-0 flex-1 bg-transparent text-sm text-heading outline-none placeholder:text-muted"
        />

        {search && (
          <button
            type="button"
            onClick={() => onSearchChange("")}
            aria-label="Clear project search"
            className="text-muted hover:text-primary"
          >

            <X size={18} />

          </button>
        )}

      </div>


      <div
        className="skill-filter-list"
        role="group"
        aria-label="Project categories"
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
