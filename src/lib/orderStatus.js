// Single source of truth for how order statuses are displayed across the
// site: the persistent status bar (dark green background), the
// order-success page and admin panel (light backgrounds).

export const STATUS_LABELS = {
  PENDING: "Order received — awaiting confirmation",
  CONFIRMED: "Order confirmed",
  PACKED: "Order packed",
  OUT_FOR_DELIVERY: "Out for delivery",
  DELIVERED: "Delivered",
  CANCELLED: "Order cancelled",
};

// Short label variant, for places like the admin list where the long
// sentence-style label above would be too wide.
export const STATUS_SHORT_LABELS = {
  PENDING: "Pending",
  CONFIRMED: "Confirmed",
  PACKED: "Packed",
  OUT_FOR_DELIVERY: "Out for delivery",
  DELIVERED: "Delivered",
  CANCELLED: "Cancelled",
};

// onLight: used on white/cream backgrounds (order-success page, admin panel)
// onDark: used on the dark green status bar — lighter/brighter tints so
// they stay readable against bg-forest instead of looking muddy.
export const STATUS_COLORS = {
  PENDING: { onLight: "text-amber-600", onDark: "text-amber-300" },
  CONFIRMED: { onLight: "text-blue-600", onDark: "text-sky-300" },
  PACKED: { onLight: "text-purple-600", onDark: "text-violet-300" },
  OUT_FOR_DELIVERY: { onLight: "text-orange-600", onDark: "text-orange-300" },
  DELIVERED: { onLight: "text-green-700", onDark: "text-emerald-300" },
  CANCELLED: { onLight: "text-red-600", onDark: "text-red-300" },
};

export function statusColor(status, background = "onLight") {
  return STATUS_COLORS[status]?.[background] || "";
}
