import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import toast from "react-hot-toast";
import { useAuth } from "../context/AuthContext.jsx";

const AdminLogin = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await login(email, password);
      toast.success("Welcome back");
      navigate("/admin");
    } catch (err) {
      toast.error(err.response?.data?.message || "Login failed");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <Helmet><title>Admin Login | Classic Opticals</title></Helmet>

      <div className="min-h-[70vh] flex items-center justify-center px-5">
        <div className="w-full max-w-sm bg-white border border-mist rounded-2xl shadow-card p-8">
          <h1 className="font-display text-2xl text-center mb-1">Classic Opticals</h1>
          <p className="text-center text-sm text-ink/50 mb-8">Admin Dashboard</p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-ink/70 mb-1">
                Email
              </label>
              <input
                id="email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autoComplete="username"
                className="w-full rounded-lg border border-mist px-3 py-2.5 text-sm focus:outline-none focus:border-brass"
              />
            </div>
            <div>
              <label htmlFor="password" className="block text-sm font-medium text-ink/70 mb-1">
                Password
              </label>
              <input
                id="password"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="current-password"
                className="w-full rounded-lg border border-mist px-3 py-2.5 text-sm focus:outline-none focus:border-brass"
              />
            </div>
            <button type="submit" disabled={submitting} className="btn-primary w-full">
              {submitting ? "Signing in..." : "Sign In"}
            </button>
          </form>
        </div>
      </div>
    </>
  );
};

export default AdminLogin;
