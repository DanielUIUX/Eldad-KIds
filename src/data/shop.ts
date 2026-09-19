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
      "Un produs demo creat pentru a testa experiența Shop Kids: vizual clar, informații simple și un flux de cumpărare ușor de urmărit de către părinte.",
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
      "O carte demo pentru catalogul Shop Kids, construită ca exemplu pentru viitoarele produse editoriale și materiale educative Eldad Kids.",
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
      "Produs demo folosit pentru a valida pagina de produs, viitoarele variante de mărime și integrarea cu stocul.",
    price: 69,
    image: "/eldad-kids/shop/v1/tricou-bucurie.svg",
    details: [
      "Produs demo pentru variante de mărime",
      "Grafică Eldad Kids",
      "Pregătit pentru viitoare opțiuni de stoc",
    ],
  },
  {
    slug: "pachet-creativ-duminica",
    name: "Pachet creativ de duminică",
    category: "pachete",
    categoryLabel: "Pachete",
    shortDescription:
      "Un set demo cu activități, cartonașe și materiale pentru copii.",
    description:
      "Pachet gândit ca exemplu de produs compus. Mai târziu poate fi conectat la stoc, variante și produse incluse.",
    price: 119,
    image: "/eldad-kids/shop/v1/pachet-creativ.svg",
    badge: "Pachet",
    details: [
      "Mai multe materiale într-un singur set",
      "Potrivit pentru activități de grup",
      "Structură pregătită pentru produse compuse",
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
      "Un produs demo pentru zona de materiale educative și devoționale pentru copii și familie.",
    price: 49,
    image: "/eldad-kids/shop/v1/carduri-versete.svg",
    details: [
      "Format ușor de folosit",
      "Conținut potrivit pentru familie",
      "Produs editorial demo",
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
