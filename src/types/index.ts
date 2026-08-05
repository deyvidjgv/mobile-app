export type CategoryId =
  | "burgers"
  | "pizza"
  | "tacos"
  | "chicken"
  | "sides"
  | "drinks"
  | "desserts";

export interface Category {
  id: CategoryId;
  label: string;
  emoji: string;
}

export interface Product {
  id: string;
  categoryId: CategoryId;
  name: string;
  description: string;
  price: number;
  emoji: string;
  rating: number;
  prepTimeMinutes: number;
  calories: number;
  spicy?: boolean;
  vegetarian?: boolean;
  tags?: string[];
}

export interface CartLine {
  product: Product;
  quantity: number;
  notes?: string;
}

export type OrderStatus =
  | "confirmed"
  | "preparing"
  | "on_the_way"
  | "delivered";

export interface Address {
  id: string;
  label: string;
  line1: string;
  line2?: string;
  isDefault?: boolean;
}

export interface PaymentMethod {
  id: string;
  label: string;
  brand: "visa" | "mastercard" | "cash";
  last4?: string;
}
