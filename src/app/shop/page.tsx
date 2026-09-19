import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function PlaceholderPage() {
  return (
    <main className="placeholder-page">
      <div className="placeholder-card">
        <span className="placeholder-emoji">🛍️</span>
        <span className="section-kicker">ELDAD KIDS</span>
        <h1>Shop Kids</h1>
        <p>Produse Eldad Kids conectate inițial la Eldad Shop.</p>
        <Link href="/" className="button-dark">
          <ArrowLeft size={18} /> Înapoi la homepage
        </Link>
      </div>
    </main>
  );
}
