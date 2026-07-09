const CategoryFilter = ({ categories, activeCategory, onSelect }) => (
  <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by category">
    <button
      onClick={() => onSelect("")}
      className={`px-4 py-2 rounded-full text-sm font-medium border transition-colors ${
        !activeCategory
          ? "bg-ink text-parchment border-ink"
          : "border-mist text-ink/70 hover:border-brass"
      }`}
    >
      All
    </button>
    {categories.map((cat) => (
      <button
        key={cat._id}
        onClick={() => onSelect(cat._id)}
        className={`px-4 py-2 rounded-full text-sm font-medium border transition-colors ${
          activeCategory === cat._id
            ? "bg-ink text-parchment border-ink"
            : "border-mist text-ink/70 hover:border-brass"
        }`}
      >
        {cat.name}
      </button>
    ))}
  </div>
);

export default CategoryFilter;
