"use client";

import { createContext, useCallback, useContext, useMemo, useSyncExternalStore } from "react";

export interface CartItem {
  productId: string;
  variantId?: string;
  name: string;
  price: number;
  quantity: number;
  image?: string;
}

interface CartContextValue {
  items: CartItem[];
  addItem: (item: CartItem) => void;
  updateQuantity: (productId: string, quantity: number, variantId?: string) => void;
  removeItem: (productId: string, variantId?: string) => void;
  clearCart: () => void;
  totalItems: number;
  subtotal: number;
}

const STORAGE_KEY = "nextmart_cart_v1";
const EMPTY_CART: CartItem[] = [];

let memoryCart: CartItem[] = EMPTY_CART;
let hydratedFromStorage = false;
const listeners = new Set<() => void>();

function notifyListeners() {
  for (const listener of listeners) {
    listener();
  }
}

function readStorage(): CartItem[] {
  if (typeof window === "undefined") return EMPTY_CART;
  if (!hydratedFromStorage) {
    hydratedFromStorage = true;
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as unknown;
        if (Array.isArray(parsed)) {
          memoryCart = parsed;
        }
      }
    } catch {
      memoryCart = EMPTY_CART;
    }
  }
  return memoryCart;
}

function writeStorage(next: CartItem[]) {
  memoryCart = next;
  hydratedFromStorage = true;
  if (typeof window !== "undefined") {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage quota errors
    }
  }
  notifyListeners();
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  if (typeof window === "undefined") {
    return () => {
      listeners.delete(listener);
    };
  }
  const handleStorage = (e: StorageEvent) => {
    if (e.key === STORAGE_KEY) {
      hydratedFromStorage = false;
      readStorage();
      notifyListeners();
    }
  };
  window.addEventListener("storage", handleStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", handleStorage);
  };
}

function getSnapshot() {
  return readStorage();
}

function getServerSnapshot() {
  return EMPTY_CART;
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const items = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const addItem = useCallback((newItem: CartItem) => {
    const current = readStorage();
    const existing = current.find(
      (item) =>
        item.productId === newItem.productId &&
        item.variantId === newItem.variantId
    );
    const next = existing
      ? current.map((item) =>
          item.productId === newItem.productId &&
          item.variantId === newItem.variantId
            ? {
                ...item,
                quantity: item.quantity + newItem.quantity,
                image: item.image || newItem.image,
              }
            : item
        )
      : [...current, newItem];
    writeStorage(next);
  }, []);

  const updateQuantity = useCallback(
    (productId: string, quantity: number, variantId?: string) => {
      const current = readStorage();
      if (quantity <= 0) {
        writeStorage(
          current.filter(
            (item) =>
              !(item.productId === productId && item.variantId === variantId)
          )
        );
        return;
      }
      writeStorage(
        current.map((item) =>
          item.productId === productId && item.variantId === variantId
            ? { ...item, quantity }
            : item
        )
      );
    },
    []
  );

  const removeItem = useCallback((productId: string, variantId?: string) => {
    const current = readStorage();
    writeStorage(
      current.filter(
        (item) => !(item.productId === productId && item.variantId === variantId)
      )
    );
  }, []);

  const clearCart = useCallback(() => {
    writeStorage(EMPTY_CART);
  }, []);

  const value = useMemo<CartContextValue>(() => {
    const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
    const subtotal = items.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );
    return {
      items,
      addItem,
      updateQuantity,
      removeItem,
      clearCart,
      totalItems,
      subtotal,
    };
  }, [items, addItem, updateQuantity, removeItem, clearCart]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCartContext(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return ctx;
}
