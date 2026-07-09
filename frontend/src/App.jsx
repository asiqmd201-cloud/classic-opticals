import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";
import ProtectedRoute from "./components/ProtectedRoute.jsx";

import Home from "./pages/Home.jsx";
import Shop from "./pages/Shop.jsx";
import ProductDetail from "./pages/ProductDetail.jsx";
import Cart from "./pages/Cart.jsx";
import AdminLogin from "./pages/AdminLogin.jsx";
import AdminDashboard, { DashboardOverview } from "./pages/AdminDashboard.jsx";
import ManageProducts from "./pages/admin/ManageProducts.jsx";
import ProductForm from "./pages/admin/ProductForm.jsx";
import ManageCategories from "./pages/admin/ManageCategories.jsx";
import ManageReviews from "./pages/admin/ManageReviews.jsx";
import NotFound from "./pages/NotFound.jsx";

// Wraps customer-facing pages with the shared nav/footer chrome. Admin
// routes intentionally render without it (a full dashboard shell instead).
const StorefrontLayout = ({ children }) => (
  <div className="min-h-screen flex flex-col">
    <Navbar />
    <main className="flex-1">{children}</main>
    <Footer />
  </div>
);

function App() {
  return (
    <Routes>
      {/* ---------- Storefront ---------- */}
      <Route path="/" element={<StorefrontLayout><Home /></StorefrontLayout>} />
      <Route path="/shop" element={<StorefrontLayout><Shop /></StorefrontLayout>} />
      <Route path="/product/:id" element={<StorefrontLayout><ProductDetail /></StorefrontLayout>} />
      <Route path="/cart" element={<StorefrontLayout><Cart /></StorefrontLayout>} />

      {/* ---------- Admin ---------- */}
      <Route path="/admin/login" element={<AdminLogin />} />
      <Route
        path="/admin"
        element={
          <ProtectedRoute>
            <AdminDashboard />
          </ProtectedRoute>
        }
      >
        <Route index element={<DashboardOverview />} />
        <Route path="products" element={<ManageProducts />} />
        <Route path="products/new" element={<ProductForm />} />
        <Route path="products/:id/edit" element={<ProductForm />} />
        <Route path="categories" element={<ManageCategories />} />
        <Route path="reviews" element={<ManageReviews />} />
      </Route>

      <Route path="*" element={<StorefrontLayout><NotFound /></StorefrontLayout>} />
    </Routes>
  );
}

export default App;
