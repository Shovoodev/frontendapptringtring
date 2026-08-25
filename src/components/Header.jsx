import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import OrderStatusBar from "./OrderStatusBar";

export default function Header() {
  const { itemCount } = useCart();
  const { user, logout } = useAuth();

  return (
    <div className="sticky top-0 z-40">
      <OrderStatusBar />
      <header className="bg-cream/95 backdrop-blur border-b border-forest/10">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between gap-6">
        <Link to="/" className="font-display text-2xl text-forest tracking-tight">
          Tring-Tring
        </Link>

        <nav className="hidden md:flex items-center gap-6 font-body text-sm text-charcoal">
          <Link to="/shop" className="hover:text-forest">All groceries</Link>
          <Link to="/shop?category=fruit-vegetables" className="hover:text-forest">Fruit &amp; veg</Link>
          <Link to="/shop?category=dairy-eggs" className="hover:text-forest">Dairy &amp; eggs</Link>
          <Link to="/shop?category=bakery" className="hover:text-forest">Bakery</Link>
        </nav>

        <div className="flex items-center gap-4 font-body text-sm">
          {user ? (
            <div className="hidden sm:flex items-center gap-3">
              <span className="text-charcoal/70">Hi, {user.name.split(" ")[0]}</span>
              <button onClick={logout} className="text-forest underline">Log out</button>
            </div>
          ) : (
            <Link to="/login" className="hidden sm:inline text-forest">Log in</Link>
          )}
          <Link
            to="/cart"
            className="relative inline-flex items-center gap-1 bg-forest text-cream px-3 py-1.5 rounded-card hover:bg-forest-dark transition-colors"
          >
            Cart
            {itemCount > 0 && (
              <span className="ml-1 bg-tomato text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                {itemCount}
              </span>
            )}
          </Link>
        </div>
      </div>
      </header>
    </div>
  );
}
