import {
  Search,
  X,
} from "lucide-react";

export default function SkillFilter({
  categories,
  activeCategory,
  onCategoryChange,
  search,
  onSearchChange,
}) {
  return (
    <div className="skill-filter-container">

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
          placeholder="Search technologies..."
          aria-label="Search technologies"
          className="min-w-0 flex-1 bg-transparent text-sm text-heading outline-none placeholder:text-muted"
        />

        {search && (
          <button
            type="button"
            onClick={() => onSearchChange("")}
            aria-label="Clear technology search"
            className="text-muted transition-colors hover:text-primary"
          >

            <X size={18} />

          </button>
        )}

      </div>


      <div
        className="skill-filter-list"
        role="group"
        aria-label="Filter technology categories"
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
            {category.title}
          </button>
        ))}

      </div>

    </div>
  );
}
