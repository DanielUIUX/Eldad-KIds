import Link from "next/link";
import {
  ArrowUpRight,
  BookOpenText,
  PackageCheck,
  ShoppingBag,
  Sparkles,
  Star,
  Shirt,
} from "lucide-react";

const products = [
  {
    title: "Tricou Eldad Kids",
    meta: "Merch",
    image: "/eldad-kids/shop/tricou-eldad-kids.svg",
    icon: Shirt,
  },
  {
    title: "Carte de activități",
    meta: "Pentru copii",
    image: "/eldad-kids/shop/carte-activitati.svg",
    icon: BookOpenText,
  },
  {
    title: "Rucsac Eldad Kids",
    meta: "Accesorii",
    image: "/eldad-kids/shop/rucsac-eldad-kids.svg",
    icon: ShoppingBag,
  },
  {
    title: "Pachet creativ",
    meta: "Activități",
    image: "/eldad-kids/shop/pachet-creativ.svg",
    icon: PackageCheck,
  },
];

export function ShopSection() {
  return (
    <section className="shop-v13-section">
      <div className="section-shell">
        <div className="shop-v13-heading">
          <div>
            <span className="section-kicker">SHOP KIDS</span>
            <h2>
              O parte din Eldad Kids
              <span> merge cu tine.</span>
            </h2>
          </div>

          <div className="shop-v13-heading-aside">
            <p>
              Shop Kids va fi magazinul propriu Eldad Kids — cu produse,
              materiale și colecții dedicate copiilor, direct în acest site.
            </p>

            <Link href="/shop" className="shop-v13-heading-link">
              Intră în Shop Kids
              <ArrowUpRight size={18} />
            </Link>
          </div>
        </div>

        <div className="shop-v13-feature shop-v13-feature-revert">
          <div className="shop-v13-feature-copy">
            <span className="shop-v13-pill">
              <Sparkles size={16} />
              MAGAZIN ELDAD KIDS
            </span>

            <h3>Creat pentru copii. Parte din lumea Eldad Kids.</h3>

            <p>
              Magazinul va funcționa separat, cu propriul catalog, coș și
              checkout, fără dependență de Eldad Shop.
            </p>

            <div className="shop-v13-points">
              <span>
                <Star size={17} />
                Colecții Eldad Kids
              </span>
              <span>
                <ShoppingBag size={17} />
                Coș și checkout propriu
              </span>
              <span>
                <BookOpenText size={17} />
                Merch & materiale pentru copii
              </span>
            </div>

            <div className="shop-v13-actions">
              <Link href="/shop" className="shop-v13-primary">
                Descoperă Shop Kids
                <ArrowUpRight size={18} />
              </Link>

              <Link href="/shop" className="shop-v13-secondary">
                Vezi colecțiile
              </Link>
            </div>
          </div>

          <div className="shop-v13-feature-art shop-v13-feature-art-revert">
            <span className="shop-v13-art-label">ELDAD KIDS · SHOP</span>

            <div className="shop-v13-bag">
              <span className="shop-v13-bag-handle" />
              <span className="shop-v13-bag-body">
                <i className="shop-v13-bag-star">✦</i>
                <i className="shop-v13-bag-note">♪</i>
              </span>
            </div>

            <span className="shop-v13-art-orbit shop-v13-art-orbit-one" />
            <span className="shop-v13-art-orbit shop-v13-art-orbit-two" />
            <span className="shop-v13-art-dot shop-v13-art-dot-one" />
            <span className="shop-v13-art-dot shop-v13-art-dot-two" />
            <span className="shop-v13-demo">SHOP KIDS</span>
          </div>
        </div>

        <div className="shop-v13-shelf">
          <div className="shop-v13-shelf-head">
            <div>
              <span>COLECȚII ELDAD KIDS</span>
              <h3>Produse create pentru lumea lor.</h3>
            </div>

            <p>
              Produsele de mai jos sunt demonstrative până introducem catalogul
              real al magazinului.
            </p>
          </div>

          <div className="shop-v13-mobile-hint">
            Glisează pentru a vedea mai multe
            <ArrowUpRight size={17} />
          </div>

          <div className="shop-v13-slider" aria-label="Produse Eldad Kids">
            {products.map((product) => {
              const Icon = product.icon;

              return (
                <Link href="/shop" className="shop-v13-card" key={product.title}>
                  <div className="shop-v13-card-visual shop-v13-card-photo">
                    <img
                      src={product.image}
                      alt={product.title}
                      className="shop-v13-card-image"
                    />
                    <span className="shop-v13-card-overlay" />

                    <div className="shop-v13-card-product">
                      <span className="shop-v13-product-disc" />
                      <span className="shop-v13-product-icon">
                        <Icon size={36} strokeWidth={1.9} />
                      </span>
                    </div>
                  </div>

                  <div className="shop-v13-card-copy">
                    <div>
                      <span>{product.meta}</span>
                      <strong>{product.title}</strong>
                    </div>

                    <span className="shop-v13-card-arrow">
                      <ArrowUpRight size={18} />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>

        <div className="shop-v13-bridge">
          <div>
            <span className="shop-v13-bridge-kicker">SHOP ELDAD KIDS</span>
            <h3>Un magazin al nostru.</h3>
          </div>

          <p>
            Când construim modulul Shop, vom adăuga produse reale, categorii,
            căutare, coș, checkout și administrarea comenzilor direct în Eldad
            Kids.
          </p>
        </div>
      </div>
    </section>
  );
}
