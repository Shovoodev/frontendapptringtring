import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    try {
      await login(email, password);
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
        <h1 className="font-display text-3xl text-forest mb-8">Log in</h1>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="email" placeholder="Email" value={email} required
            onChange={(e) => setEmail(e.target.value)}
            className="w-full border border-forest/20 rounded-card px-3 py-2"
          />
          <input
            type="password" placeholder="Password" value={password} required
            onChange={(e) => setPassword(e.target.value)}
            className="w-full border border-forest/20 rounded-card px-3 py-2"
          />
          {error && <p className="text-tomato text-sm">{error}</p>}
          <button
            type="submit" disabled={submitting}
            className="w-full bg-forest text-cream py-2.5 rounded-card disabled:opacity-50"
          >
            {submitting ? "Logging in..." : "Log in"}
          </button>
        </form>
        <p className="text-sm text-charcoal/50 mt-6">
          No account? <Link to="/register" className="text-forest underline">Create one</Link>
        </p>
      </main>
      <Footer />
    </div>
  );
}
