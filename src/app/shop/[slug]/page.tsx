import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowUpRight,
  Check,
  ShieldCheck,
  ShoppingBag,
} from "lucide-react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { AddToCartButton } from "@/components/shop/AddToCartButton";
import { ProductPurchaseCard } from "@/components/shop/ProductPurchaseCard";
import {
  formatShopPrice,
  getShopProduct,
  shopProducts,
} from "@/data/shop";
import styles from "./ProductPage.module.css";

type ProductPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return shopProducts.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getShopProduct(slug);

  if (!product) {
    return { title: "Produs | Shop Kids" };
  }

  return {
    title: `${product.name} | Shop Kids`,
    description: product.shortDescription,
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = getShopProduct(slug);

  if (!product) notFound();

  const relatedProducts = [
    ...shopProducts.filter(
      (candidate) =>
        candidate.slug !== product.slug &&
        candidate.category === product.category,
    ),
    ...shopProducts.filter(
      (candidate) =>
        candidate.slug !== product.slug &&
        candidate.category !== product.category,
    ),
  ].slice(0, 3);

  return (
    <>
      <Header />

      <main className={styles.page}>
        <section className={styles.hero}>
          <div className={styles.shell}>
            <Link href="/shop" className={styles.backLink}>
              <ArrowLeft size={18} />
              Înapoi la Shop Kids
            </Link>

            <div className={styles.productGrid}>
              <div className={styles.media}>
                <img src={product.image} alt="" />
                {product.badge && (
                  <span className={styles.badge}>{product.badge}</span>
                )}
              </div>

              <div className={styles.copy}>
                <span className={styles.kicker}>{product.categoryLabel}</span>
                <h1>{product.name}</h1>
                <p className={styles.lead}>{product.description}</p>

                <div className={styles.details}>
                  {product.details.map((detail) => (
                    <div key={detail}>
                      <span>
                        <Check size={17} />
                      </span>
                      <strong>{detail}</strong>
                    </div>
                  ))}
                </div>

                <ProductPurchaseCard product={product} />
              </div>
            </div>
          </div>
        </section>

        <section className={styles.relatedSection}>
          <div className={styles.shell}>
            <div className={styles.relatedHeading}>
              <div>
                <span>POATE ÎȚI MAI PLACE</span>
                <h2>Mai descoperă ceva.</h2>
              </div>
              <Link href="/shop">
                Vezi tot catalogul
                <ArrowUpRight size={18} />
              </Link>
            </div>

            <div className={styles.relatedGrid}>
              {relatedProducts.map((related) => (
                <article className={styles.relatedCard} key={related.slug}>
                  <Link
                    href={`/shop/${related.slug}`}
                    className={styles.relatedMedia}
                    aria-label={`Vezi ${related.name}`}
                  >
                    <img src={related.image} alt="" />
                  </Link>

                  <div className={styles.relatedCopy}>
                    <span>{related.categoryLabel}</span>
                    <Link href={`/shop/${related.slug}`}>
                      {related.name}
                    </Link>

                    <div className={styles.relatedBottom}>
                      <strong>{formatShopPrice(related.price)}</strong>
                      <AddToCartButton slug={related.slug} compact />
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className={styles.parentSection}>
          <div className={styles.shell}>
            <div className={styles.parentCard}>
              <div className={styles.parentIcon}>
                <ShieldCheck size={28} />
              </div>
              <div>
                <span>PENTRU PĂRINȚI</span>
                <h2>Shop Kids este gândit ca un flux pentru adulți.</h2>
                <p>
                  Copiii pot descoperi produsele, însă coșul, datele de livrare
                  și viitoarea plată sunt destinate părintelui sau tutorelui.
                </p>
              </div>
              <Link href="/shop/cos" className={styles.cartLink}>
                <ShoppingBag size={18} />
                Deschide coșul
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
