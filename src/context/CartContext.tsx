import {
  createContext,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";

import type { Food } from "@/types/food";

export interface CartItem {
  food: Food;
  quantity: number;
}

interface CartContextType {
  items: CartItem[];

  addItem: (food: Food, quantity?: number) => void;
  removeItem: (foodId: string) => void;
  increaseQuantity: (foodId: string) => void;
  decreaseQuantity: (foodId: string) => void;
  clearCart: () => void;

  itemCount: number;
  subtotal: number;
  deliveryFee: number;
  tax: number;
  total: number;
}

const CartContext = createContext<CartContextType | undefined>(
  undefined,
);

interface CartProviderProps {
  children: ReactNode;
}

export const CartProvider = ({
  children,
}: CartProviderProps) => {
  const [items, setItems] = useState<CartItem[]>([]);

  const addItem = (
    food: Food,
    quantity: number = 1,
  ) => {
    setItems((currentItems) => {
      const existingItem = currentItems.find(
        (item) => item.food.id === food.id,
      );

      if (existingItem) {
        return currentItems.map((item) =>
          item.food.id === food.id
            ? {
                ...item,
                quantity: item.quantity + quantity,
              }
            : item,
        );
      }

      return [
        ...currentItems,
        {
          food,
          quantity,
        },
      ];
    });
  };

  const removeItem = (foodId: string) => {
    setItems((currentItems) =>
      currentItems.filter(
        (item) => item.food.id !== foodId,
      ),
    );
  };

  const increaseQuantity = (foodId: string) => {
    setItems((currentItems) =>
      currentItems.map((item) =>
        item.food.id === foodId
          ? {
              ...item,
              quantity: item.quantity + 1,
            }
          : item,
      ),
    );
  };

  const decreaseQuantity = (foodId: string) => {
    setItems((currentItems) =>
      currentItems
        .map((item) =>
          item.food.id === foodId
            ? {
                ...item,
                quantity: item.quantity - 1,
              }
            : item,
        )
        .filter((item) => item.quantity > 0),
    );
  };

  const clearCart = () => {
    setItems([]);
  };

  const itemCount = useMemo(
    () =>
      items.reduce(
        (total, item) => total + item.quantity,
        0,
      ),
    [items],
  );

  const subtotal = useMemo(
    () =>
      items.reduce(
        (total, item) =>
          total + item.food.price * item.quantity,
        0,
      ),
    [items],
  );

  const deliveryFee = subtotal > 0 ? 40 : 0;

  const tax = subtotal * 0.05;

  const total = subtotal + deliveryFee + tax;

  const value: CartContextType = {
    items,
    addItem,
    removeItem,
    increaseQuantity,
    decreaseQuantity,
    clearCart,
    itemCount,
    subtotal,
    deliveryFee,
    tax,
    total,
  };

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error(
      "useCart must be used inside CartProvider",
    );
  }

  return context;
};