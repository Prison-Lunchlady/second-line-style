import { Link } from "@tanstack/react-router";
import { Search, ShoppingCart } from "lucide-react";
import slMonogramWhite from "@/assets/SL_logo_white.png";
import { useCart } from "@/lib/cart";

export function SiteHeader() {
  const { openCart, totalItems } = useCart();
  return (
    <header className="sticky top-0 z-40 backdrop-blur-md bg-background/85 border-b border-border">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3">
          <img src={slMonogramWhite} alt="Second Line Clothing" className="h-12 sm:h-[72px] w-auto" />
        </Link>
        <ul className="flex items-center gap-3 sm:gap-8 text-[10px] sm:text-sm font-semibold tracking-wide sm:tracking-widest uppercase">
          <li className="relative"><details className="group"><summary className="cursor-pointer hover:text-primary transition-colors">Shop</summary><ul className="absolute left-0 top-full mt-3 w-64 p-4 space-y-4 bg-card border border-border shadow-xl"><li><Link to="/tha-trenches-collection" className="hover:text-primary">Tha Trenches Area Codes</Link></li><li><Link to="/" hash="shop" className="hover:text-primary">Baton Rouge Collection</Link></li><li><Link to="/" hash="new-orleans" className="hover:text-primary">New Orleans Inspired</Link></li><li><Link to="/extras" className="hover:text-primary">Extras</Link></li></ul></details></li>
          <li><Link to="/play/tha-trenches" className="hover:text-primary transition-colors">Play</Link></li>
          <li><Link to="/extras" className="hover:text-primary transition-colors">Extras</Link></li>
          <li><Link to="/" hash="about" className="hover:text-primary transition-colors">About</Link></li>
          <li><Link to="/" hash="contact" className="hover:text-primary transition-colors">Contact</Link></li>
          <li><Link to="/search" aria-label="Search products" className="hover:text-primary transition-colors flex"><Search className="h-5 w-5 sm:h-6 sm:w-6" /></Link></li>
          <li>
            <button onClick={openCart} aria-label={`Open cart${totalItems > 0 ? ` (${totalItems} items)` : ""}`} className="relative hover:text-primary transition-colors">
              <ShoppingCart className="h-6 w-6" />
              {totalItems > 0 && (
                <span className="absolute -top-2 -right-2 bg-primary text-primary-foreground text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">{totalItems}</span>
              )}
            </button>
          </li>
        </ul>
      </nav>
    </header>
  );
}
