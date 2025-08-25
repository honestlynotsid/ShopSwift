import { Product, CartItem } from "@shared/schema";

export interface CartItemWithProduct extends CartItem {
  product: Product;
}

export interface CartSummary {
  subtotal: number;
  shipping: number;
  tax: number;
  total: number;
  itemCount: number;
}

export interface FilterOptions {
  category: string;
  priceRange: string;
  rating: string;
  search: string;
}

export interface SortOption {
  value: string;
  label: string;
}

export interface CheckoutFormData {
  customerEmail: string;
  customerName: string;
  firstName: string;
  lastName: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  zipCode: string;
  cardNumber: string;
  expiry: string;
  cvv: string;
  cardholderName: string;
}
