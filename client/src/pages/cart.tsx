import { useState } from "react";
import { Link } from "wouter";
import Header from "@/components/layout/header";
import Footer from "@/components/layout/footer";
import CartItem from "@/components/cart/cart-item";
import CheckoutModal from "@/components/modals/checkout-modal";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { useCart } from "@/hooks/use-cart";
import { ShoppingBag, ArrowLeft } from "lucide-react";

export default function Cart() {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const { cartItems, summary, isLoading } = useCart();

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header onCartToggle={() => setIsCartOpen(!isCartOpen)} />
        <div className="container mx-auto px-4 py-8">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-200 rounded w-1/4 mb-8"></div>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2 space-y-4">
                {Array.from({ length: 3 }).map((_, i) => (
                  <div key={i} className="h-32 bg-gray-200 rounded"></div>
                ))}
              </div>
              <div className="h-80 bg-gray-200 rounded"></div>
            </div>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header onCartToggle={() => setIsCartOpen(!isCartOpen)} />
      
      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center gap-4 mb-8">
          <Link href="/">
            <Button variant="outline" size="sm" data-testid="button-back-to-shop">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Continue Shopping
            </Button>
          </Link>
          <h1 className="text-3xl font-bold text-ecommerce-secondary" data-testid="text-cart-title">
            Shopping Cart
          </h1>
        </div>

        {cartItems.length === 0 ? (
          <Card className="text-center p-12">
            <CardContent>
              <ShoppingBag className="w-16 h-16 text-ecommerce-muted mx-auto mb-4" />
              <h2 className="text-2xl font-bold text-ecommerce-secondary mb-2" data-testid="text-empty-cart">
                Your cart is empty
              </h2>
              <p className="text-ecommerce-muted mb-6" data-testid="text-empty-cart-description">
                Add some items to your cart to continue shopping.
              </p>
              <Link href="/">
                <Button className="bg-ecommerce-primary hover:bg-blue-600 text-white" data-testid="button-start-shopping">
                  Start Shopping
                </Button>
              </Link>
            </CardContent>
          </Card>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2">
              <Card>
                <CardHeader>
                  <CardTitle className="text-ecommerce-secondary" data-testid="text-cart-items-title">
                    Items ({summary.itemCount})
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {cartItems.map((item, index) => (
                    <div key={item.id}>
                      <CartItem item={item} />
                      {index < cartItems.length - 1 && <Separator className="my-4" />}
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>

            {/* Order Summary */}
            <div>
              <Card className="sticky top-4">
                <CardHeader>
                  <CardTitle className="text-ecommerce-secondary" data-testid="text-order-summary-title">
                    Order Summary
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex justify-between" data-testid="container-subtotal">
                    <span>Subtotal:</span>
                    <span data-testid="text-subtotal">${summary.subtotal}</span>
                  </div>
                  <div className="flex justify-between" data-testid="container-shipping">
                    <span>Shipping:</span>
                    <span data-testid="text-shipping">
                      {summary.shipping === 0 ? "Free" : `$${summary.shipping}`}
                    </span>
                  </div>
                  <div className="flex justify-between" data-testid="container-tax">
                    <span>Tax:</span>
                    <span data-testid="text-tax">${summary.tax}</span>
                  </div>
                  
                  <Separator />
                  
                  <div className="flex justify-between text-lg font-bold" data-testid="container-total">
                    <span>Total:</span>
                    <span className="text-ecommerce-primary" data-testid="text-total">
                      ${summary.total}
                    </span>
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

                  <Button
                    className="w-full bg-green-600 hover:bg-green-700 text-white"
                    size="lg"
                    onClick={() => setIsCheckoutOpen(true)}
                    data-testid="button-proceed-to-checkout"
                  >
                    <i className="fas fa-credit-card mr-2"></i>
                    Proceed to Checkout
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        )}
      </div>

      <Footer />
      
      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
      />
    </div>
  );
}
