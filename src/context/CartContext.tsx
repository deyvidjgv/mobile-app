import React, {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from "react";
import { CartLine, Product } from "@/types";
import { computeOrderTotals, countCartItems } from "@/utils/support";

interface CartContextValue {
  lines: CartLine[];
  addToCart: (product: Product, quantity?: number, notes?: string) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  itemCount: number;
  totals: ReturnType<typeof computeOrderTotals>;
}

const CartContext = createContext<CartContextValue | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]);

  const addToCart = useCallback(
    (product: Product, quantity = 1, notes?: string) => {
      setLines((prev) => {
        const existing = prev.find((line) => line.product.id === product.id);
        if (existing) {
          return prev.map((line) =>
            line.product.id === product.id
              ? { ...line, quantity: line.quantity + quantity, notes: notes ?? line.notes }
              : line
          );
        }
        return [...prev, { product, quantity, notes }];
      });
    },
    []
  );

  const removeFromCart = useCallback((productId: string) => {
    setLines((prev) => prev.filter((line) => line.product.id !== productId));
  }, []);

  const updateQuantity = useCallback((productId: string, quantity: number) => {
    setLines((prev) => {
      if (quantity <= 0) {
        return prev.filter((line) => line.product.id !== productId);
      }
      return prev.map((line) =>
        line.product.id === productId ? { ...line, quantity } : line
      );
    });
  }, []);

  const clearCart = useCallback(() => setLines([]), []);

  const itemCount = useMemo(() => countCartItems(lines), [lines]);
  const totals = useMemo(() => computeOrderTotals(lines), [lines]);

  const value = useMemo(
    () => ({
      lines,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      itemCount,
      totals,
    }),
    [lines, addToCart, removeFromCart, updateQuantity, clearCart, itemCount, totals]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within a CartProvider");
  return ctx;
}
