import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import { useOrderTracking } from "../context/OrderTrackingContext";
import { api } from "../lib/api";

export default function Checkout() {
  const navigate = useNavigate();
  const { items, subtotal, clearCart } = useCart();
  const { user } = useAuth();
  const { trackOrder } = useOrderTracking();

  const [form, setForm] = useState({
    customerName: user?.name || "",
    customerEmail: user?.email || "",
    customerPhone: "",
    deliveryAddr: "",
    notes: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);

  function update(field, value) {
    setForm((f) => ({ ...f, [field]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (items.length === 0) return;
    setSubmitting(true);
    setError(null);
    try {
      const order = await api.post("/orders", {
        ...form,
        items: items.map((i) => ({ productId: i.product._id, quantity: i.quantity })),
      });
      clearCart();
      trackOrder(order._id);
      navigate(`/order-success/${order._id}`);
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  if (items.length === 0) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 max-w-3xl mx-auto px-4 py-20 text-center">
          <p className="text-charcoal/60">Your cart is empty — nothing to check out.</p>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1 max-w-3xl mx-auto px-4 py-12 w-full">
        <h1 className="font-display text-3xl text-forest mb-2">Checkout</h1>
        <p className="text-sm text-charcoal/50 mb-8">
          Payment isn't connected in this prototype — placing an order marks it as pending for admin review.
        </p>

        <form onSubmit={handleSubmit} className="grid md:grid-cols-2 gap-8">
          <div className="space-y-4">
            <Field label="Full name" value={form.customerName} onChange={(v) => update("customerName", v)} required />
            <Field label="Email" type="email" value={form.customerEmail} onChange={(v) => update("customerEmail", v)} required />
            <Field label="Phone" value={form.customerPhone} onChange={(v) => update("customerPhone", v)} required />
            <Field label="Delivery address" value={form.deliveryAddr} onChange={(v) => update("deliveryAddr", v)} required as="textarea" />
            <Field label="Order notes (optional)" value={form.notes} onChange={(v) => update("notes", v)} as="textarea" />

            {error && <p className="text-tomato text-sm">{error}</p>}

            <button
              type="submit"
              disabled={submitting}
              className="w-full bg-tomato text-white py-3 rounded-card hover:opacity-90 disabled:opacity-50"
            >
              {submitting ? "Placing order..." : "Place order"}
            </button>
          </div>

          <div className="bg-white/50 border border-forest/10 rounded-card p-5 h-fit">
            <h2 className="font-display text-lg text-forest mb-4">Order summary</h2>
            <ul className="space-y-2 mb-4 text-sm">
              {items.map(({ product, quantity }) => (
                <li key={product._id} className="flex justify-between">
                  <span>{product.name} × {quantity}</span>
                  <span className="font-mono">${(product.price * quantity).toFixed(2)}</span>
                </li>
              ))}
            </ul>
            <div className="border-t border-forest/10 pt-3 flex justify-between font-mono">
              <span>Total</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>
          </div>
        </form>
      </main>

      <Footer />
    </div>
  );
}

function Field({ label, value, onChange, type = "text", required = false, as = "input" }) {
  const Tag = as;
  return (
    <label className="block text-sm">
      <span className="text-charcoal/70">{label}</span>
      <Tag
        type={as === "input" ? type : undefined}
        value={value}
        required={required}
        onChange={(e) => onChange(e.target.value)}
        className="mt-1 w-full border border-forest/20 rounded-card px-3 py-2 bg-white"
        rows={as === "textarea" ? 3 : undefined}
      />
    </label>
  );
}
