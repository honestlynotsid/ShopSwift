import { Button } from "@/components/ui/button";
import { CartItemWithProduct } from "@/lib/types";
import { useCart } from "@/hooks/use-cart";
import { Minus, Plus, Trash2 } from "lucide-react";

interface CartItemProps {
  item: CartItemWithProduct;
}

export default function CartItem({ item }: CartItemProps) {
  const { updateQuantity, removeItem, isUpdatingQuantity, isRemovingItem } = useCart();

  const handleQuantityChange = (newQuantity: number) => {
    if (newQuantity <= 0) {
      removeItem(item.id);
    } else {
      updateQuantity({ itemId: item.id, quantity: newQuantity });
    }
  };

  const handleRemove = () => {
    removeItem(item.id);
  };

  const itemTotal = (parseFloat(item.product.price) * item.quantity).toFixed(2);

  return (
    <div className="flex items-start gap-3" data-testid={`cart-item-${item.id}`}>
      <img
        src={item.product.image}
        alt={item.product.name}
        className="w-16 h-16 object-cover rounded-lg flex-shrink-0"
        data-testid={`img-cart-item-${item.id}`}
      />
      
      <div className="flex-1 min-w-0">
        <h6 className="font-medium text-ecommerce-secondary line-clamp-2 mb-1" data-testid={`text-cart-item-name-${item.id}`}>
          {item.product.name}
        </h6>
        
        <div className="flex items-center gap-2 mb-2">
          <div className="flex items-center border rounded-md">
            <Button
              variant="ghost"
              size="sm"
              className="h-8 w-8 p-0"
              onClick={() => handleQuantityChange(item.quantity - 1)}
              disabled={isUpdatingQuantity || item.quantity <= 1}
              data-testid={`button-decrease-${item.id}`}
            >
              <Minus className="w-3 h-3" />
            </Button>
            <span className="px-3 py-1 text-sm min-w-[40px] text-center" data-testid={`text-quantity-${item.id}`}>
              {item.quantity}
            </span>
            <Button
              variant="ghost"
              size="sm"
              className="h-8 w-8 p-0"
              onClick={() => handleQuantityChange(item.quantity + 1)}
              disabled={isUpdatingQuantity}
              data-testid={`button-increase-${item.id}`}
            >
              <Plus className="w-3 h-3" />
            </Button>
          </div>
        </div>

        <div className="flex items-center justify-between">
          <span className="font-semibold text-ecommerce-primary" data-testid={`text-cart-item-total-${item.id}`}>
            ${itemTotal}
          </span>
          <Button
            variant="ghost"
            size="sm"
            className="text-red-500 hover:text-red-700 h-8 w-8 p-0"
            onClick={handleRemove}
            disabled={isRemovingItem}
            data-testid={`button-remove-${item.id}`}
          >
            <Trash2 className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}
