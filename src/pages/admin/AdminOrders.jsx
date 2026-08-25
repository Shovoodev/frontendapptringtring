import { useEffect, useState } from "react";
import AdminLayout from "../../components/AdminLayout";
import { adminApi } from "../../lib/adminApi";
import { STATUS_SHORT_LABELS, statusColor } from "../../lib/orderStatus";

const STATUSES = ["PENDING", "CONFIRMED", "PACKED", "OUT_FOR_DELIVERY", "DELIVERED", "CANCELLED"];

export default function AdminOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [expanded, setExpanded] = useState(null);

  function load() {
    adminApi.get("/admin/orders").then(setOrders).finally(() => setLoading(false));
  }

  useEffect(() => { load(); }, []);

  async function updateStatus(id, status) {
    await adminApi.patch(`/admin/orders/${id}/status`, { status });
    load();
  }

  return (
    <AdminLayout title="Orders">
      {loading ? (
        <p className="text-charcoal/50 text-sm">Loading...</p>
      ) : orders.length === 0 ? (
        <p className="text-charcoal/50 text-sm">No orders yet.</p>
      ) : (
        <div className="space-y-3">
          {orders.map((o) => (
            <div key={o._id} className="bg-white border border-forest/10 rounded-card p-4">
              <div className="flex items-center justify-between gap-4">
                <button
                  onClick={() => setExpanded(expanded === o._id ? null : o._id)}
                  className="text-left flex-1"
                >
                  <div className="font-body text-sm">{o.customerName} · {o.customerEmail}</div>
                  <div className="text-xs text-charcoal/40">
                    {new Date(o.createdAt).toLocaleString()} · {o.items.length} item(s)
                  </div>
                </button>
                <span className="font-mono text-sm">${o.total.toFixed(2)}</span>
                <select
                  value={o.status}
                  onChange={(e) => updateStatus(o._id, e.target.value)}
                  className={`border border-forest/20 rounded-card px-2 py-1 text-xs font-medium bg-white ${statusColor(o.status, "onLight")}`}
                >
                  {STATUSES.map((s) => (
                    <option key={s} value={s} className="text-charcoal">
                      {STATUS_SHORT_LABELS[s] || s}
                    </option>
                  ))}
                </select>
              </div>

              {expanded === o._id && (
                <div className="mt-4 pt-4 border-t border-forest/10 text-sm space-y-2">
                  <div className="text-charcoal/60">Deliver to: {o.deliveryAddr}</div>
                  <div className="text-charcoal/60">Phone: {o.customerPhone}</div>
                  {o.notes && <div className="text-charcoal/60">Notes: {o.notes}</div>}
                  <ul className="mt-2 space-y-1">
                    {o.items.map((item, idx) => (
                      <li key={idx} className="flex justify-between">
                        <span>{item.name} × {item.quantity}</span>
                        <span className="font-mono">${(item.price * item.quantity).toFixed(2)}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </AdminLayout>
  );
}
