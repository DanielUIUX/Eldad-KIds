export type ShopCategory =
  | "toate"
  | "carti"
  | "imbracaminte"
  | "accesorii"
  | "pachete";

export type ShopProduct = {
  slug: string;
  name: string;
  category: Exclude<ShopCategory, "toate">;
  categoryLabel: string;
  shortDescription: string;
  description: string;
  price: number;
  image: string;
  badge?: string;
  featured?: boolean;
  details: string[];
};

export const shopCategories: Array<{
  id: ShopCategory;
  label: string;
}> = [
  { id: "toate", label: "Toate" },
  { id: "carti", label: "Cărți & activități" },
  { id: "imbracaminte", label: "Îmbrăcăminte" },
  { id: "accesorii", label: "Accesorii" },
  { id: "pachete", label: "Pachete" },
];

export const shopProducts: ShopProduct[] = [
  {
    slug: "rucsac-eldad-kids",
    name: "Rucsac Eldad Kids",
    category: "accesorii",
    categoryLabel: "Accesorii",
    shortDescription:
      "Rucsac compact pentru ieșiri, școală duminicală și activități Eldad Kids.",
    description:
      "Rucsac cu design Eldad Kids, gândit pentru ieșiri, școală duminicală și activități.",
    price: 89,
    image: "/eldad-kids/shop/v1/rucsac.svg",
    badge: "Popular",
    featured: true,
    details: [
      "Compartiment principal încăpător",
      "Design Eldad Kids",
      "Potrivit pentru activități și ieșiri",
    ],
  },
  {
    slug: "carte-activitati-descopera",
    name: "Carte de activități — Descoperă",
    category: "carti",
    categoryLabel: "Cărți & activități",
    shortDescription:
      "Jocuri, provocări și pagini creative gândite pentru timp de calitate.",
    description:
      "Carte cu jocuri, provocări și pagini de colorat, pentru timp de calitate acasă.",
    price: 39,
    image: "/eldad-kids/shop/v1/carte-activitati.svg",
    badge: "Nou",
    details: [
      "Activități potrivite copiilor",
      "Pagini de colorat și jocuri",
      "Format ușor de folosit acasă",
    ],
  },
  {
    slug: "tricou-bucurie",
    name: "Tricou Bucurie",
    category: "imbracaminte",
    categoryLabel: "Îmbrăcăminte",
    shortDescription:
      "Tricou Eldad Kids cu un mesaj simplu și o grafică jucăușă.",
    description:
      "Tricou Eldad Kids cu grafică jucăușă, în mai multe mărimi.",
    price: 69,
    image: "/eldad-kids/shop/v1/tricou-bucurie.svg",
    details: [
      "Mai multe mărimi pentru copii",
      "Grafică Eldad Kids",
      "Detalii despre material în curând",
    ],
  },
  {
    slug: "pachet-creativ-duminica",
    name: "Pachet creativ de duminică",
    category: "pachete",
    categoryLabel: "Pachete",
    shortDescription:
      "Set cu activități, cartonașe și materiale pentru copii.",
    description:
      "Un pachet cu mai multe materiale creative, potrivit pentru duminica în familie sau pentru grupa de copii.",
    price: 119,
    image: "/eldad-kids/shop/v1/pachet-creativ.svg",
    badge: "Pachet",
    details: [
      "Mai multe materiale într-un singur set",
      "Potrivit pentru activități de grup",
      "Conținutul exact se confirmă în curând",
    ],
  },
  {
    slug: "set-carduri-versete",
    name: "Set carduri cu versete",
    category: "carti",
    categoryLabel: "Cărți & activități",
    shortDescription:
      "Carduri ilustrate pentru memorare, conversații și momente în familie.",
    description:
      "Carduri ilustrate cu versete, pentru memorare și conversații în familie.",
    price: 49,
    image: "/eldad-kids/shop/v1/carduri-versete.svg",
    details: [
      "Format ușor de folosit",
      "Conținut potrivit pentru familie",
      "Ilustrații pentru copii",
    ],
  },
  {
    slug: "sapca-aventura",
    name: "Șapcă Aventură",
    category: "accesorii",
    categoryLabel: "Accesorii",
    shortDescription:
      "Accesoriu Eldad Kids pentru tabere, evenimente și zile petrecute afară.",
    description:
      "Exemplu de produs pentru categoria Accesorii, pregătit pentru viitoare variante de culoare și stoc.",
    price: 59,
    image: "/eldad-kids/shop/v1/sapca-aventura.svg",
    details: [
      "Design simplu Eldad Kids",
      "Categorie pregătită pentru variante",
      "Ideal ca exemplu pentru merchandising",
    ],
  },
];

export function getShopProduct(slug: string) {
  return shopProducts.find((product) => product.slug === slug);
}

export function formatShopPrice(value: number) {
  return new Intl.NumberFormat("ro-RO", {
    style: "currency",
    currency: "RON",
    maximumFractionDigits: 0,
  }).format(value);
}
