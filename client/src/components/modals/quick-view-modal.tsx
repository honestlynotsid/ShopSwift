import { useState } from "react";
import { Dialog, DialogContent, DialogHeader } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Product } from "@shared/schema";
import { useCart } from "@/hooks/use-cart";
import { Star, Heart, ShoppingCart, Minus, Plus, X } from "lucide-react";

interface QuickViewModalProps {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
}

export default function QuickViewModal({ product, isOpen, onClose }: QuickViewModalProps) {
  const [quantity, setQuantity] = useState(1);
  const { addToCart, isAddingToCart } = useCart();

  if (!product) return null;

  const handleAddToCart = () => {
    addToCart({ productId: product.id, quantity });
    onClose();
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
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl w-full max-h-[90vh] overflow-y-auto" data-testid="modal-quick-view">
        <DialogHeader className="flex flex-row items-center justify-between border-0 pb-0">
          <div></div>
          <Button
            variant="ghost"
            size="sm"
            onClick={onClose}
            className="h-8 w-8 p-0"
            data-testid="button-close-quick-view"
          >
            <X className="w-4 h-4" />
          </Button>
        </DialogHeader>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
          {/* Product Image */}
          <div className="relative" data-testid="container-quick-view-image">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-96 object-cover rounded-lg"
              data-testid="img-quick-view-product"
            />
            {product.badge && (
              <Badge 
                className="absolute top-4 left-4 bg-red-500 text-white"
                data-testid="badge-quick-view-discount"
              >
                {product.badge}
              </Badge>
            )}
            {product.isNew && (
              <Badge 
                className="absolute top-4 right-4 bg-green-500 text-white"
                data-testid="badge-quick-view-new"
              >
                New
              </Badge>
            )}
          </div>

          {/* Product Details */}
          <div className="space-y-4">
            <div>
              <h4 className="text-2xl font-bold text-ecommerce-secondary mb-3" data-testid="text-quick-view-title">
                {product.name}
              </h4>
              
              <div className="flex items-center gap-2 mb-3">
                <div className="flex" data-testid="rating-quick-view">
                  {renderStars(parseFloat(product.rating))}
                </div>
                <span className="text-sm text-ecommerce-muted" data-testid="text-quick-view-reviews">
                  ({product.reviewCount} reviews)
                </span>
              </div>

              <div className="flex items-center gap-3 mb-4">
                <span className="text-3xl font-bold text-ecommerce-primary" data-testid="text-quick-view-price">
                  ${product.price}
                </span>
                {product.originalPrice && (
                  <span className="text-xl text-ecommerce-muted line-through" data-testid="text-quick-view-original-price">
                    ${product.originalPrice}
                  </span>
                )}
              </div>
            </div>

            <div>
              <p className="text-ecommerce-muted leading-relaxed" data-testid="text-quick-view-description">
                {product.description}
              </p>
            </div>

            <div>
              <label className="block text-sm font-medium text-ecommerce-secondary mb-2">
                Quantity:
              </label>
              <div className="flex items-center gap-2 mb-4">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  disabled={quantity <= 1}
                  className="h-10 w-10 p-0"
                  data-testid="button-quick-view-decrease-quantity"
                >
                  <Minus className="w-4 h-4" />
                </Button>
                <span className="px-4 py-2 border rounded-md min-w-[60px] text-center" data-testid="text-quick-view-quantity">
                  {quantity}
                </span>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setQuantity(quantity + 1)}
                  className="h-10 w-10 p-0"
                  data-testid="button-quick-view-increase-quantity"
                >
                  <Plus className="w-4 h-4" />
                </Button>
              </div>
            </div>

            <div className="space-y-2">
              <Button
                className="w-full bg-ecommerce-primary hover:bg-blue-600 text-white"
                size="lg"
                onClick={handleAddToCart}
                disabled={isAddingToCart || !product.inStock}
                data-testid="button-quick-view-add-to-cart"
              >
                <ShoppingCart className="w-5 h-5 mr-2" />
                {isAddingToCart ? "Adding..." : "Add to Cart"}
              </Button>
              
              <Button
                variant="outline"
                className="w-full"
                size="lg"
                data-testid="button-quick-view-add-to-wishlist"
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
      </DialogContent>
    </Dialog>
  );
}
