import { useAuth } from "@/_core/hooks/useAuth";
import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import ProductsGrid from "@/components/ProductsGrid";
import Footer from "@/components/Footer";

/**
 * DOPAMINE APPAREL - Minimalist Brutalism Design
 * 
 * Design Philosophy:
 * - Stark black and white palette with gold accents for star ratings
 * - Geometric precision in layout and typography
 * - Snappy, responsive interactions (150-200ms animations)
 * - High contrast for accessibility and visual impact
 * - Hairline borders and minimal decoration
 */
export default function Home() {
  // The userAuth hooks provides authentication state
  // To implement login/logout functionality, simply call logout() or redirect to getLoginUrl()
  const { user, loading, error, isAuthenticated, logout } = useAuth();

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main>
        <HeroSection />
        <ProductsGrid />
      </main>
      <Footer />
    </div>
  );
}
