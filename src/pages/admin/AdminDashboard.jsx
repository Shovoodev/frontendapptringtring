import { useEffect, useState } from "react";
import AdminLayout from "../../components/AdminLayout";
import { adminApi } from "../../lib/adminApi";

export default function AdminDashboard() {
  const [summary, setSummary] = useState(null);

  useEffect(() => {
    adminApi.get("/admin/summary").then(setSummary).catch(() => {});
  }, []);

  return (
    <AdminLayout title="Dashboard">
      {summary && (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <Stat label="Products" value={summary.productCount} />
          <Stat label="Orders" value={summary.orderCount} />
          <Stat label="Pending orders" value={summary.pendingCount} />
          <Stat label="Revenue" value={`$${summary.revenue.toFixed(2)}`} />
        </div>
      )}
    </AdminLayout>
  );
}

function Stat({ label, value }) {
  return (
    <div className="bg-white border border-forest/10 rounded-card p-5">
      <div className="text-xs text-charcoal/50 uppercase tracking-wide mb-1">{label}</div>
      <div className="font-display text-3xl text-forest">{value}</div>
    </div>
  );
}
