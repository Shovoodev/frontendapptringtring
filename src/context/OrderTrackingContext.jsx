import { createContext, useContext, useEffect, useState } from "react";

const OrderTrackingContext = createContext(null);
const STORAGE_KEY = "tringtring_active_order";
const API_URL = import.meta.env.VITE_API_URL || "http://localhost:4000/api";
const FINAL_STATUSES = ["DELIVERED", "CANCELLED"];

// Tracks the customer's most recent order across the whole site, not just
// the order-success page. Only tracks one order at a time — if a customer
// places a second order, it replaces the first. Supporting multiple
// simultaneous tracked orders would need a list instead of a single ID.
export function OrderTrackingProvider({ children }) {
  const [orderId, setOrderId] = useState(null);
  const [status, setStatus] = useState(null);
  const [total, setTotal] = useState(null);
  const [live, setLive] = useState(false);
  // Which status the customer last dismissed the bar for. Dismissing only
  // hides the bar for that specific status — as soon as the status moves
  // on to something else, dismissedStatus no longer matches and the bar
  // reappears automatically to notify them of the change.
  const [dismissedStatus, setDismissedStatus] = useState(null);

  // Load any previously tracked order on first mount.
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) setOrderId(saved);
  }, []);

  // Fetch full order details whenever the tracked order changes.
  useEffect(() => {
    if (!orderId) return;
    fetch(`${API_URL}/orders/${orderId}`)
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((data) => {
        setStatus(data.status);
        setTotal(data.total);
      })
      .catch(() => {
        // Order no longer exists or ID is stale — stop tracking it.
        clearActiveOrder();
      });
  }, [orderId]);

  // Live status updates via SSE, same stream the order-success page uses.
  useEffect(() => {
    if (!orderId) return;
    const source = new EventSource(`${API_URL}/orders/${orderId}/stream`);
    source.onopen = () => setLive(true);
    source.onmessage = (event) => {
      const data = JSON.parse(event.data);
      setStatus(data.status);
    };
    source.onerror = () => setLive(false);
    return () => source.close();
  }, [orderId]);

  function trackOrder(id) {
    localStorage.setItem(STORAGE_KEY, id);
    setOrderId(id);
    setDismissedStatus(null);
  }

  function clearActiveOrder() {
    localStorage.removeItem(STORAGE_KEY);
    setOrderId(null);
    setStatus(null);
    setTotal(null);
    setLive(false);
    setDismissedStatus(null);
  }

  // Called when the customer clicks the "✕" on the bar. If the order has
  // reached a final state, nothing further will ever change, so stop
  // tracking entirely. Otherwise just hide the bar for the current status —
  // it reappears the moment the status changes.
  function dismissBar() {
    if (FINAL_STATUSES.includes(status)) {
      clearActiveOrder();
    } else {
      setDismissedStatus(status);
    }
  }

  return (
    <OrderTrackingContext.Provider
      value={{ orderId, status, total, live, dismissedStatus, trackOrder, clearActiveOrder, dismissBar }}
    >
      {children}
    </OrderTrackingContext.Provider>
  );
}

export function useOrderTracking() {
  const ctx = useContext(OrderTrackingContext);
  if (!ctx) throw new Error("useOrderTracking must be used within OrderTrackingProvider");
  return ctx;
}
