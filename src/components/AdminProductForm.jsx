import { useEffect, useState } from "react";
import { adminApi } from "../lib/adminApi";
import AdminImageUploader from "./AdminImageUploader";

const defaultForm = {
  name: "", slug: "", description: "", price: "", compareAt: "",
  unit: "", images: [], stock: "0", featured: false, categoryId: "",
};

export default function AdminProductForm({ initial, onSubmit, submitLabel }) {
  const [form, setForm] = useState(initial || defaultForm);
  const [categories, setCategories] = useState([]);
  const [error, setError] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    adminApi.get("/admin/products").catch(() => { });
    fetch(`${import.meta.env.VITE_API_URL || "http://localhost:4000/api"}/categories`)
      .then((r) => r.json())
      .then(setCategories)
      .catch(() => { });
  }, []);

  function update(field, value) {
    setForm((f) => ({ ...f, [field]: value }));
  }

  function slugify(s) {
    return s.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    try {
      await onSubmit({
        ...form,
        price: parseFloat(form.price),
        compareAt: form.compareAt ? parseFloat(form.compareAt) : null,
        stock: parseInt(form.stock, 10),
      });
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="max-w-xl space-y-4 bg-white border border-forest/10 rounded-card p-6">
      <TextField label="Name" value={form.name}
        onChange={(v) => { update("name", v); if (!initial) update("slug", slugify(v)); }} required />
      <TextField label="Slug" value={form.slug} onChange={(v) => update("slug", v)} required />
      <TextArea label="Description" value={form.description} onChange={(v) => update("description", v)} required />

      <div className="grid grid-cols-2 gap-4">
        <TextField label="Price" type="number" step="0.01" value={form.price} onChange={(v) => update("price", v)} required />
        <TextField label="Compare-at price (optional)" type="number" step="0.01" value={form.compareAt || ""} onChange={(v) => update("compareAt", v)} />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <TextField label="Unit (e.g. 1 kg)" value={form.unit} onChange={(v) => update("unit", v)} required />
        <TextField label="Stock" type="number" value={form.stock} onChange={(v) => update("stock", v)} required />
      </div>

      <label className="block text-sm">
        <span className="text-charcoal/70">Category</span>
        <select
          value={form.categoryId} required
          onChange={(e) => update("categoryId", e.target.value)}
          className="mt-1 w-full border border-forest/20 rounded-card px-3 py-2"
        >
          <option value="">Select a category</option>
          {categories.map((c) => (
            <option key={c._id} value={c._id}>{c.name}</option>
          ))}
        </select>
      </label>

      <AdminImageUploader images={form.images} onChange={(images) => update("images", images)} />

      <label className="flex items-center gap-2 text-sm">
        <input type="checkbox" checked={form.featured} onChange={(e) => update("featured", e.target.checked)} />
        Featured on homepage
      </label>

      {error && <p className="text-tomato text-sm">{error}</p>}

      <button type="submit" disabled={submitting} className="bg-forest text-cream px-5 py-2.5 rounded-card disabled:opacity-50">
        {submitting ? "Saving..." : submitLabel}
      </button>
    </form>
  );
}

function TextField({ label, value, onChange, type = "text", required, step }) {
  return (
    <label className="block text-sm">
      <span className="text-charcoal/70">{label}</span>
      <input
        type={type} step={step} value={value} required={required}
        onChange={(e) => onChange(e.target.value)}
        className="mt-1 w-full border border-forest/20 rounded-card px-3 py-2"
      />
    </label>
  );
}

function TextArea({ label, value, onChange, required }) {
  return (
    <label className="block text-sm">
      <span className="text-charcoal/70">{label}</span>
      <textarea
        value={value} required={required} rows={3}
        onChange={(e) => onChange(e.target.value)}
        className="mt-1 w-full border border-forest/20 rounded-card px-3 py-2"
      />
    </label>
  );
}
