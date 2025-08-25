import { useParams } from "wouter";
import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Product } from "@shared/schema";
import Header from "@/components/layout/header";
import Footer from "@/components/layout/footer";
import CartSidebar from "@/components/cart/cart-sidebar";
import CheckoutModal from "@/components/modals/checkout-modal";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Star, Heart, ShoppingCart, Minus, Plus } from "lucide-react";
import { useCart } from "@/hooks/use-cart";

export default function ProductDetail() {
  const { id } = useParams();
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [quantity, setQuantity] = useState(1);
  const { addToCart, isAddingToCart } = useCart();

  const { data: product, isLoading, error } = useQuery<Product>({
    queryKey: ["/api/products", id],
    enabled: !!id,
  });

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header onCartToggle={() => setIsCartOpen(!isCartOpen)} />
        <div className="container mx-auto px-4 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <Skeleton className="h-96 w-full rounded-lg" />
            <div className="space-y-4">
              <Skeleton className="h-8 w-3/4" />
              <Skeleton className="h-4 w-1/2" />
              <Skeleton className="h-6 w-1/3" />
              <Skeleton className="h-20 w-full" />
              <Skeleton className="h-10 w-32" />
              <Skeleton className="h-12 w-full" />
            </div>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header onCartToggle={() => setIsCartOpen(!isCartOpen)} />
        <div className="container mx-auto px-4 py-8">
          <Card className="text-center p-8">
            <h1 className="text-2xl font-bold text-ecommerce-secondary mb-4" data-testid="text-product-not-found">
              Product Not Found
            </h1>
            <p className="text-ecommerce-muted" data-testid="text-product-error">
              The product you're looking for doesn't exist.
            </p>
          </Card>
        </div>
        <Footer />
      </div>
    );
  }

  const handleAddToCart = () => {
    addToCart({ productId: product.id, quantity });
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

  return (
    <div className="min-h-screen bg-gray-50">
      <Header onCartToggle={() => setIsCartOpen(!isCartOpen)} />
      
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Product Image */}
          <div className="relative" data-testid="container-product-image">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-96 object-cover rounded-lg shadow-lg"
              data-testid="img-product-main"
            />
            {product.badge && (
              <Badge 
                className="absolute top-4 left-4 bg-red-500 text-white"
                data-testid="badge-product-discount"
              >
                {product.badge}
              </Badge>
            )}
            {product.isNew && (
              <Badge 
                className="absolute top-4 right-4 bg-green-500 text-white"
                data-testid="badge-product-new"
              >
                New
              </Badge>
            )}
          </div>

          {/* Product Details */}
          <div className="space-y-6">
            <div>
              <h1 className="text-3xl font-bold text-ecommerce-secondary mb-2" data-testid="text-product-name">
                {product.name}
              </h1>
              
              <div className="flex items-center gap-2 mb-4">
                <div className="flex" data-testid="container-product-rating">
                  {renderStars(parseFloat(product.rating))}
                </div>
                <span className="text-sm text-ecommerce-muted" data-testid="text-product-reviews">
                  ({product.reviewCount} reviews)
                </span>
              </div>

              <div className="flex items-center gap-3 mb-6">
                <span className="text-3xl font-bold text-ecommerce-primary" data-testid="text-product-price">
                  ${product.price}
                </span>
                {product.originalPrice && (
                  <span className="text-xl text-ecommerce-muted line-through" data-testid="text-product-original-price">
                    ${product.originalPrice}
                  </span>
                )}
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-ecommerce-secondary mb-2">Description</h3>
              <p className="text-ecommerce-muted leading-relaxed" data-testid="text-product-description">
                {product.description}
              </p>
            </div>

            <div>
              <label className="block text-sm font-medium text-ecommerce-secondary mb-2">
                Quantity:
              </label>
              <div className="flex items-center gap-2 mb-6">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  disabled={quantity <= 1}
                  data-testid="button-decrease-quantity"
                >
                  <Minus className="w-4 h-4" />
                </Button>
                <span className="px-4 py-2 border rounded-md min-w-[60px] text-center" data-testid="text-product-quantity">
                  {quantity}
                </span>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setQuantity(quantity + 1)}
                  data-testid="button-increase-quantity"
                >
                  <Plus className="w-4 h-4" />
                </Button>
              </div>
            </div>

            <div className="space-y-3">
              <Button
                className="w-full bg-ecommerce-primary hover:bg-blue-600 text-white"
                size="lg"
                onClick={handleAddToCart}
                disabled={isAddingToCart || !product.inStock}
                data-testid="button-add-to-cart"
              >
                <ShoppingCart className="w-5 h-5 mr-2" />
                {isAddingToCart ? "Adding..." : "Add to Cart"}
              </Button>
              
              <Button
                variant="outline"
                className="w-full"
                size="lg"
                data-testid="button-add-to-wishlist"
              >
                <Heart className="w-5 h-5 mr-2" />
                Add to Wishlist
              </Button>
            </div>

            <div className="space-y-2 pt-4 border-t">
              <div className="flex items-center gap-2 text-green-600">
                <i className="fas fa-shield-alt"></i>
                <span className="text-sm">Secure SSL encryption</span>
              </div>
              <div className="flex items-center gap-2 text-green-600">
                <i className="fas fa-truck"></i>
                <span className="text-sm">Free shipping over $50</span>
              </div>
              <div className="flex items-center gap-2 text-green-600">
                <i className="fas fa-undo-alt"></i>
                <span className="text-sm">30-day return policy</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
      
      <CartSidebar 
        isOpen={isCartOpen} 
        onClose={() => setIsCartOpen(false)}
        onCheckout={() => {
          setIsCartOpen(false);
          setIsCheckoutOpen(true);
        }}
      />
      
      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
      />
    </div>
  );
}
