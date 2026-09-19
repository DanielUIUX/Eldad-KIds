"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { shopProducts, type ShopProduct } from "@/data/shop";

type CartLine = {
  slug: string;
  quantity: number;
};

export type CartItem = {
  product: ShopProduct;
  quantity: number;
};

type CartContextValue = {
  items: CartItem[];
  count: number;
  subtotal: number;
  ready: boolean;
  drawerOpen: boolean;
  lastAddedProduct: ShopProduct | null;
  toastVisible: boolean;
  addItem: (slug: string, quantity?: number) => void;
  updateQuantity: (slug: string, quantity: number) => void;
  removeItem: (slug: string) => void;
  clearCart: () => void;
  openCart: () => void;
  closeCart: () => void;
};

const CartContext = createContext<CartContextValue | null>(null);
const STORAGE_KEY = "eldad-kids-shop-cart-v1";

function normalizeLines(value: unknown): CartLine[] {
  if (!Array.isArray(value)) return [];

  return value.flatMap((line) => {
    if (
      !line ||
      typeof line !== "object" ||
      typeof (line as CartLine).slug !== "string" ||
      typeof (line as CartLine).quantity !== "number"
    ) {
      return [];
    }

    const quantity = Math.max(
      1,
      Math.min(20, Math.floor((line as CartLine).quantity)),
    );

    const exists = shopProducts.some(
      (product) => product.slug === (line as CartLine).slug,
    );

    return exists
      ? [{ slug: (line as CartLine).slug, quantity }]
      : [];
  });
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]);
  const [ready, setReady] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [lastAddedProduct, setLastAddedProduct] =
    useState<ShopProduct | null>(null);
  const [toastVisible, setToastVisible] = useState(false);
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);

      if (raw) {
        setLines(normalizeLines(JSON.parse(raw)));
      }
    } catch {
      // Storage problems should never block the shop UI.
    } finally {
      setReady(true);
    }

    return () => {
      if (toastTimer.current) {
        clearTimeout(toastTimer.current);
      }
    };
  }, []);

  useEffect(() => {
    if (!ready) return;

    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(lines));
    } catch {
      // Keep the in-memory cart functional when storage is unavailable.
    }
  }, [lines, ready]);

  const items = useMemo<CartItem[]>(
    () =>
      lines.flatMap((line) => {
        const product = shopProducts.find(
          (candidate) => candidate.slug === line.slug,
        );

        return product ? [{ product, quantity: line.quantity }] : [];
      }),
    [lines],
  );

  const count = useMemo(
    () => items.reduce((total, item) => total + item.quantity, 0),
    [items],
  );

  const subtotal = useMemo(
    () =>
      items.reduce(
        (total, item) => total + item.product.price * item.quantity,
        0,
      ),
    [items],
  );

  const openCart = useCallback(() => setDrawerOpen(true), []);
  const closeCart = useCallback(() => setDrawerOpen(false), []);

  const showAddedFeedback = useCallback((product: ShopProduct) => {
    setLastAddedProduct(product);
    setToastVisible(true);
    setDrawerOpen(true);

    if (toastTimer.current) {
      clearTimeout(toastTimer.current);
    }

    toastTimer.current = setTimeout(() => {
      setToastVisible(false);
    }, 2400);
  }, []);

  const addItem = useCallback(
    (slug: string, quantity = 1) => {
      const product = shopProducts.find(
        (candidate) => candidate.slug === slug,
      );
      if (!product) return;

      const safeQuantity = Math.max(
        1,
        Math.min(20, Math.floor(quantity)),
      );

      setLines((current) => {
        const existing = current.find((line) => line.slug === slug);

        if (existing) {
          return current.map((line) =>
            line.slug === slug
              ? {
                  ...line,
                  quantity: Math.min(
                    20,
                    line.quantity + safeQuantity,
                  ),
                }
              : line,
          );
        }

        return [...current, { slug, quantity: safeQuantity }];
      });

      showAddedFeedback(product);
    },
    [showAddedFeedback],
  );

  const updateQuantity = useCallback((slug: string, quantity: number) => {
    if (quantity <= 0) {
      setLines((current) =>
        current.filter((line) => line.slug !== slug),
      );
      return;
    }

    setLines((current) =>
      current.map((line) =>
        line.slug === slug
          ? {
              ...line,
              quantity: Math.min(20, Math.floor(quantity)),
            }
          : line,
      ),
    );
  }, []);

  const removeItem = useCallback((slug: string) => {
    setLines((current) =>
      current.filter((line) => line.slug !== slug),
    );
  }, []);

  const clearCart = useCallback(() => setLines([]), []);

  return (
    <CartContext.Provider
      value={{
        items,
        count,
        subtotal,
        ready,
        drawerOpen,
        lastAddedProduct,
        toastVisible,
        addItem,
        updateQuantity,
        removeItem,
        clearCart,
        openCart,
        closeCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error("useCart must be used inside CartProvider");
  }

  return context;
}
