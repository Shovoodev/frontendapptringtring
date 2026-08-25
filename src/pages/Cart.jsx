import { Link } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";
import ProduceImage from "../components/ProduceImage";
import { useCart } from "../context/CartContext";

export default function Cart() {
  const { items, updateQuantity, removeItem, subtotal } = useCart();

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1 max-w-4xl mx-auto px-4 py-12 w-full">
        <h1 className="font-display text-3xl text-forest mb-8">Your cart</h1>

        {items.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-charcoal/60 mb-6">Your cart is empty.</p>
            <Link to="/shop" className="bg-forest text-cream px-5 py-2.5 rounded-card">
              Browse groceries
            </Link>
          </div>
        ) : (
          <>
            <div className="divide-y divide-forest/10 border-t border-b border-forest/10 mb-8">
              {items.map(({ product, quantity }) => (
                <div key={product._id} className="flex items-center gap-4 py-4">
                  <ProduceImage name={product.name} src={product.images?.[0]?.url} className="w-16 h-16 shrink-0" />
                  <div className="flex-1">
                    <div className="font-body text-sm">{product.name}</div>
                    <div className="text-xs text-charcoal/40">{product.unit}</div>
                  </div>
                  <div className="flex items-center border border-forest/20 rounded-card">
                    <button onClick={() => updateQuantity(product._id, quantity - 1)} className="px-2.5 py-1">−</button>
                    <span className="px-2 font-mono text-sm">{quantity}</span>
                    <button onClick={() => updateQuantity(product._id, quantity + 1)} className="px-2.5 py-1">+</button>
                  </div>
                  <div className="font-mono text-sm w-16 text-right">
                    ${(product.price * quantity).toFixed(2)}
                  </div>
                  <button
                    onClick={() => removeItem(product._id)}
                    className="text-charcoal/30 hover:text-tomato text-sm"
                    aria-label={`Remove ${product.name}`}
                  >
                    ✕
                  </button>
                </div>
              ))}
            </div>

            <div className="flex justify-end">
              <div className="w-full max-w-xs">
                <div className="flex justify-between text-charcoal/70 mb-2">
                  <span>Subtotal</span>
                  <span className="font-mono">${subtotal.toFixed(2)}</span>
                </div>
                <p className="text-xs text-charcoal/40 mb-4">Delivery fee calculated at checkout.</p>
                <Link
                  to="/checkout"
                  className="block text-center bg-tomato text-white py-3 rounded-card hover:opacity-90"
                >
                  Checkout
                </Link>
              </div>
            </div>
          </>
        )}
      </main>

      <Footer />
    </div>
  );
}
