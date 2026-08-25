import { useState } from "react";
import { useNavigate } from "react-router-dom";
import AdminLayout from "../../components/AdminLayout";
import { adminApi } from "../../lib/adminApi";

export default function AdminLogin() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    try {
      const data = await adminApi.post("/admin/login", { email, password });
      adminApi.setToken(data.token);
      navigate("/admin");
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <AdminLayout>
      <div className="min-h-screen flex items-center justify-center bg-cream">
        <form onSubmit={handleSubmit} className="w-full max-w-sm bg-white p-8 rounded-card border border-forest/10">
          <h1 className="font-display text-2xl text-forest mb-6">Admin sign in</h1>
          <input
            type="email" placeholder="Email" value={email} required
            onChange={(e) => setEmail(e.target.value)}
            className="w-full border border-forest/20 rounded-card px-3 py-2 mb-3"
          />
          <input
            type="password" placeholder="Password" value={password} required
            onChange={(e) => setPassword(e.target.value)}
            className="w-full border border-forest/20 rounded-card px-3 py-2 mb-4"
          />
          {error && <p className="text-tomato text-sm mb-3">{error}</p>}
          <button
            type="submit" disabled={submitting}
            className="w-full bg-forest text-cream py-2.5 rounded-card disabled:opacity-50"
          >
            {submitting ? "Signing in..." : "Sign in"}
          </button>
          <p className="text-xs text-charcoal/40 mt-4">
            Seeded credentials: see backend .env (ADMIN_EMAIL / ADMIN_PASSWORD)
          </p>
        </form>
      </div>
    </AdminLayout>
  );
}
