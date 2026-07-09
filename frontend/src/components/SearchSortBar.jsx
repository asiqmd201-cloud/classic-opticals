const SearchSortBar = ({ search, onSearchChange, sort, onSortChange, resultCount }) => (
  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-6">
    <div className="flex-1 max-w-sm">
      <input
        type="search"
        value={search}
        onChange={(e) => onSearchChange(e.target.value)}
        placeholder="Search by name or description..."
        aria-label="Search products"
        className="w-full rounded-full border border-mist px-4 py-2.5 text-sm focus:outline-none focus:border-brass"
      />
    </div>

    <div className="flex items-center gap-3">
      {typeof resultCount === "number" && (
        <span className="text-sm text-ink/50">{resultCount} results</span>
      )}
      <select
        value={sort}
        onChange={(e) => onSortChange(e.target.value)}
        aria-label="Sort products"
        className="rounded-full border border-mist px-4 py-2.5 text-sm bg-white focus:outline-none focus:border-brass"
      >
        <option value="newest">Newest</option>
        <option value="price_asc">Price: Low to High</option>
        <option value="price_desc">Price: High to Low</option>
        <option value="rating">Top Rated</option>
      </select>
    </div>
  </div>
);

export default SearchSortBar;
