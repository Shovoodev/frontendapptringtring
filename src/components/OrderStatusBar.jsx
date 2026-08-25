import { Link } from "react-router-dom";
import { useOrderTracking } from "../context/OrderTrackingContext";
import { STATUS_LABELS, statusColor } from "../lib/orderStatus";

export default function OrderStatusBar() {
  const { orderId, status, live, dismissedStatus, dismissBar } = useOrderTracking();

  if (!orderId || !status) return null;
  if (dismissedStatus === status) return null;

  const isFinal = status === "DELIVERED" || status === "CANCELLED";

  return (
    <div className="bg-forest text-cream text-sm">
      <div className="max-w-6xl mx-auto px-4 py-2 flex items-center justify-between gap-4">
        <Link to={`/order-success/${orderId}`} className="flex items-center gap-2 hover:underline">
          {live && !isFinal && (
            <span className="w-1.5 h-1.5 rounded-full bg-gold inline-block shrink-0" title="Live" />
          )}
          <span className={`font-medium ${statusColor(status, "onDark")}`}>
            {STATUS_LABELS[status] || status}
          </span>
          <span className="text-cream/50 font-mono text-xs">#{orderId.slice(-6)}</span>
        </Link>
        <button
          onClick={dismissBar}
          className="text-cream/60 hover:text-cream shrink-0"
          aria-label="Dismiss order status"
        >
          ✕
        </button>
      </div>
    </div>
  );
}
