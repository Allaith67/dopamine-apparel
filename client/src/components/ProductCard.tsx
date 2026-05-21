import { Star } from "lucide-react";
import { Product } from "@/data/products";

interface ProductCardProps {
  product: Product;
  index: number;
}

export default function ProductCard({ product, index }: ProductCardProps) {
  return (
    <div
      className="product-card group"
      style={{
        animation: `stagger-in 0.6s ease-out forwards`,
        animationDelay: `${index * 50}ms`,
      }}
    >
      <div className="relative overflow-hidden border border-foreground bg-background">
        {/* Product Image */}
        <div className="relative aspect-[3/4] overflow-hidden">
          <img
            src={product.image}
            alt={product.name}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />

          {/* Discount Badge */}
          {product.originalPrice && (
            <div className="absolute top-4 right-4 bg-foreground text-background px-3 py-1 text-xs font-bold">
              -{Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}%
            </div>
          )}
        </div>

        {/* Product Info */}
        <div className="p-4 border-t border-foreground">
          {/* Name */}
          <h3 className="text-sm font-bold leading-tight mb-2 line-clamp-2">
            {product.name}
          </h3>

          {/* Price */}
          <div className="flex items-baseline gap-2 mb-3">
            <span className="text-lg font-bold">${product.price.toFixed(2)}</span>
            {product.originalPrice && (
              <span className="text-xs line-through text-muted-foreground">
                ${product.originalPrice.toFixed(2)}
              </span>
            )}
          </div>

          {/* Rating */}
          <div className="flex items-center gap-2">
            <div className="flex gap-0.5">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  size={14}
                  className={`${
                    i < Math.floor(product.rating)
                      ? "fill-accent text-accent"
                      : i < product.rating
                        ? "fill-accent text-accent opacity-50"
                        : "text-muted-foreground"
                  }`}
                />
              ))}
            </div>
            <span className="text-xs text-muted-foreground">
              ({product.reviewCount})
            </span>
          </div>

          {/* Colors */}
          <div className="mt-3 flex gap-1">
            {product.colors.slice(0, 3).map((color) => (
              <div
                key={color}
                className="w-4 h-4 border border-foreground rounded-full"
                title={color}
                style={{
                  backgroundColor:
                    color === "Black"
                      ? "#000000"
                      : color === "White"
                        ? "#FFFFFF"
                        : color === "Cream"
                          ? "#F5E6D3"
                          : color === "Charcoal"
                            ? "#36454F"
                            : color === "Grey"
                              ? "#808080"
                              : color === "Navy"
                                ? "#000080"
                                : color === "Khaki"
                                  ? "#C3B091"
                                  : "#CCCCCC",
                }}
              />
            ))}
          </div>

          {/* Add to Cart Button */}
          <button className="w-full mt-4 py-2 border border-foreground text-foreground font-bold text-sm transition-all duration-150 hover:bg-foreground hover:text-background active:scale-95">
            ADD TO CART
          </button>
        </div>
      </div>
    </div>
  );
}
