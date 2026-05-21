import { Mail, Instagram, Twitter } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-foreground bg-background">
      <div className="container py-12 md:py-16">
        {/* Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <div className="space-y-4">
            <h3 className="text-lg font-bold">DOPAMINE</h3>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Minimalist apparel designed with geometric precision and uncompromising quality.
            </p>
          </div>

          {/* Shop */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold tracking-widest">SHOP</h4>
            <ul className="space-y-2 text-xs text-muted-foreground">
              <li>
                <a href="#" className="hover:text-foreground transition-colors duration-150">
                  All Products
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-foreground transition-colors duration-150">
                  New Arrivals
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-foreground transition-colors duration-150">
                  Sale
                </a>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold tracking-widest">SUPPORT</h4>
            <ul className="space-y-2 text-xs text-muted-foreground">
              <li>
                <a href="#" className="hover:text-foreground transition-colors duration-150">
                  Contact
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-foreground transition-colors duration-150">
                  Shipping
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-foreground transition-colors duration-150">
                  Returns
                </a>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold tracking-widest">NEWSLETTER</h4>
            <div className="flex">
              <input
                type="email"
                placeholder="Email"
                className="flex-1 px-3 py-2 border border-foreground bg-background text-xs placeholder-muted-foreground focus:outline-none focus:ring-1 focus:ring-accent"
              />
              <button className="px-3 py-2 border border-l-0 border-foreground hover:bg-foreground hover:text-background transition-all duration-150">
                <Mail size={14} />
              </button>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-foreground mb-6" />

        {/* Bottom */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-muted-foreground">
          <p>&copy; 2024 Dopamine Apparel. All rights reserved.</p>

          {/* Social Links */}
          <div className="flex gap-4">
            <a href="#" className="hover:text-foreground transition-colors duration-150">
              <Instagram size={16} />
            </a>
            <a href="#" className="hover:text-foreground transition-colors duration-150">
              <Twitter size={16} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
