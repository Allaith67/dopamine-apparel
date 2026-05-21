import { ShoppingCart, Menu, X } from "lucide-react";
import { useState } from "react";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="border-b border-foreground bg-background sticky top-0 z-50">
      <div className="container flex items-center justify-between py-4">
        {/* Logo */}
        <div className="text-2xl font-bold tracking-tight">
          DOPAMINE
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex gap-8 text-sm font-bold">
          <a href="#" className="hover:text-accent transition-colors duration-150">
            SHOP
          </a>
          <a href="#" className="hover:text-accent transition-colors duration-150">
            COLLECTIONS
          </a>
          <a href="#" className="hover:text-accent transition-colors duration-150">
            ABOUT
          </a>
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-4">
          <button className="hover:text-accent transition-colors duration-150">
            <ShoppingCart size={20} />
          </button>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <nav className="md:hidden border-t border-foreground py-4 px-4 space-y-3 text-sm font-bold">
          <a href="#" className="block hover:text-accent transition-colors duration-150">
            SHOP
          </a>
          <a href="#" className="block hover:text-accent transition-colors duration-150">
            COLLECTIONS
          </a>
          <a href="#" className="block hover:text-accent transition-colors duration-150">
            ABOUT
          </a>
        </nav>
      )}
    </header>
  );
}
