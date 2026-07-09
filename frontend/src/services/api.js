import axios from "axios";

// Single Axios instance for the whole app. Base URL is empty because the
// Vite dev server proxies /api to the backend (see vite.config.js); in
// production, set VITE_API_URL to the deployed backend origin.
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "",
});

// Attach the admin JWT (if present) to every outgoing request.
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("co_admin_token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Centralize 401 handling: bounce back to admin login if the token expired.
api.interceptors.response.use(
  (res) => res,
  (error) => {
    if (error.response?.status === 401 && window.location.pathname.startsWith("/admin")) {
      localStorage.removeItem("co_admin_token");
      localStorage.removeItem("co_admin_info");
      if (window.location.pathname !== "/admin/login") {
        window.location.href = "/admin/login";
      }
    }
    return Promise.reject(error);
  }
);

// ---------- Products ----------
export const fetchProducts = (params) => api.get("/api/products", { params });
export const fetchFeaturedProducts = () => api.get("/api/products/featured");
export const fetchProductById = (id) => api.get(`/api/products/${id}`);
export const fetchAllProductsAdmin = () => api.get("/api/products/admin/all");
export const createProduct = (formData) =>
  api.post("/api/products", formData, { headers: { "Content-Type": "multipart/form-data" } });
export const updateProduct = (id, formData) =>
  api.put(`/api/products/${id}`, formData, { headers: { "Content-Type": "multipart/form-data" } });
export const deleteProduct = (id, hard = false) =>
  api.delete(`/api/products/${id}${hard ? "?hard=true" : ""}`);

// ---------- Categories ----------
export const fetchCategories = () => api.get("/api/categories");
export const createCategory = (data) => api.post("/api/categories", data);
export const updateCategory = (id, data) => api.put(`/api/categories/${id}`, data);
export const deleteCategory = (id) => api.delete(`/api/categories/${id}`);

// ---------- Reviews ----------
export const fetchProductReviews = (productId) => api.get(`/api/products/${productId}/reviews`);
export const submitReview = (productId, data) => api.post(`/api/products/${productId}/reviews`, data);
export const fetchAllReviewsAdmin = () => api.get("/api/reviews/admin/all");
export const deleteReview = (id) => api.delete(`/api/reviews/${id}`);

// ---------- Auth ----------
export const loginAdmin = (data) => api.post("/api/auth/login", data);
export const fetchAdminProfile = () => api.get("/api/auth/me");

export default api;
