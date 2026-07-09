import { Link } from "react-router-dom";

const Footer = () => (
  <footer className="bg-ink text-parchment/80 mt-24">
    <div className="container-page py-14 grid grid-cols-1 md:grid-cols-4 gap-10">
      <div>
        <h3 className="font-display text-xl text-parchment mb-3">Classic Opticals</h3>
        <p className="text-sm leading-relaxed">
          Eyewear crafted to see you clearly - considered frames, honest pricing, and a fit for
          every face.
        </p>
      </div>

      <div>
        <h4 className="text-sm font-semibold text-parchment uppercase tracking-wide mb-3">Shop</h4>
        <ul className="space-y-2 text-sm">
          <li><Link to="/shop" className="hover:text-brass">All Frames</Link></li>
          <li><Link to="/shop?sort=price_asc" className="hover:text-brass">Best Prices</Link></li>
          <li><Link to="/shop?sort=rating" className="hover:text-brass">Top Rated</Link></li>
        </ul>
      </div>

      <div>
        <h4 className="text-sm font-semibold text-parchment uppercase tracking-wide mb-3">Store</h4>
        <ul className="space-y-2 text-sm">
          <li>Mon - Sat, 10am - 8pm</li>
          <li>hello@classicopticals.com</li>
          <li>+91 98765 43210</li>
        </ul>
      </div>

      <div>
        <h4 className="text-sm font-semibold text-parchment uppercase tracking-wide mb-3">Admin</h4>
        <ul className="space-y-2 text-sm">
          <li><Link to="/admin/login" className="hover:text-brass">Admin Login</Link></li>
        </ul>
      </div>
    </div>

    <div className="border-t border-parchment/10 py-5 text-center text-xs text-parchment/50">
      © {new Date().getFullYear()} Classic Opticals. All rights reserved.
    </div>
  </footer>
);

export default Footer;
