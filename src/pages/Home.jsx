import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";
import ProductCard from "../components/ProductCard";
import { api } from "../lib/api";

export default function Home() {
  const [categories, setCategories] = useState([]);
  const [featured, setFeatured] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    api.get("/categories").then(setCategories).catch((e) => setError(e.message));
    api.get("/products?featured=true").then(setFeatured).catch((e) => setError(e.message));
  }, []);

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        <section className="max-w-6xl mx-auto px-4 pt-14 pb-16 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <span className="picked-stamp mb-4 inline-flex">same-day pick</span>
            <h1 className="font-display text-5xl md:text-6xl leading-[1.05] text-forest mb-5">
              Groceries picked <span className="underline-scribble">this morning</span>,
              at your door by evening.
            </h1>
            <p className="text-charcoal/70 max-w-md mb-7">
              Tring-Tring sources from local growers and packs every order the same day it
              ships — no warehouse sitting, no wilted produce.
            </p>
            <Link
              to="/shop"
              className="inline-block bg-tomato text-white px-6 py-3 rounded-card font-body hover:opacity-90"
            >
              Start shopping
            </Link>
          </div>
          <div className="produce-placeholder rounded-card aspect-[4/3] flex items-center justify-center">
            <span className="font-display text-2xl text-forest/40">Tring-Tring</span>
          </div>
        </section>

        <section className="max-w-6xl mx-auto px-4 pb-16">
          <h2 className="font-display text-2xl text-forest mb-6">Shop by category</h2>
          {error && (
            <p className="text-tomato text-sm mb-4">
              Couldn't reach the API: {error}. Is the backend running?
            </p>
          )}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3">
            {categories.map((cat) => (
              <Link
                key={cat._id}
                to={`/shop?category=${cat.slug}`}
                className="border border-forest/10 rounded-card p-4 text-center hover:border-forest/40 transition-colors bg-white/50"
              >
                <div className="font-body text-sm">{cat.name}</div>
                <div className="text-xs text-charcoal/40 mt-1">{cat.productCount} items</div>
              </Link>
            ))}
          </div>
        </section>

        <section className="max-w-6xl mx-auto px-4 pb-20">
          <h2 className="font-display text-2xl text-forest mb-6">Picked today</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            {featured.map((p) => (
              <ProductCard key={p._id} product={p} />
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
