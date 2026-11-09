import type { Metadata } from "next";
import { ExternalLink, ShieldCheck, Truck } from "lucide-react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ProductCard } from "@/components/shop/ProductCard";
import { ELDADSHOP_URL, getKidsProducts } from "@/lib/eldadshop";
import styles from "./Shop.module.css";

export const metadata: Metadata = {
  title: "Shop Kids | Eldad Kids",
  description:
    "Cărți și materiale pentru copii alese din Eldad Shop. Comanda se face pe eldadshop.ro.",
};

export default async function ShopPage() {
  const products = await getKidsProducts();

  return (
    <>
      <Header />
      <main className={styles.page} id="main-content">
        <div className={styles.shell}>
          <div className={styles.head}>
            <div>
              <span className={styles.kicker}>SHOP KIDS</span>
              <h1>Cărți și materiale pentru copii.</h1>
            </div>
            <p className={styles.lead}>
              O selecție pentru copii din Eldad Shop, magazinul Misiunii Eldad.
              Alegi aici, iar comanda, plata și livrarea se fac pe eldadshop.ro.
            </p>
          </div>

          <ul className={styles.trust} aria-label="Cum funcționează">
            <li>
              <ShieldCheck size={20} />
              <span>Plata se face pe eldadshop.ro, nu pe acest site.</span>
            </li>
            <li>
              <Truck size={20} />
              <span>Livrarea și retururile le gestionează Eldad Shop.</span>
            </li>
          </ul>

          {products.length > 0 ? (
            <div className={styles.grid}>
              {products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className={styles.empty}>
              <h2>Produsele nu s-au putut încărca.</h2>
              <p>
                Magazinul nu a răspuns. Încearcă din nou în câteva minute sau
                mergi direct pe Eldad Shop.
              </p>
            </div>
          )}

          <a
            className={styles.all}
            href={ELDADSHOP_URL}
            target="_blank"
            rel="noopener noreferrer"
          >
            Vezi tot magazinul Eldad Shop
            <ExternalLink size={17} />
          </a>
        </div>
      </main>
      <Footer />
    </>
  );
}
