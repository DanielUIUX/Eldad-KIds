import { BookOpen, ExternalLink } from "lucide-react";
import type { ShopProduct } from "@/lib/eldadshop";
import styles from "./ProductCard.module.css";

export function ProductCard({ product }: { product: ShopProduct }) {
  return (
    <article className={styles.card}>
      <a
        className={styles.media}
        href={product.url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${product.name}, pe Eldad Shop`}
      >
        {product.image ? (
          <img src={product.image} alt="" loading="lazy" />
        ) : (
          <span className={styles.placeholder} aria-hidden>
            <BookOpen size={32} />
          </span>
        )}
        {!product.inStock && <span className={styles.badge}>Stoc epuizat</span>}
        {product.regularPrice && product.inStock && (
          <span className={styles.badge}>Reducere</span>
        )}
      </a>

      <div className={styles.body}>
        <h3>{product.name}</h3>
        {product.summary && <p>{product.summary}</p>}

        <div className={styles.footer}>
          <span className={styles.price}>
            <strong>{product.price}</strong>
            {product.regularPrice && <s>{product.regularPrice}</s>}
          </span>

          <a
            className={styles.buy}
            href={product.url}
            target="_blank"
            rel="noopener noreferrer"
          >
            {product.inStock ? "Cumpără pe Eldad Shop" : "Vezi pe Eldad Shop"}
            <ExternalLink size={15} />
          </a>
        </div>
      </div>
    </article>
  );
}
