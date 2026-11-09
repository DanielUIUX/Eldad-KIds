import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ProductCard } from "@/components/shop/ProductCard";
import { getKidsProducts } from "@/lib/eldadshop";
import styles from "./ShopSection.module.css";

export async function ShopSection() {
  const products = (await getKidsProducts(8))
    .filter((product) => product.inStock)
    .slice(0, 4);

  if (products.length === 0) return null;

  return (
    <section className={styles.section} aria-labelledby="shop-title">
      <div className="section-shell">
        <div className={styles.head}>
          <div>
            <span className="section-kicker">SHOP KIDS</span>
            <h2 id="shop-title">Cărți pentru copii, din Eldad Shop.</h2>
          </div>

          <div className={styles.aside}>
            <p>
              O selecție pentru cei mici din magazinul Misiunii Eldad. Comanda
              se face pe eldadshop.ro.
            </p>
            <Link href="/shop" className={styles.link}>
              Toate produsele
              <ArrowUpRight size={17} />
            </Link>
          </div>
        </div>

        <div className={styles.grid}>
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
