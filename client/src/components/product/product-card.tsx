import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Product } from "@shared/schema";
import { useCart } from "@/hooks/use-cart";
import { Star, Heart, ShoppingCart, Eye } from "lucide-react";

interface ProductCardProps {
  product: Product;
  viewMode: "grid" | "list";
  onQuickView: () => void;
}

export default function ProductCard({ product, viewMode, onQuickView }: ProductCardProps) {
  const { addToCart, isAddingToCart } = useCart();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart({ productId: product.id, quantity: 1 });
  };

  const handleQuickView = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    onQuickView();
  };

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }).map((_, i) => (
      <Star
        key={i}
        className={`w-4 h-4 ${
          i < Math.floor(rating) ? "fill-yellow-400 text-yellow-400" : "text-gray-300"
        }`}
      />
    ));
  };

  if (viewMode === "list") {
    return (
      <Card className="border-0 shadow-sm hover:shadow-md transition-all duration-300" data-testid={`card-product-${product.id}`}>
        <CardContent className="p-4">
          <div className="flex gap-4">
            <div className="relative w-32 h-32 flex-shrink-0">
              <Link href={`/product/${product.id}`}>
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover rounded-lg"
                  data-testid={`img-product-${product.id}`}
                />
              </Link>
              {product.badge && (
                <Badge className="absolute top-2 right-2 bg-red-500 text-white text-xs" data-testid={`badge-discount-${product.id}`}>
                  {product.badge}
                </Badge>
              )}
              {product.isNew && (
                <Badge className="absolute top-2 left-2 bg-green-500 text-white text-xs" data-testid={`badge-new-${product.id}`}>
                  New
                </Badge>
              )}
            </div>
            
            <div className="flex-1 flex flex-col justify-between">
              <div>
                <Link href={`/product/${product.id}`}>
                  <h6 className="font-semibold text-ecommerce-secondary hover:text-ecommerce-primary transition-colors mb-2" data-testid={`text-product-name-${product.id}`}>
                    {product.name}
                  </h6>
                </Link>
                
                <div className="flex items-center gap-2 mb-2">
                  <div className="flex" data-testid={`rating-${product.id}`}>
                    {renderStars(parseFloat(product.rating))}
                  </div>
                  <span className="text-sm text-ecommerce-muted" data-testid={`text-reviews-${product.id}`}>
                    ({product.reviewCount})
                  </span>
                </div>
                
                <p className="text-sm text-ecommerce-muted mb-3 line-clamp-2" data-testid={`text-description-${product.id}`}>
                  {product.description}
                </p>
              </div>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="text-lg font-semibold text-ecommerce-primary" data-testid={`text-price-${product.id}`}>
                    ${product.price}
                  </span>
                  {product.originalPrice && (
                    <span className="text-sm text-ecommerce-muted line-through" data-testid={`text-original-price-${product.id}`}>
                      ${product.originalPrice}
                    </span>
                  )}
                </div>
                
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" onClick={handleQuickView} data-testid={`button-quick-view-${product.id}`}>
                    <Eye className="w-4 h-4" />
                  </Button>
                  <Button variant="outline" size="sm" data-testid={`button-wishlist-${product.id}`}>
                    <Heart className="w-4 h-4" />
                  </Button>
                  <Button
                    className="bg-ecommerce-primary hover:bg-blue-600 text-white"
                    size="sm"
                    onClick={handleAddToCart}
                    disabled={isAddingToCart || !product.inStock}
                    data-testid={`button-add-to-cart-${product.id}`}
                  >
                    <ShoppingCart className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="border-0 shadow-sm product-card h-full group" data-testid={`card-product-${product.id}`}>
      <div className="relative overflow-hidden">
        <Link href={`/product/${product.id}`}>
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-105"
            data-testid={`img-product-${product.id}`}
          />
        </Link>
        
        {/* Badges */}
        <div className="absolute top-3 left-3 right-3 flex justify-between">
          <div>
            {product.isNew && (
              <Badge className="bg-green-500 text-white" data-testid={`badge-new-${product.id}`}>
                New
              </Badge>
            )}
            {product.badge && !product.isNew && (
              <Badge className="bg-red-500 text-white" data-testid={`badge-discount-${product.id}`}>
                {product.badge}
              </Badge>
            )}
          </div>
          <Button
            variant="outline"
            size="sm"
            className="rounded-full w-8 h-8 p-0 bg-white/80 backdrop-blur-sm"
            data-testid={`button-wishlist-${product.id}`}
          >
            <Heart className="w-4 h-4" />
          </Button>
        </div>
      </div>

      <CardContent className="p-4 flex flex-col h-full">
        <Link href={`/product/${product.id}`}>
          <h6 className="font-semibold text-ecommerce-secondary hover:text-ecommerce-primary transition-colors mb-2 line-clamp-2" data-testid={`text-product-name-${product.id}`}>
            {product.name}
          </h6>
        </Link>
        
        <div className="flex items-center gap-2 mb-2">
          <div className="flex" data-testid={`rating-${product.id}`}>
            {renderStars(parseFloat(product.rating))}
          </div>
          <span className="text-sm text-ecommerce-muted" data-testid={`text-reviews-${product.id}`}>
            ({product.reviewCount})
          </span>
        </div>
        
        <div className="flex items-center gap-2 mb-4">
          <span className="text-lg font-semibold text-ecommerce-primary" data-testid={`text-price-${product.id}`}>
            ${product.price}
          </span>
          {product.originalPrice && (
            <span className="text-sm text-ecommerce-muted line-through" data-testid={`text-original-price-${product.id}`}>
              ${product.originalPrice}
            </span>
          )}
        </div>
        
        <div className="mt-auto space-y-2">
          <Button
            className="w-full bg-ecommerce-primary hover:bg-blue-600 text-white"
            onClick={handleAddToCart}
            disabled={isAddingToCart || !product.inStock}
            data-testid={`button-add-to-cart-${product.id}`}
          >
            <ShoppingCart className="w-4 h-4 mr-2" />
            {isAddingToCart ? "Adding..." : "Add to Cart"}
          </Button>
          <Button
            variant="outline"
            className="w-full"
            size="sm"
            onClick={handleQuickView}
            data-testid={`button-quick-view-${product.id}`}
          >
            Quick View
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
