export default function ProduceImage({ name, src, className = "" }) {
  if (src) {
    console.log("src", src);
    return (
      <img
        src={src}
        alt={name || ""}
        className={`object-cover rounded-card ${className}`}
      />
    );
  }

  const initial = (name || "?").trim().charAt(0).toUpperCase();
  return (
    <div
      className={`produce-placeholder flex items-center justify-center rounded-card ${className}`}
      aria-hidden="true"
    >
      <span className="font-display text-3xl text-forest/40">{initial}</span>
    </div>
  );
}
