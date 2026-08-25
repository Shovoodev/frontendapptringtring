const API_URL = import.meta.env.VITE_API_URL || "http://localhost:4000/api";
const TOKEN_KEY = "tringtring_admin_token";

async function request(path, options = {}) {
  const token = localStorage.getItem(TOKEN_KEY);
  const headers = { "Content-Type": "application/json", ...options.headers };
  if (token) headers.Authorization = `Bearer ${token}`;

  const res = await fetch(`${API_URL}${path}`, { ...options, headers });
  const contentType = res.headers.get("content-type") || "";
  const body = contentType.includes("application/json") ? await res.json() : null;

  if (!res.ok) throw new Error((body && body.error) || `Request failed (${res.status})`);
  return body;
}

// Multipart upload — deliberately NOT using request() above, because that
// always sets Content-Type: application/json. For FormData the browser
// must set its own Content-Type (multipart/form-data with a boundary), so
// we only attach the Authorization header here and let fetch handle the rest.
async function uploadFile(path, file) {
  const token = localStorage.getItem(TOKEN_KEY);
  const formData = new FormData();
  formData.append("image", file);

  const res = await fetch(`${API_URL}${path}`, {
    method: "POST",
    headers: token ? { Authorization: `Bearer ${token}` } : {},
    body: formData,
  });

  const body = await res.json().catch(() => null);
  if (!res.ok) throw new Error((body && body.error) || `Upload failed (${res.status})`);
  return body;
}

export const adminApi = {
  get: (path) => request(path),
  post: (path, data) => request(path, { method: "POST", body: JSON.stringify(data) }),
  put: (path, data) => request(path, { method: "PUT", body: JSON.stringify(data) }),
  patch: (path, data) => request(path, { method: "PATCH", body: JSON.stringify(data) }),
  del: (path) => request(path, { method: "DELETE" }),
  setToken: (token) => localStorage.setItem(TOKEN_KEY, token),
  clearToken: () => localStorage.removeItem(TOKEN_KEY),
  getToken: () => localStorage.getItem(TOKEN_KEY),

  // Product image management (Cloudinary via the backend)
  uploadImage: (file) => uploadFile("/admin/upload", file),
  removeImage: (publicId) => request("/admin/upload", { method: "DELETE", body: JSON.stringify({ publicId }) }),
};
