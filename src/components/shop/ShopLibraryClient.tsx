"use client";

import Link from "next/link";
import {
  ArrowUpRight,
  Search,
  ShieldCheck,
  ShoppingBag,
  SlidersHorizontal,
  Sparkles,
  X,
} from "lucide-react";
import { useMemo, useState } from "react";
import { AddToCartButton } from "@/components/shop/AddToCartButton";
import {
  formatShopPrice,
  shopCategories,
  shopProducts,
  type ShopCategory,
} from "@/data/shop";
import styles from "@/app/shop/ShopPage.module.css";

type SortMode = "featured" | "price-asc" | "price-desc";

export function ShopLibraryClient() {
  const [category, setCategory] = useState<ShopCategory>("toate");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<SortMode>("featured");

  const featured =
    shopProducts.find((product) => product.featured) ?? shopProducts[0];

  const visible = useMemo(() => {
    const normalizedQuery = query.trim().toLocaleLowerCase("ro-RO");

    const result = shopProducts.filter((product) => {
      const categoryMatches =
        category === "toate" || product.category === category;

      const searchMatches =
        !normalizedQuery ||
        `${product.name} ${product.categoryLabel} ${product.shortDescription}`
          .toLocaleLowerCase("ro-RO")
          .includes(normalizedQuery);

      return categoryMatches && searchMatches;
    });

    return [...result].sort((a, b) => {
      if (sort === "price-asc") return a.price - b.price;
      if (sort === "price-desc") return b.price - a.price;

      return Number(Boolean(b.featured)) - Number(Boolean(a.featured));
    });
  }, [category, query, sort]);

  const activeCategory =
    shopCategories.find((item) => item.id === category)?.label ?? "Toate";

  const resetFilters = () => {
    setQuery("");
    setCategory("toate");
    setSort("featured");
  };

  return (
    <main className={styles.page}>
      <section className={styles.hero}>
        <div className={styles.shell}>
          <div className={styles.heroGrid}>
            <div className={styles.heroCopy}>
              <span className={styles.kicker}>
                <ShoppingBag size={18} />
                SHOP KIDS
              </span>

              <h1>
                Lucruri mici.
                <span> Bucurie mare.</span>
              </h1>

              <p>
                Un shop Eldad Kids separat, gândit pentru produse, cărți,
                materiale și accesorii create pentru copii și familie.
              </p>

              <div className={styles.heroNotes}>
                <div>
                  <ShieldCheck size={20} />
                  <span>
                    <strong>Cumpără părinții</strong>
                    <small>Fluxul comercial este pentru adulți.</small>
                  </span>
                </div>

                <div>
                  <Sparkles size={20} />
                  <span>
                    <strong>Catalog demonstrativ</strong>
                    <small>Produsele și prețurile sunt momentan demo.</small>
                  </span>
                </div>
              </div>
            </div>

            <div className={styles.featuredWrap}>
              <Link
                href={`/shop/${featured.slug}`}
                className={styles.featuredCard}
              >
                <div className={styles.featuredMedia}>
                  <img src={featured.image} alt="" />
                  {featured.badge && (
                    <span className={styles.productBadge}>
                      {featured.badge}
                    </span>
                  )}
                </div>

                <div className={styles.featuredCopy}>
                  <span>{featured.categoryLabel}</span>
                  <h2>{featured.name}</h2>
                  <p>{featured.shortDescription}</p>

                  <div className={styles.featuredBottom}>
                    <strong>{formatShopPrice(featured.price)}</strong>
                    <span>
                      Vezi produsul
                      <ArrowUpRight size={18} />
                    </span>
                  </div>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.catalog} id="catalog">
        <div className={styles.shell}>
          <div className={styles.catalogHeading}>
            <div>
              <span className={styles.sectionKicker}>CATALOG</span>
              <h2>Alege ceva pentru aventura de azi.</h2>
            </div>

            <p>
              Filtrele și căutarea sunt funcționale în frontend. Stocul și
              comenzile reale le conectăm în etapa de backend.
            </p>
          </div>

          <div className={styles.toolbarCard}>
            <div className={styles.toolbar}>
              <label className={styles.search}>
                <Search size={19} />
                <input
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Caută în Shop Kids"
                  aria-label="Caută produse"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => setQuery("")}
                    aria-label="Șterge căutarea"
                  >
                    <X size={18} />
                  </button>
                )}
              </label>

              <label className={styles.sort}>
                <SlidersHorizontal size={18} />
                <span>Sortare</span>
                <select
                  value={sort}
                  onChange={(event) =>
                    setSort(event.target.value as SortMode)
                  }
                  aria-label="Sortează produsele"
                >
                  <option value="featured">Recomandate</option>
                  <option value="price-asc">Preț crescător</option>
                  <option value="price-desc">Preț descrescător</option>
                </select>
              </label>
            </div>

            <div className={styles.filterRow}>
              <div
                className={styles.filters}
                role="group"
                aria-label="Filtrează produsele după categorie"
              >
                {shopCategories.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    className={
                      category === item.id ? styles.filterActive : ""
                    }
                    aria-pressed={category === item.id}
                    onClick={() => setCategory(item.id)}
                  >
                    {item.label}
                  </button>
                ))}
              </div>

              <div className={styles.resultLine} aria-live="polite">
                <strong>{visible.length}</strong>{" "}
                {visible.length === 1 ? "produs" : "produse"} ·{" "}
                {activeCategory}
              </div>
            </div>
          </div>

          <div className={styles.productGrid}>
            {visible.map((product) => (
              <article className={styles.productCard} key={product.slug}>
                <Link
                  href={`/shop/${product.slug}`}
                  className={styles.productMedia}
                  aria-label={`Vezi ${product.name}`}
                >
                  <img src={product.image} alt="" />
                  {product.badge && (
                    <span className={styles.productBadge}>
                      {product.badge}
                    </span>
                  )}

                  <span className={styles.mediaAction}>
                    Vezi produsul
                    <ArrowUpRight size={17} />
                  </span>
                </Link>

                <div className={styles.productCopy}>
                  <span className={styles.categoryLabel}>
                    {product.categoryLabel}
                  </span>

                  <Link
                    href={`/shop/${product.slug}`}
                    className={styles.productTitle}
                  >
                    {product.name}
                  </Link>

                  <p>{product.shortDescription}</p>

                  <div className={styles.productBottom}>
                    <strong>{formatShopPrice(product.price)}</strong>
                    <AddToCartButton slug={product.slug} compact />
                  </div>
                </div>
              </article>
            ))}
          </div>

          {visible.length === 0 && (
            <div className={styles.emptyState}>
              <Search size={24} />
              <strong>Nu am găsit produse pentru filtrul acesta.</strong>
              <span>
                Încearcă alt termen sau revino la catalogul complet.
              </span>
              <button type="button" onClick={resetFilters}>
                Resetează filtrarea
              </button>
            </div>
          )}
        </div>
      </section>

      <section className={styles.commerceNote}>
        <div className={styles.shell}>
          <div className={styles.commerceCard}>
            <div>
              <span>SHOP KIDS INDEPENDENT</span>
              <h2>Separat de Eldad Shop, pregătit pentru propriul checkout.</h2>
              <p>
                Catalogul, coșul și viitorul flux de comandă aparțin Eldad Kids.
                Eldad Shop rămâne doar un produs soră din ecosistemul Eldad.
              </p>
            </div>

            <Link href="/shop/cos" className={styles.cartCta}>
              <ShoppingBag size={19} />
              Vezi coșul
              <ArrowUpRight size={18} />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
