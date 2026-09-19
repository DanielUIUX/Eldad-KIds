"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import {
  ArrowLeft,
  Check,
  CheckCircle2,
  LockKeyhole,
  ShoppingBag,
} from "lucide-react";
import { useCart } from "@/context/CartContext";
import { formatShopPrice } from "@/data/shop";
import styles from "@/app/shop/checkout/CheckoutPage.module.css";

export function CheckoutDemoClient() {
  const { items, count, subtotal, ready } = useCart();
  const [submitted, setSubmitted] = useState(false);

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
  };

  return (
    <main className={styles.page}>
      <div className={styles.shell}>
        <Link href="/shop/cos" className={styles.backLink}>
          <ArrowLeft size={18} />
          Înapoi la coș
        </Link>

        <div className={styles.heading}>
          <span>
            <LockKeyhole size={18} />
            CHECKOUT DEMO
          </span>
          <h1>Pregătim comanda.</h1>
          <p>
            Acest flux validează UI-ul. Nu trimite comenzi și nu procesează
            plăți.
          </p>
        </div>

        <div className={styles.steps} aria-label="Pașii checkout-ului">
          <div className={styles.stepDone}>
            <span>
              <Check size={16} />
            </span>
            <strong>Coș</strong>
          </div>
          <div className={styles.stepActive}>
            <span>2</span>
            <strong>Date</strong>
          </div>
          <div className={styles.stepFuture}>
            <span>3</span>
            <strong>Plată</strong>
          </div>
        </div>

        {!ready ? (
          <div className={styles.loading}>Se încarcă…</div>
        ) : items.length === 0 ? (
          <div className={styles.empty}>
            <ShoppingBag size={34} />
            <h2>Nu există produse în coș.</h2>
            <Link href="/shop">Înapoi la Shop Kids</Link>
          </div>
        ) : submitted ? (
          <div className={styles.success}>
            <CheckCircle2 size={42} />
            <span>DEMO UI</span>
            <h2>Fluxul de checkout este pregătit vizual.</h2>
            <p>
              Nicio comandă nu a fost trimisă. Următorul pas tehnic va fi
              conectarea la backend, metode de livrare și procesatorul de
              plată.
            </p>
            <Link href="/shop">Înapoi la catalog</Link>
          </div>
        ) : (
          <div className={styles.grid}>
            <form className={styles.form} onSubmit={submit}>
              <section className={styles.formSection}>
                <span className={styles.sectionLabel}>
                  DATE PĂRINTE / CLIENT
                </span>
                <h2>Date de contact</h2>
                <p>
                  Folosite ulterior pentru confirmarea și comunicarea comenzii.
                </p>

                <div className={styles.formRow}>
                  <label>
                    <span>Nume</span>
                    <input
                      type="text"
                      name="name"
                      autoComplete="name"
                      required
                    />
                  </label>
                  <label>
                    <span>Telefon</span>
                    <input
                      type="tel"
                      name="phone"
                      autoComplete="tel"
                      required
                    />
                  </label>
                </div>

                <label>
                  <span>Email</span>
                  <input
                    type="email"
                    name="email"
                    autoComplete="email"
                    required
                  />
                </label>
              </section>

              <section className={styles.formSection}>
                <span className={styles.sectionLabel}>LIVRARE</span>
                <h2>Adresă</h2>
                <p>
                  În versiunea reală aici vom conecta metodele și costurile de
                  livrare.
                </p>

                <label>
                  <span>Adresă</span>
                  <input
                    type="text"
                    name="address"
                    autoComplete="street-address"
                    required
                  />
                </label>

                <div className={styles.formRow}>
                  <label>
                    <span>Localitate</span>
                    <input
                      type="text"
                      name="city"
                      autoComplete="address-level2"
                      required
                    />
                  </label>
                  <label>
                    <span>Județ</span>
                    <input
                      type="text"
                      name="county"
                      autoComplete="address-level1"
                      required
                    />
                  </label>
                </div>
              </section>

              <div className={styles.paymentPlaceholder}>
                <LockKeyhole size={20} />
                <div>
                  <strong>Plata nu este conectată în V1.1.</strong>
                  <span>
                    Aici vom integra ulterior metodele reale de plată și
                    confirmarea comenzii.
                  </span>
                </div>
              </div>

              <button type="submit">
                Simulează plasarea comenzii
              </button>
            </form>

            <aside className={styles.summary}>
              <span>SUMAR DEMO</span>
              <h2>
                {count} {count === 1 ? "produs" : "produse"}
              </h2>

              <div className={styles.lines}>
                {items.map(({ product, quantity }) => (
                  <div key={product.slug}>
                    <span>
                      {product.name} × {quantity}
                    </span>
                    <strong>
                      {formatShopPrice(product.price * quantity)}
                    </strong>
                  </div>
                ))}
              </div>

              <div className={styles.total}>
                <span>Subtotal</span>
                <strong>{formatShopPrice(subtotal)}</strong>
              </div>

              <p>
                Livrarea și taxele nu sunt calculate în această demonstrație.
              </p>
            </aside>
          </div>
        )}
      </div>
    </main>
  );
}
