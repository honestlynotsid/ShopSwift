import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { ScrollArea } from "@/components/ui/scroll-area";
import CartItem from "./cart-item";
import { useCart } from "@/hooks/use-cart";
import { X, ShoppingBag } from "lucide-react";

interface CartSidebarProps {
  isOpen: boolean;
  onClose: () => void;
  onCheckout: () => void;
}

export default function CartSidebar({ isOpen, onClose, onCheckout }: CartSidebarProps) {
  const { cartItems, summary, isLoading } = useCart();

  return (
    <>
      {/* Overlay */}
      <div
        className={`fixed inset-0 bg-black/50 z-40 transition-opacity duration-300 ${
          isOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
        onClick={onClose}
        data-testid="overlay-cart"
      />

      {/* Sidebar */}
      <div
        className={`fixed top-0 right-0 h-full w-full max-w-md bg-white shadow-2xl z-50 transform transition-transform duration-300 ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
        data-testid="sidebar-cart"
      >
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b">
            <h2 className="text-lg font-semibold text-ecommerce-secondary" data-testid="text-cart-title">
              Shopping Cart
            </h2>
            <Button variant="ghost" size="sm" onClick={onClose} data-testid="button-close-cart">
              <X className="w-5 h-5" />
            </Button>
          </div>

          {/* Content */}
          {isLoading ? (
            <div className="flex-1 flex items-center justify-center">
              <div className="loading-spinner"></div>
            </div>
          ) : cartItems.length === 0 ? (
            <div className="flex-1 flex flex-col items-center justify-center p-8 text-center">
              <ShoppingBag className="w-16 h-16 text-ecommerce-muted mb-4" />
              <h3 className="text-lg font-semibold text-ecommerce-secondary mb-2" data-testid="text-empty-cart">
                Your cart is empty
              </h3>
              <p className="text-ecommerce-muted mb-6" data-testid="text-empty-cart-description">
                Add some products to get started!
              </p>
              <Button onClick={onClose} className="bg-ecommerce-primary hover:bg-blue-600 text-white" data-testid="button-continue-shopping">
                Continue Shopping
              </Button>
            </div>
          ) : (
            <>
              {/* Items */}
              <ScrollArea className="flex-1 p-4">
                <div className="space-y-4">
                  {cartItems.map((item, index) => (
                    <div key={item.id}>
                      <CartItem item={item} />
                      {index < cartItems.length - 1 && <Separator className="my-4" />}
                    </div>
                  ))}
                </div>
              </ScrollArea>

              {/* Summary */}
              <div className="border-t p-4 space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between text-sm" data-testid="container-cart-subtotal">
                    <span>Subtotal:</span>
                    <span data-testid="text-cart-subtotal">${summary.subtotal}</span>
                  </div>
                  <div className="flex justify-between text-sm" data-testid="container-cart-shipping">
                    <span>Shipping:</span>
                    <span data-testid="text-cart-shipping">
                      {summary.shipping === 0 ? "Free" : `$${summary.shipping}`}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm" data-testid="container-cart-tax">
                    <span>Tax:</span>
                    <span data-testid="text-cart-tax">${summary.tax}</span>
                  </div>
                  
                  <Separator />
                  
                  <div className="flex justify-between font-semibold text-lg" data-testid="container-cart-total">
                    <span>Total:</span>
                    <span className="text-ecommerce-primary" data-testid="text-cart-total">
                      ${summary.total}
                    </span>
                  </div>
                </div>

                <div className="space-y-2 text-sm text-green-600">
                  <div className="flex items-center gap-2">
                    <i className="fas fa-shield-alt"></i>
                    <span>Secure SSL encryption</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <i className="fas fa-truck"></i>
                    <span>Free shipping over $50</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <i className="fas fa-undo-alt"></i>
                    <span>30-day return policy</span>
                  </div>
                </div>

                <div className="space-y-2">
                  <Button
                    className="w-full bg-green-600 hover:bg-green-700 text-white"
                    size="lg"
                    onClick={onCheckout}
                    data-testid="button-checkout"
                  >
                    <i className="fas fa-credit-card mr-2"></i>
                    Checkout
                  </Button>
                  <Button
                    variant="outline"
                    className="w-full"
                    onClick={onClose}
                    data-testid="button-view-cart"
                  >
                    View Cart
                  </Button>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </>
  );
}
