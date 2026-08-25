import { useRef, useState } from "react";
import { adminApi } from "../lib/adminApi";

// Manages a product's images array: [{ url, publicId }]. Each selected
// file is uploaded to Cloudinary (via the backend) immediately on
// selection, and each thumbnail's "✕" deletes the asset from Cloudinary
// itself, not just from this array — so removing an image here actually
// frees the storage, it doesn't just hide it.
export default function AdminImageUploader({ images, onChange }) {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState(null);
  const fileInputRef = useRef(null);

  async function handleFilesSelected(e) {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;
    setError(null);
    setUploading(true);

    try {
      // Uploaded one at a time (not Promise.all) so a single failed file
      // doesn't leave the others in an unclear partially-done state, and
      // so upload order stays predictable.
      const uploaded = [];
      for (const file of files) {
        const result = await adminApi.uploadImage(file);
        uploaded.push(result);
      }
      onChange([...images, ...uploaded]);
    } catch (err) {
      setError(err.message);
    } finally {
      setUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  }

  async function handleRemove(publicId) {
    setError(null);
    try {
      await adminApi.removeImage(publicId);
      onChange(images.filter((img) => img.publicId !== publicId));
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div>
      <span className="text-sm text-charcoal/70 block mb-2">Product images</span>

      {images.length > 0 && (
        <div className="grid grid-cols-4 gap-3 mb-3">
          {images.map((img) => (
            <div key={img.publicId} className="relative group">
              <img
                src={img.url}
                alt=""
                className="w-full aspect-square object-cover rounded-card border border-forest/10"
              />
              <button
                type="button"
                onClick={() => handleRemove(img.publicId)}
                className="absolute -top-1.5 -right-1.5 bg-tomato text-white w-5 h-5 rounded-full text-xs flex items-center justify-center hover:opacity-90"
                aria-label="Remove image"
              >
                ✕
              </button>
            </div>
          ))}
        </div>
      )}

      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        multiple
        onChange={handleFilesSelected}
        disabled={uploading}
        className="text-sm"
      />

      {uploading && <p className="text-xs text-charcoal/50 mt-1">Uploading...</p>}
      {error && <p className="text-tomato text-sm mt-1">{error}</p>}
    </div>
  );
}
