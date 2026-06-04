import { useState, useMemo } from "react";
import { products } from "@/data/products";
import ProductCard from "./ProductCard";

export default function ProductsGrid() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  // Get unique categories
  const categories = useMemo(() => {
    const uniqueCategories = Array.from(new Set(products.map((p) => p.category)));
    return ["All", ...uniqueCategories];
  }, []);

  // Filter products
  const filteredProducts = useMemo(() => {
    if (!selectedCategory || selectedCategory === "All") {
      return products;
    }
    return products.filter((p) => p.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <section className="py-16 md:py-24">
      <div className="container">
        {/* Section Header */}
        <div className="mb-12 space-y-4">
          <h2 className="text-3xl md:text-4xl font-bold">COLLECTION</h2>
          <p className="text-sm text-muted-foreground max-w-lg">
            Curated pieces designed with geometric precision and uncompromising quality standards.
          </p>
        </div>

        {/* Category Filter */}
        <div className="mb-8 flex flex-wrap gap-2 border-b border-foreground pb-4">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category === "All" ? null : category)}
              className={`px-4 py-2 text-xs font-bold transition-all duration-150 ${
                (category === "All" && !selectedCategory) ||
                selectedCategory === category
                  ? "bg-foreground text-background"
                  : "border border-foreground text-foreground hover:bg-muted"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </div>

        {/* No Results */}
        {filteredProducts.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground">No products found in this category.</p>
          </div>
        )}
      </div>
    </section>
  );
}
