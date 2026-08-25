import { useNavigate } from "react-router-dom";
import AdminLayout from "../../components/AdminLayout";
import AdminProductForm from "../../components/AdminProductForm";
import { adminApi } from "../../lib/adminApi";

export default function AdminProductNew() {
  const navigate = useNavigate();

  async function handleSubmit(data) {
    await adminApi.post("/admin/products", data);
    navigate("/admin/products");
  }

  return (
    <AdminLayout title="Add product">
      <AdminProductForm onSubmit={handleSubmit} submitLabel="Create product" />
    </AdminLayout>
  );
}
