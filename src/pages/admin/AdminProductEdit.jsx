import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import AdminLayout from "../../components/AdminLayout";
import AdminProductForm from "../../components/AdminProductForm";
import { adminApi } from "../../lib/adminApi";

export default function AdminProductEdit() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [initial, setInitial] = useState(null);

  useEffect(() => {
    adminApi.get("/admin/products").then((products) => {
      const p = products.find((x) => x._id === id);
      if (p) {
        setInitial({
          name: p.name, slug: p.slug, description: p.description,
          price: String(p.price), compareAt: p.compareAt ? String(p.compareAt) : "",
          unit: p.unit, images: p.images || [], stock: String(p.stock),
          featured: p.featured, categoryId: p.category?._id || p.category,
        });
      }
    });
  }, [id]);

  async function handleSubmit(data) {
    await adminApi.put(`/admin/products/${id}`, data);
    navigate("/admin/products");
  }

  return (
    <AdminLayout title="Edit product">
      {initial ? (
        <AdminProductForm initial={initial} onSubmit={handleSubmit} submitLabel="Save changes" />
      ) : (
        <p className="text-charcoal/50 text-sm">Loading...</p>
      )}
    </AdminLayout>
  );
}
