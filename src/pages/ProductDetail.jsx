import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";
import ProduceImage from "../components/ProduceImage";
import { api } from "../lib/api";
import { useCart } from "../context/CartContext";

export default function ProductDetail() {
  const { slug } = useParams();
  const { addItem } = useCart();

  const [product, setProduct] = useState(null);
  const [qty, setQty] = useState(1);
  const [notFound, setNotFound] = useState(false);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    setProduct(null);
    setNotFound(false);
    api.get(`/products/${slug}`).then(setProduct).catch(() => setNotFound(true));
  }, [slug]);

  if (notFound) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 max-w-6xl mx-auto px-4 py-20 text-center">
          <p className="text-charcoal/60">This product isn't available anymore.</p>
        </main>
        <Footer />
      </div>
    );
  }

  if (!product) return null;

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1 max-w-6xl mx-auto px-4 py-12 grid md:grid-cols-2 gap-10">
        <ProduceImage name={product.name} src={product.images?.[0]?.url} className="w-full aspect-square" />

        <div>
          {product.featured && <span className="picked-stamp mb-3 inline-flex">picked today</span>}
          <h1 className="font-display text-3xl text-forest mb-2">{product.name}</h1>
          <div className="text-charcoal/50 text-sm mb-4">
            {product.unit} · {product.category?.name}
          </div>

          <div className="font-mono text-2xl mb-6">
            ${product.price.toFixed(2)}
            {product.compareAt && (
              <span className="ml-2 text-base text-charcoal/40 line-through">
                ${product.compareAt.toFixed(2)}
              </span>
            )}
          </div>

          <p className="text-charcoal/70 mb-8 max-w-md">{product.description}</p>

          <div className="flex items-center gap-3 mb-4">
            <div className="flex items-center border border-forest/20 rounded-card">
              <button onClick={() => setQty((q) => Math.max(1, q - 1))} className="px-3 py-2">−</button>
              <span className="px-3 font-mono">{qty}</span>
              <button onClick={() => setQty((q) => q + 1)} className="px-3 py-2">+</button>
            </div>
            <button
              onClick={() => {
                addItem(product, qty);
                setAdded(true);
                setTimeout(() => setAdded(false), 1500);
              }}
              className="bg-tomato text-white px-6 py-2.5 rounded-card hover:opacity-90"
            >
              {added ? "Added ✓" : "Add to cart"}
            </button>
          </div>

          <div className="text-sm text-charcoal/50">
            {product.stock > 0 ? `${product.stock} in stock` : "Out of stock"}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
