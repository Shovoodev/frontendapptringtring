import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { api } from "../lib/api";
import { statusColor } from "../lib/orderStatus";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:4000/api";

export default function OrderSuccess() {
  const { id } = useParams();
  const [order, setOrder] = useState(null);
  const [live, setLive] = useState(false);

  // Initial full order details (total, items etc) via a normal fetch.
  useEffect(() => {
    api.get(`/orders/${id}`).then(setOrder).catch(() => {});
  }, [id]);

  // Live status updates via Server-Sent Events — no polling, no refresh needed.
  useEffect(() => {
    const source = new EventSource(`${API_URL}/orders/${id}/stream`);

    source.onopen = () => setLive(true);
    source.onmessage = (event) => {
      const data = JSON.parse(event.data);
      setOrder((prev) => (prev ? { ...prev, status: data.status } : prev));
    };
    source.onerror = () => setLive(false);

    return () => source.close();
  }, [id]);

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1 max-w-2xl mx-auto px-4 py-20 text-center">
        <span className="picked-stamp mb-4 inline-flex">order placed</span>
        <h1 className="font-display text-3xl text-forest mb-3">Thanks — we've got your order.</h1>
        <p className="text-charcoal/60 mb-8">
          Order <span className="font-mono">{id}</span> is pending confirmation. We'll reach out at the
          phone number or email you provided.
        </p>
        {order && (
          <div className="text-left bg-white/50 border border-forest/10 rounded-card p-5 mb-8">
            <h2 className="font-display text-lg text-forest mb-3">Order items</h2>
            <ul className="divide-y divide-forest/10 mb-4">
              {order.items.map((item, idx) => (
                <li key={idx} className="flex justify-between py-2 text-sm">
                  <span>{item.name} × {item.quantity}</span>
                  <span className="font-mono">${(item.price * item.quantity).toFixed(2)}</span>
                </li>
              ))}
            </ul>
            <div className="flex justify-between font-mono border-t border-forest/10 pt-3 mb-3">
              <span>Total</span>
              <span>${order.total.toFixed(2)}</span>
            </div>
            <div className="text-sm text-charcoal/60 flex items-center gap-2">
              Status: <span className={`font-medium ${statusColor(order.status, "onLight")}`}>{order.status}</span>
              {live && (
                <span className="w-1.5 h-1.5 rounded-full bg-forest inline-block" title="Live" />
              )}
            </div>
          </div>
        )}
        <Link to="/shop" className="text-forest underline">Continue shopping</Link>
      </main>

      <Footer />
    </div>
  );
}
