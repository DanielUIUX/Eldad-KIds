/**
 * Produse citite din magazinul Eldad Shop (eldadshop.ro, WooCommerce),
 * prin API-ul public Store API. Nu trimitem date acolo: comanda se face
 * pe eldadshop.ro.
 */

export const ELDADSHOP_URL = "https://eldadshop.ro";

/** Categoria WooCommerce afișată în Shop Kids. 77 = „Cărți pentru copii”. */
export const ELDADSHOP_KIDS_CATEGORY = 77;

export type ShopProduct = {
  id: number;
  name: string;
  /** Preț în lei, ca text (ex. „45,00 lei”). */
  price: string;
  /** Prețul vechi, când produsul e la reducere. */
  regularPrice?: string;
  inStock: boolean;
  image?: string;
  /** Pagina produsului pe eldadshop.ro. */
  url: string;
  summary: string;
};

type StoreProduct = {
  id: number;
  name: string;
  permalink: string;
  is_in_stock: boolean;
  on_sale: boolean;
  short_description: string;
  images: Array<{ src: string }>;
  prices: {
    price: string;
    regular_price: string;
    currency_minor_unit: number;
  };
};

function decodeEntities(value: string) {
  return value
    .replace(/&#8211;/g, "–")
    .replace(/&#8217;/g, "’")
    .replace(/&#8222;/g, "„")
    .replace(/&#8221;/g, "”")
    .replace(/&amp;/g, "&")
    .replace(/&nbsp;/g, " ");
}

function stripHtml(value: string) {
  return decodeEntities(value.replace(/<[^>]+>/g, " "))
    .replace(/\s+/g, " ")
    .trim();
}

function formatLei(minor: string, unit: number) {
  const value = Number(minor) / 10 ** unit;
  return `${value.toLocaleString("ro-RO", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })} lei`;
}

function toProduct(raw: StoreProduct): ShopProduct {
  const unit = raw.prices.currency_minor_unit;
  const summary = stripHtml(raw.short_description);
  return {
    id: raw.id,
    name: decodeEntities(raw.name).trim(),
    price: formatLei(raw.prices.price, unit),
    regularPrice:
      raw.on_sale && raw.prices.regular_price !== raw.prices.price
        ? formatLei(raw.prices.regular_price, unit)
        : undefined,
    inStock: raw.is_in_stock,
    image: raw.images[0]?.src,
    url: raw.permalink,
    summary: summary.length > 160 ? `${summary.slice(0, 157).trimEnd()}…` : summary,
  };
}

/**
 * Produsele din categoria Eldad Kids. Lista se reîmprospătează cel mult
 * o dată pe oră. Dacă magazinul nu răspunde, întoarce o listă goală.
 */
export async function getKidsProducts(limit = 24): Promise<ShopProduct[]> {
  const url = `${ELDADSHOP_URL}/wp-json/wc/store/v1/products?category=${ELDADSHOP_KIDS_CATEGORY}&per_page=${limit}`;

  try {
    const response = await fetch(url, { next: { revalidate: 3600 } });
    if (!response.ok) return [];
    const data = (await response.json()) as StoreProduct[];
    return data.map(toProduct);
  } catch {
    return [];
  }
}
