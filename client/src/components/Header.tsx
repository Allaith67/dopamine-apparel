import { ShoppingCart, Menu, X, User, LogOut } from "lucide-react";
import { useState } from "react";
import { useAuth } from "@/_core/hooks/useAuth";
import { getLoginUrl } from "@/const";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { user, logout, isAuthenticated } = useAuth();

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

          {/* Auth Buttons */}
          {isAuthenticated ? (
            <div className="flex items-center gap-3">
              <a href="/account" className="hover:text-accent transition-colors duration-150">
                <User size={20} />
              </a>
              <button
                onClick={() => logout()}
                className="hover:text-accent transition-colors duration-150"
              >
                <LogOut size={20} />
              </button>
            </div>
          ) : (
            <a
              href={getLoginUrl()}
              className="text-sm font-bold hover:text-accent transition-colors duration-150"
            >
              LOGIN
            </a>
          )}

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
          {isAuthenticated && (
            <>
              <a href="/account" className="block hover:text-accent transition-colors duration-150">
                MY ACCOUNT
              </a>
              <button
                onClick={() => logout()}
                className="block w-full text-left hover:text-accent transition-colors duration-150"
              >
                LOGOUT
              </button>
            </>
          )}
        </nav>
      )}
    </header>
  );
}
