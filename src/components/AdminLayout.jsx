import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { adminApi } from "../lib/adminApi";

export default function AdminLayout({ children, title }) {
  const location = useLocation();
  const navigate = useNavigate();
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (location.pathname === "/admin/login") {
      setReady(true);
      return;
    }
    if (!adminApi.getToken()) {
      navigate("/admin/login");
      return;
    }
    setReady(true);
  }, [location.pathname, navigate]);

  if (!ready) return null;
  if (location.pathname === "/admin/login") return children;

  return (
    <div className="min-h-screen bg-cream flex">
      <aside className="w-56 bg-forest text-cream shrink-0 flex flex-col">
        <div className="px-5 py-5 font-display text-xl border-b border-cream/10">
          Tring-Tring <span className="text-cream/50 text-sm font-body">admin</span>
        </div>
        <nav className="flex-1 px-3 py-4 space-y-1 text-sm">
          <NavLink to="/admin">Dashboard</NavLink>
          <NavLink to="/admin/products">Products</NavLink>
          <NavLink to="/admin/orders">Orders</NavLink>
        </nav>
        <button
          onClick={() => { adminApi.clearToken(); navigate("/admin/login"); }}
          className="m-3 text-left px-3 py-2 rounded-card hover:bg-cream/10 text-sm"
        >
          Log out
        </button>
      </aside>

      <main className="flex-1 px-8 py-8 max-w-5xl">
        {title && <h1 className="font-display text-2xl text-forest mb-6">{title}</h1>}
        {children}
      </main>
    </div>
  );
}

function NavLink({ to, children }) {
  const location = useLocation();
  const active = location.pathname === to;
  return (
    <Link to={to} className={`block px-3 py-2 rounded-card ${active ? "bg-cream/15" : "hover:bg-cream/10"}`}>
      {children}
    </Link>
  );
}
