"use client";

import { Check, ShoppingBag } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useCart } from "@/context/CartContext";
import styles from "@/app/shop/ShopPage.module.css";

export function AddToCartButton({
  slug,
  compact = false,
}: {
  slug: string;
  compact?: boolean;
}) {
  const { addItem } = useCart();
  const [added, setAdded] = useState(false);
  const timeoutRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        window.clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  const add = () => {
    addItem(slug);
    setAdded(true);

    if (timeoutRef.current) {
      window.clearTimeout(timeoutRef.current);
    }

    timeoutRef.current = window.setTimeout(() => {
      setAdded(false);
    }, 1200);
  };

  return (
    <button
      type="button"
      className={`${styles.addButton} ${
        compact ? styles.addButtonCompact : ""
      } ${added ? styles.addButtonSuccess : ""}`}
      onClick={add}
      aria-label="Adaugă produsul în coș"
      aria-live="polite"
    >
      {added ? <Check size={18} /> : <ShoppingBag size={18} />}
      {added ? "Adăugat" : "Adaugă"}
    </button>
  );
}
