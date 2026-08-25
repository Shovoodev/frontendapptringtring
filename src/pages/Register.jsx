import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { useAuth } from "../context/AuthContext";

export default function Register() {
  const navigate = useNavigate();
  const { register } = useAuth();
  const [form, setForm] = useState({ name: "", email: "", password: "", phone: "" });
  const [error, setError] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  function update(field, value) {
    setForm((f) => ({ ...f, [field]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    try {
      await register(form.name, form.email, form.password, form.phone);
      navigate("/");
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 max-w-sm mx-auto px-4 py-16 w-full">
        <h1 className="font-display text-3xl text-forest mb-8">Create account</h1>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input placeholder="Full name" value={form.name} required
            onChange={(e) => update("name", e.target.value)}
            className="w-full border border-forest/20 rounded-card px-3 py-2" />
          <input type="email" placeholder="Email" value={form.email} required
            onChange={(e) => update("email", e.target.value)}
            className="w-full border border-forest/20 rounded-card px-3 py-2" />
          <input placeholder="Phone" value={form.phone}
            onChange={(e) => update("phone", e.target.value)}
            className="w-full border border-forest/20 rounded-card px-3 py-2" />
          <input type="password" placeholder="Password (min 6 chars)" value={form.password} required
            onChange={(e) => update("password", e.target.value)}
            className="w-full border border-forest/20 rounded-card px-3 py-2" />
          {error && <p className="text-tomato text-sm">{error}</p>}
          <button type="submit" disabled={submitting}
            className="w-full bg-forest text-cream py-2.5 rounded-card disabled:opacity-50">
            {submitting ? "Creating..." : "Create account"}
          </button>
        </form>
        <p className="text-sm text-charcoal/50 mt-6">
          Already have an account? <Link to="/login" className="text-forest underline">Log in</Link>
        </p>
      </main>
      <Footer />
    </div>
  );
}
