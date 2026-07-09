import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";

// The logo mark: two overlapping circles evoke a pair of lenses - the
// signature visual motif used throughout the site (nav, favicon, dividers).
const LensMark = () => (
  <svg width="34" height="20" viewBox="0 0 34 20" aria-hidden="true">
    <circle cx="10" cy="10" r="9" fill="none" stroke="currentColor" strokeWidth="2" />
    <circle cx="24" cy="10" r="9" fill="none" stroke="currentColor" strokeWidth="2" />
    <line x1="18.5" y1="10" x2="15.5" y2="10" stroke="currentColor" strokeWidth="2" />
  </svg>
);

const NAV_LINKS = [
  { label: "Shop All", to: "/shop" },
  { label: "Eyeglasses", to: "/shop?category=eyeglasses" },
  { label: "Sunglasses", to: "/shop?category=sunglasses" },
];

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [query, setQuery] = useState("");
  const { totalItems } = useCart();
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    navigate(`/shop?search=${encodeURIComponent(query)}`);
    setMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 bg-parchment/95 backdrop-blur border-b border-mist">
      <div className="container-page flex items-center justify-between h-20">
        <Link to="/" className="flex items-center gap-2 text-ink">
          <LensMark />
          <span className="font-display text-xl tracking-wide">Classic Opticals</span>
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.label}
              to={link.to}
              className="text-sm font-medium text-ink/80 hover:text-brass transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <form onSubmit={handleSearch} className="hidden lg:flex items-center">
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search frames..."
              aria-label="Search products"
              className="w-48 rounded-full border border-mist bg-white/70 px-4 py-2 text-sm focus:outline-none focus:border-brass"
            />
          </form>

          <Link to="/cart" className="relative p-2 text-ink hover:text-brass transition-colors" aria-label="View cart">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <circle cx="9" cy="21" r="1.3" fill="currentColor" stroke="none" />
              <circle cx="19" cy="21" r="1.3" fill="currentColor" stroke="none" />
              <path d="M2 3h2l2.4 12.4a2 2 0 0 0 2 1.6h8.6a2 2 0 0 0 2-1.6L21 7H6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            {totalItems > 0 && (
              <span className="absolute -top-1 -right-1 bg-clay text-white text-[10px] rounded-full h-4 w-4 flex items-center justify-center">
                {totalItems}
              </span>
            )}
          </Link>

          <button
            className="md:hidden p-2"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path d="M3 6h18M3 12h18M3 18h18" strokeLinecap="round" />
            </svg>
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="md:hidden border-t border-mist bg-parchment px-5 py-4 space-y-4">
          <form onSubmit={handleSearch}>
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search frames..."
              aria-label="Search products"
              className="w-full rounded-full border border-mist bg-white px-4 py-2 text-sm"
            />
          </form>
          {NAV_LINKS.map((link) => (
            <Link
              key={link.label}
              to={link.to}
              onClick={() => setMenuOpen(false)}
              className="block text-sm font-medium text-ink/80"
            >
              {link.label}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
};

export default Navbar;
