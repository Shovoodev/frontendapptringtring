import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-forest text-cream mt-20">
      <div className="max-w-6xl mx-auto px-4 py-12 grid grid-cols-2 md:grid-cols-4 gap-8">
        <div>
          <div className="font-display text-xl mb-3">Tring-Tring</div>
          <p className="text-sm text-cream/70">Groceries picked same-day, delivered to your door.</p>
        </div>
        <div>
          <div className="font-body text-sm uppercase tracking-wide text-cream/60 mb-3">Shop</div>
          <ul className="space-y-2 text-sm">
            <li><Link to="/shop">All groceries</Link></li>
            <li><Link to="/shop?category=fruit-vegetables">Fruit &amp; veg</Link></li>
            <li><Link to="/shop?category=bakery">Bakery</Link></li>
          </ul>
        </div>
        <div>
          <div className="font-body text-sm uppercase tracking-wide text-cream/60 mb-3">Account</div>
          <ul className="space-y-2 text-sm">
            <li><Link to="/login">Log in</Link></li>
            <li><Link to="/register">Create account</Link></li>
            <li><Link to="/cart">View cart</Link></li>
          </ul>
        </div>
        <div>
          <div className="font-body text-sm uppercase tracking-wide text-cream/60 mb-3">Store</div>
          <ul className="space-y-2 text-sm text-cream/70">
            <li>Prototype build</li>
            <li>Payments not yet connected</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-cream/10 text-center text-xs text-cream/50 py-4">
        Tring-Tring — prototype
      </div>
    </footer>
  );
}
