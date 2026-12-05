import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";

export function Footer() {
  return (
    <footer className="footer-v13">
      <div className="section-shell">
        <div className="footer-v13-main">
          <div className="footer-v13-brand">
            <Link href="/" className="footer-v13-logo" aria-label="Eldad Kids — Acasă">
              <BrandLogo footer />
            </Link>

            <p>
              Muzică, povești și desene prin care copiii Îl descoperă pe
              Dumnezeu.
            </p>

            <span className="footer-v13-mission">Parte din Misiunea Eldad</span>
          </div>

          <div className="footer-v13-links">
            <div>
              <strong>Descoperă</strong>
              <Link href="/muzica">Muzică</Link>
              <Link href="/desene">Desene animate</Link>
              <Link href="/povesti">Povești</Link>
              <Link href="/emisiuni">Emisiuni</Link>
            </div>

            <div>
              <strong>Participă</strong>
              <Link href="/evenimente">Evenimente</Link>
              <Link href="/shop">Shop Kids</Link>
              <Link href="/parinti">Pentru părinți</Link>
            </div>

            <div>
              <strong>Eldad Kids</strong>
              <Link href="/despre">Despre noi</Link>
              <Link href="/contact">Contact</Link>
              <Link href="/parinti">Siguranță & părinți</Link>
            </div>
          </div>
        </div>

        <div className="footer-v13-family">
          <span>Site-urile Eldad</span>

          <div>
            <a href="https://www.eldad.ro/" target="_blank" rel="noreferrer">
              Misiunea Eldad
              <ArrowUpRight size={15} />
            </a>
            <span>Eldad Media</span>
            <a href="https://eldadshop.ro/" target="_blank" rel="noreferrer">
              Eldad Shop
              <ArrowUpRight size={15} />
            </a>
            <strong>Eldad Kids</strong>
          </div>
        </div>

        <div className="footer-v13-bottom">
          <div>
            <span>© 2026 Eldad Kids</span>
            <span>Toate drepturile rezervate.</span>
          </div>

        </div>
      </div>
    </footer>
  );
}
