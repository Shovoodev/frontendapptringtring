import { Link } from "react-router-dom";
import ProduceImage from "./ProduceImage";
import { useCart } from "../context/CartContext";

export default function ProductCard({ product }) {
  const { addItem } = useCart();
  console.log("product", product);
  return (
    <div className="group border border-forest/10 rounded-card bg-white/60 p-3 flex flex-col">
      <Link to={`/product/${product.slug}`} className="block mb-3">
        <ProduceImage name={product.name} src={product.images?.[0]?.url} className="w-full aspect-square" />
      </Link>

      <div className="flex items-start justify-between gap-2 mb-1">
        <Link to={`/product/${product.slug}`} className="font-body text-sm leading-snug hover:text-forest">
          {product.name}
        </Link>
        {product.featured && <span className="picked-stamp shrink-0">picked today</span>}
      </div>

      <div className="text-xs text-charcoal/50 font-body mb-2">{product.unit}</div>

      <div className="mt-auto flex items-center justify-between">
        <div className="font-mono text-sm">
          ${product.price.toFixed(2)}
          {product.compareAt && (
            <span className="ml-1 text-charcoal/40 line-through">${product.compareAt.toFixed(2)}</span>
          )}
        </div>
        <button
          onClick={() => addItem(product, 1)}
          className="text-xs bg-forest text-cream px-2.5 py-1.5 rounded-card hover:bg-forest-dark"
        >
          Add
        </button>
      </div>
    </div>
  );
}
