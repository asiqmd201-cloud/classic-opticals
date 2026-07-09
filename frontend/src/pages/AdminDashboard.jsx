import { useEffect, useState } from "react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { useAuth } from "../context/AuthContext.jsx";
import { fetchAllProductsAdmin, fetchAllReviewsAdmin } from "../services/api.js";

const NAV_ITEMS = [
  { to: "/admin", label: "Overview", end: true },
  { to: "/admin/products", label: "Products" },
  { to: "/admin/categories", label: "Categories" },
  { to: "/admin/reviews", label: "Reviews" },
];

const linkClasses = ({ isActive }) =>
  `block px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${
    isActive ? "bg-ink text-parchment" : "text-ink/70 hover:bg-mist"
  }`;

export const DashboardOverview = () => {
  const [stats, setStats] = useState({ products: 0, outOfStock: 0, reviews: 0 });

  useEffect(() => {
    Promise.all([fetchAllProductsAdmin(), fetchAllReviewsAdmin()]).then(([p, r]) => {
      setStats({
        products: p.data.length,
        outOfStock: p.data.filter((prod) => prod.stock <= 0).length,
        reviews: r.data.length,
      });
    });
  }, []);

  const cards = [
    { label: "Total Products", value: stats.products },
    { label: "Out of Stock", value: stats.outOfStock },
    { label: "Total Reviews", value: stats.reviews },
  ];

  return (
    <div>
      <h1 className="text-2xl mb-6">Overview</h1>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {cards.map((card) => (
          <div key={card.label} className="bg-white border border-mist rounded-2xl p-6">
            <p className="text-sm text-ink/50">{card.label}</p>
            <p className="font-display text-3xl mt-2">{card.value}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

const AdminDashboard = () => {
  const { admin, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/admin/login");
  };

  return (
    <>
      <Helmet><title>Admin Dashboard | Classic Opticals</title></Helmet>

      <div className="min-h-screen bg-mist/30 flex">
        <aside className="w-64 bg-white border-r border-mist p-5 hidden md:flex flex-col">
          <div className="mb-8">
            <p className="font-display text-lg">Classic Opticals</p>
            <p className="text-xs text-ink/40">Admin Dashboard</p>
          </div>
          <nav className="space-y-1 flex-1">
            {NAV_ITEMS.map((item) => (
              <NavLink key={item.to} to={item.to} end={item.end} className={linkClasses}>
                {item.label}
              </NavLink>
            ))}
          </nav>
          <div className="border-t border-mist pt-4">
            <p className="text-sm font-medium">{admin?.name}</p>
            <p className="text-xs text-ink/40 mb-3">{admin?.email}</p>
            <button onClick={handleLogout} className="text-sm text-clay font-medium">
              Log out
            </button>
          </div>
        </aside>

        <main className="flex-1 p-6 md:p-10">
          <Outlet />
        </main>
      </div>
    </>
  );
};

export default AdminDashboard;
