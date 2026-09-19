"use client";

import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Minus,
  Plus,
  Save,
  ShoppingBag,
  Trash2,
} from "lucide-react";
import { useCart } from "@/context/CartContext";
import { formatShopPrice } from "@/data/shop";
import styles from "@/app/shop/cos/CartPage.module.css";

export function CartPageClient() {
  const {
    items,
    count,
    subtotal,
    ready,
    updateQuantity,
    removeItem,
    clearCart,
  } = useCart();

  if (!ready) {
    return (
      <main className={styles.page}>
        <div className={styles.shell}>
          <div className={styles.loading}>Se încarcă coșul…</div>
        </div>
      </main>
    );
  }

  return (
    <main className={styles.page}>
      <section className={styles.hero}>
        <div className={styles.shell}>
          <Link href="/shop" className={styles.backLink}>
            <ArrowLeft size={18} />
            Continuă cumpărăturile
          </Link>

          <div className={styles.headingRow}>
            <div className={styles.heading}>
              <span>
                <ShoppingBag size={18} />
                COȘ SHOP KIDS
              </span>
              <h1>Coșul tău.</h1>
              <p>
                {count === 0
                  ? "Nu ai adăugat încă produse."
                  : `${count} ${count === 1 ? "produs" : "produse"} în coș.`}
              </p>
            </div>

            {count > 0 && (
              <div className={styles.savedNote}>
                <Save size={18} />
                <span>
                  <strong>Coș salvat local</strong>
                  <small>Rămâne în acest browser după refresh.</small>
                </span>
              </div>
            )}
          </div>
        </div>
      </section>

      <section className={styles.content}>
        <div className={styles.shell}>
          {items.length === 0 ? (
            <div className={styles.empty}>
              <ShoppingBag size={38} />
              <h2>Coșul este gol.</h2>
              <p>
                Explorează catalogul Eldad Kids și adaugă produsele pe care vrei
                să le păstrezi aici.
              </p>
              <Link href="/shop">
                Vezi produsele
                <ArrowRight size={18} />
              </Link>
            </div>
          ) : (
            <div className={styles.grid}>
              <div className={styles.items}>
                {items.map(({ product, quantity }) => (
                  <article className={styles.item} key={product.slug}>
                    <Link
                      href={`/shop/${product.slug}`}
                      className={styles.media}
                    >
                      <img src={product.image} alt="" />
                    </Link>

                    <div className={styles.itemCopy}>
                      <span>{product.categoryLabel}</span>
                      <Link href={`/shop/${product.slug}`}>
                        {product.name}
                      </Link>
                      <small>
                        {formatShopPrice(product.price)} / produs
                      </small>

                      <div className={styles.itemActions}>
                        <div className={styles.quantity}>
                          <button
                            type="button"
                            onClick={() =>
                              updateQuantity(product.slug, quantity - 1)
                            }
                            aria-label="Scade cantitatea"
                          >
                            <Minus size={17} />
                          </button>
                          <strong aria-live="polite">{quantity}</strong>
                          <button
                            type="button"
                            onClick={() =>
                              updateQuantity(product.slug, quantity + 1)
                            }
                            aria-label="Crește cantitatea"
                          >
                            <Plus size={17} />
                          </button>
                        </div>

                        <button
                          type="button"
                          className={styles.remove}
                          onClick={() => removeItem(product.slug)}
                        >
                          <Trash2 size={17} />
                          Elimină
                        </button>
                      </div>
                    </div>

                    <div className={styles.lineTotal}>
                      <span>Total</span>
                      <strong>
                        {formatShopPrice(product.price * quantity)}
                      </strong>
                    </div>
                  </article>
                ))}

                <div className={styles.cartFooterActions}>
                  <Link href="/shop">
                    <ArrowLeft size={17} />
                    Continuă cumpărăturile
                  </Link>

                  <button
                    type="button"
                    className={styles.clear}
                    onClick={clearCart}
                  >
                    Golește coșul
                  </button>
                </div>
              </div>

              <aside className={styles.summary}>
                <span className={styles.summaryKicker}>SUMAR</span>
                <h2>Comanda ta</h2>

                <div className={styles.summaryRow}>
                  <span>Produse ({count})</span>
                  <strong>{formatShopPrice(subtotal)}</strong>
                </div>

                <div className={styles.shippingNote}>
                  Livrarea și metoda de plată nu sunt calculate în V1.1.
                </div>

                <div className={styles.totalRow}>
                  <span>Subtotal demo</span>
                  <strong>{formatShopPrice(subtotal)}</strong>
                </div>

                <Link href="/shop/checkout" className={styles.checkout}>
                  Continuă spre checkout
                  <ArrowRight size={18} />
                </Link>

                <Link href="/shop" className={styles.summarySecondary}>
                  Mai adaugă produse
                </Link>

                <p>
                  Checkout-ul este demonstrativ și nu procesează plăți sau
                  comenzi reale.
                </p>
              </aside>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
