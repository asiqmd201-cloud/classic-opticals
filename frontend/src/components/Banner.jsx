import { Link } from "react-router-dom";

// Signature element: an oversized lens-ring composition behind the hero
// copy, echoing the nav logomark at large scale. No stock photography
// dependency, so it renders correctly with zero admin-uploaded images.
const Banner = () => (
  <section className="relative overflow-hidden bg-ink text-parchment">
    <svg
      className="absolute -right-24 -top-24 opacity-20 md:opacity-30"
      width="620"
      height="620"
      viewBox="0 0 620 620"
      aria-hidden="true"
    >
      <circle cx="230" cy="310" r="180" fill="none" stroke="#B4884B" strokeWidth="2" />
      <circle cx="430" cy="310" r="180" fill="none" stroke="#B4884B" strokeWidth="2" />
      <line x1="380" y1="310" x2="280" y2="310" stroke="#B4884B" strokeWidth="2" />
    </svg>

    <div className="container-page relative py-24 md:py-32">
      <p className="section-eyebrow mb-5 animate-fadeUp">Est. in the details</p>
      <h1
        className="font-display text-4xl sm:text-5xl md:text-6xl leading-[1.05] max-w-2xl text-parchment animate-fadeUp"
        style={{ animationDelay: "80ms" }}
      >
        Eyewear crafted<br /> to see you clearly.
      </h1>
      <p
        className="mt-6 max-w-md text-parchment/70 text-base md:text-lg animate-fadeUp"
        style={{ animationDelay: "160ms" }}
      >
        Considered frames for every face - fitted with care, priced honestly, and backed by
        reviews from people who actually wear them.
      </p>
      <div className="mt-9 flex flex-wrap gap-4 animate-fadeUp" style={{ animationDelay: "240ms" }}>
        <Link to="/shop" className="btn-primary bg-brass text-ink hover:bg-parchment">
          Shop the Collection
        </Link>
        <Link to="/shop?category=sunglasses" className="btn-outline border-parchment/30 text-parchment hover:border-brass hover:text-brass">
          Explore Sunglasses
        </Link>
      </div>
    </div>
  </section>
);

export default Banner;
