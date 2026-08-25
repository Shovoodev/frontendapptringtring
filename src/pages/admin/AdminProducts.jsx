import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import AdminLayout from "../../components/AdminLayout";
import ProduceImage from "../../components/ProduceImage";
import { adminApi } from "../../lib/adminApi";

export default function AdminProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  function load() {
    adminApi.get("/admin/products").then(setProducts).finally(() => setLoading(false));
  }

  useEffect(() => { load(); }, []);

  async function handleDelete(id) {
    if (!confirm("Delete this product?")) return;
    await adminApi.del(`/admin/products/${id}`);
    load();
  }

  return (
    <AdminLayout title="Products">
      <div className="flex justify-end mb-4">
        <Link to="/admin/products/new" className="bg-forest text-cream px-4 py-2 rounded-card text-sm">
          + Add product
        </Link>
      </div>

      {loading ? (
        <p className="text-charcoal/50 text-sm">Loading...</p>
      ) : (
        <table className="w-full text-sm bg-white border border-forest/10 rounded-card overflow-hidden">
          <thead className="bg-forest/5 text-left">
            <tr>
              <th className="px-4 py-2"></th>
              <th className="px-4 py-2">Name</th>
              <th className="px-4 py-2">Category</th>
              <th className="px-4 py-2">Price</th>
              <th className="px-4 py-2">Stock</th>
              <th className="px-4 py-2"></th>
            </tr>
          </thead>
          <tbody>
            {products.map((p) => (
              <tr key={p._id} className="border-t border-forest/5">
                <td className="px-4 py-2">
                  <ProduceImage name={p.name} src={p.images?.[0]?.url} className="w-10 h-10" />
                </td>
                <td className="px-4 py-2">{p.name}</td>
                <td className="px-4 py-2 text-charcoal/60">{p.category?.name}</td>
                <td className="px-4 py-2 font-mono">${p.price.toFixed(2)}</td>
                <td className="px-4 py-2">{p.stock}</td>
                <td className="px-4 py-2 text-right space-x-3">
                  <Link to={`/admin/products/${p._id}`} className="text-forest underline">Edit</Link>
                  <button onClick={() => handleDelete(p._id)} className="text-tomato underline">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </AdminLayout>
  );
}
