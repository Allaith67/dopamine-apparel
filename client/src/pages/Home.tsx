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
