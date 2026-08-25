import { useEffect, useState } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";
import ProductCard from "../components/ProductCard";
import { api } from "../lib/api";

export default function Shop() {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const category = searchParams.get("category") || "";
  const q = searchParams.get("q") || "";

  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState(q);

  useEffect(() => {
    api.get("/categories").then(setCategories).catch(() => {});
  }, []);

  useEffect(() => {
    setLoading(true);
    const params = new URLSearchParams();
    if (category) params.set("category", category);
    if (q) params.set("search", q);
    api
      .get(`/products?${params.toString()}`)
      .then(setProducts)
      .catch(() => setProducts([]))
      .finally(() => setLoading(false));
  }, [category, q]);

  function handleSearch(e) {
    e.preventDefault();
    const next = {};
    if (category) next.category = category;
    if (search) next.q = search;
    setSearchParams(next);
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1 max-w-6xl mx-auto px-4 py-10 w-full">
        <div className="flex flex-col md:flex-row gap-8">
          <aside className="md:w-56 shrink-0">
            <form onSubmit={handleSearch} className="mb-6">
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search products"
                className="w-full border border-forest/20 rounded-card px-3 py-2 text-sm bg-white"
              />
            </form>

            <h3 className="font-display text-lg text-forest mb-3">Categories</h3>
            <ul className="space-y-1 text-sm">
              <li>
                <button
                  onClick={() => navigate("/shop")}
                  className={`w-full text-left px-2 py-1.5 rounded-card ${!category ? "bg-forest text-cream" : "hover:bg-forest/5"}`}
                >
                  All
                </button>
              </li>
              {categories.map((c) => (
                <li key={c._id}>
                  <button
                    onClick={() => setSearchParams({ category: c.slug })}
                    className={`w-full text-left px-2 py-1.5 rounded-card ${category === c.slug ? "bg-forest text-cream" : "hover:bg-forest/5"}`}
                  >
                    {c.name}
                  </button>
                </li>
              ))}
            </ul>
          </aside>

          <div className="flex-1">
            <h1 className="font-display text-3xl text-forest mb-6">
              {category ? categories.find((c) => c.slug === category)?.name || "Shop" : "All groceries"}
            </h1>

            {loading ? (
              <p className="text-charcoal/50 text-sm">Loading...</p>
            ) : products.length === 0 ? (
              <p className="text-charcoal/50 text-sm">No products found.</p>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                {products.map((p) => (
                  <ProductCard key={p._id} product={p} />
                ))}
              </div>
            )}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
