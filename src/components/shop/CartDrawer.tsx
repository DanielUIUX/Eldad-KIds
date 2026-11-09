"use client";

import Link from "next/link";
import {
  ArrowRight,
  Check,
  Minus,
  Plus,
  Save,
  ShoppingBag,
  Trash2,
  X,
} from "lucide-react";
import { useEffect, useRef } from "react";
import { useCart } from "@/context/CartContext";
import { formatShopPrice } from "@/data/shop";
import styles from "./CartDrawer.module.css";

const focusableSelector =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

export function CartDrawer() {
  const {
    items,
    count,
    subtotal,
    drawerOpen,
    lastAddedProduct,
    toastVisible,
    updateQuantity,
    removeItem,
    closeCart,
  } = useCart();

  const drawerRef = useRef<HTMLElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!drawerOpen) return;

    const previouslyFocused =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    requestAnimationFrame(() => {
      closeButtonRef.current?.focus();
    });

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeCart();
        return;
      }

      if (event.key !== "Tab" || !drawerRef.current) return;

      const focusable = Array.from(
        drawerRef.current.querySelectorAll<HTMLElement>(
          focusableSelector,
        ),
      ).filter(
        (element) =>
          !element.hasAttribute("disabled") &&
          element.getAttribute("aria-hidden") !== "true",
      );

      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (
        !event.shiftKey &&
        document.activeElement === last
      ) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);

      requestAnimationFrame(() => {
        previouslyFocused?.focus();
      });
    };
  }, [drawerOpen, closeCart]);

  const itemLabel =
    count === 1 ? "1 produs" : `${count} produse`;

  return (
    <>
      <div
        className={`${styles.toast} ${
          toastVisible && lastAddedProduct
            ? styles.toastVisible
            : ""
        }`}
        role="status"
        aria-live="polite"
        aria-hidden={!toastVisible}
      >
        {lastAddedProduct && (
          <span className={styles.toastMedia}>
            <img src={lastAddedProduct.image} alt="" />
            <span className={styles.toastCheck}>
              <Check size={15} />
            </span>
          </span>
        )}

        <span className={styles.toastCopy}>
          <strong>Adăugat în coș</strong>
          <small>{lastAddedProduct?.name ?? ""}</small>
        </span>

        <span className={styles.toastProgress} aria-hidden="true" />
      </div>

      <button
        type="button"
        className={`${styles.backdrop} ${
          drawerOpen ? styles.backdropOpen : ""
        }`}
        onClick={closeCart}
        aria-label="Închide coșul"
        tabIndex={-1}
      />

      <aside
        ref={drawerRef}
        className={`${styles.drawer} ${
          drawerOpen ? styles.drawerOpen : ""
        }`}
        aria-hidden={!drawerOpen}
        aria-label="Coș Shop Kids"
        role="dialog"
        aria-modal="true"
      >
        <div className={styles.header}>
          <div>
            <span className={styles.eyebrow}>SHOP KIDS</span>

            <div className={styles.titleRow}>
              <h2>Coșul tău</h2>
              <span className={styles.countBadge}>{count}</span>
            </div>

            <span className={styles.headerMeta}>
              {itemLabel} · salvat automat în browser
            </span>
          </div>

          <button
            type="button"
            className={styles.close}
            onClick={closeCart}
            ref={closeButtonRef}
            aria-label="Închide coșul"
          >
            <X size={22} />
          </button>
        </div>

        <div className={styles.body}>
          {items.length === 0 ? (
            <div className={styles.empty}>
              <span className={styles.emptyIcon}>
                <ShoppingBag size={28} />
              </span>

              <h3>Coșul este gol.</h3>

              <p>
                Adaugă un produs din Shop Kids și îl vei vedea
                imediat aici.
              </p>

              <Link href="/shop" onClick={closeCart}>
                Vezi catalogul
                <ArrowRight size={18} />
              </Link>
            </div>
          ) : (
            <div className={styles.items}>
              {items.map(({ product, quantity }) => (
                <article
                  className={`${styles.item} ${
                    lastAddedProduct?.slug === product.slug &&
                    toastVisible
                      ? styles.itemJustAdded
                      : ""
                  }`}
                  key={product.slug}
                >
                  <Link
                    href={`/shop/${product.slug}`}
                    className={styles.media}
                    onClick={closeCart}
                  >
                    <img src={product.image} alt="" />
                  </Link>

                  <div className={styles.itemCopy}>
                    <span>{product.categoryLabel}</span>

                    <Link
                      href={`/shop/${product.slug}`}
                      onClick={closeCart}
                      className={styles.itemTitle}
                    >
                      {product.name}
                    </Link>

                    <div className={styles.priceRow}>
                      <strong>
                        {formatShopPrice(product.price)}
                      </strong>
                      <small>/ produs</small>
                    </div>

                    <div className={styles.itemControls}>
                      <div className={styles.quantity}>
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(
                              product.slug,
                              quantity - 1,
                            )
                          }
                          aria-label="Scade cantitatea"
                        >
                          <Minus size={16} />
                        </button>

                        <strong aria-live="polite">
                          {quantity}
                        </strong>

                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(
                              product.slug,
                              quantity + 1,
                            )
                          }
                          aria-label="Crește cantitatea"
                        >
                          <Plus size={16} />
                        </button>
                      </div>

                      <button
                        type="button"
                        className={styles.remove}
                        onClick={() =>
                          removeItem(product.slug)
                        }
                        aria-label={`Elimină ${product.name} din coș`}
                      >
                        <Trash2 size={17} />
                      </button>
                    </div>
                  </div>

                  <div className={styles.lineTotal}>
                    <span>Total</span>
                    <strong>
                      {formatShopPrice(
                        product.price * quantity,
                      )}
                    </strong>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>

        {items.length > 0 && (
          <div className={styles.footer}>
            <div className={styles.savedStrip}>
              <Save size={17} />
              <span>Coșul se salvează automat pe acest dispozitiv.</span>
            </div>

            <div className={styles.subtotal}>
              <span>Subtotal orientativ</span>
              <strong>{formatShopPrice(subtotal)}</strong>
            </div>

            <p>
              Livrarea și plata vor fi calculate în
              checkout-ul real.
            </p>

            <div className={styles.footerActions}>
              <Link
                href="/shop/cos"
                className={styles.cartLink}
                onClick={closeCart}
              >
                Vezi coșul
              </Link>

              <Link
                href="/shop/checkout"
                className={styles.checkoutLink}
                onClick={closeCart}
              >
                Checkout
                <ArrowRight size={18} />
              </Link>
            </div>
          </div>
        )}
      </aside>
    </>
  );
}
