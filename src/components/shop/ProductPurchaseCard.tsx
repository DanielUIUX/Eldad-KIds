"use client";

import Link from "next/link";
import {
  Check,
  Minus,
  Plus,
  ShoppingBag,
  Smartphone,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useCart } from "@/context/CartContext";
import { formatShopPrice, type ShopProduct } from "@/data/shop";
import styles from "@/app/shop/[slug]/ProductPage.module.css";

export function ProductPurchaseCard({ product }: { product: ShopProduct }) {
  const { addItem } = useCart();
  const [quantity, setQuantity] = useState(1);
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
    addItem(product.slug, quantity);
    setAdded(true);

    if (timeoutRef.current) {
      window.clearTimeout(timeoutRef.current);
    }

    timeoutRef.current = window.setTimeout(() => {
      setAdded(false);
    }, 1400);
  };

  return (
    <div className={styles.purchaseCard}>
      <div className={styles.purchaseTop}>
        <div>
          <span className={styles.demoLabel}>PRODUS DEMO</span>
          <div className={styles.price}>{formatShopPrice(product.price)}</div>
        </div>

        <span className={styles.localCartNote}>
          <Smartphone size={17} />
          Coș salvat în browser
        </span>
      </div>

      <p>
        Preț demonstrativ. Plata, livrarea și stocul real vor fi conectate în
        etapa de checkout/backend.
      </p>

      <div className={styles.quantityRow}>
        <span>Cantitate</span>
        <div className={styles.quantityControl}>
          <button
            type="button"
            onClick={() => setQuantity((value) => Math.max(1, value - 1))}
            aria-label="Scade cantitatea"
          >
            <Minus size={18} />
          </button>
          <strong aria-live="polite">{quantity}</strong>
          <button
            type="button"
            onClick={() => setQuantity((value) => Math.min(20, value + 1))}
            aria-label="Crește cantitatea"
          >
            <Plus size={18} />
          </button>
        </div>
      </div>

      <div className={styles.purchaseTotal}>
        <span>Total produse</span>
        <strong>{formatShopPrice(product.price * quantity)}</strong>
      </div>

      <button
        type="button"
        className={`${styles.addPrimary} ${
          added ? styles.addPrimarySuccess : ""
        }`}
        onClick={add}
        aria-live="polite"
      >
        {added ? <Check size={19} /> : <ShoppingBag size={19} />}
        {added ? "Adăugat în coș" : "Adaugă în coș"}
      </button>

      <Link href="/shop/cos" className={styles.viewCart}>
        Vezi coșul
      </Link>
    </div>
  );
}
