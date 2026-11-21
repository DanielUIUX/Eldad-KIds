// Produsele din Eldad Shop, citite din magazinul eldadshop.ro prin API-ul public
// (la fel ca pe site, în src/lib/eldadshop.ts). Nu trimitem date acolo: comanda se face pe site.
import { useEffect, useState } from "react";

import { useOnline } from "@/utils/connection";

export const ELDADSHOP_URL = "https://eldadshop.ro";
/** 77 = categoria „Cărți pentru copii”. */
const KIDS_CATEGORY = 77;

export type ShopProduct = {
  id: number;
  name: string;
  price: string;
  regularPrice?: string;
  inStock: boolean;
  image?: string;
  url: string;
};

type StoreProduct = {
  id: number;
  name: string;
  permalink: string;
  is_in_stock: boolean;
  on_sale: boolean;
  images: { src: string }[];
  prices: { price: string; regular_price: string; currency_minor_unit: number };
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

function formatLei(minor: string, unit: number) {
  const value = Number(minor) / 10 ** unit;
  return `${value.toFixed(2).replace(".", ",")} lei`;
}

function toProduct(raw: StoreProduct): ShopProduct {
  const unit = raw.prices.currency_minor_unit;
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
  };
}

export async function fetchKidsProducts(limit = 12): Promise<ShopProduct[]> {
  const url = `${ELDADSHOP_URL}/wp-json/wc/store/v1/products?category=${KIDS_CATEGORY}&per_page=${limit}`;
  const response = await fetch(url);
  if (!response.ok) throw new Error(`Shop: ${response.status}`);
  return ((await response.json()) as StoreProduct[]).map(toProduct);
}

/**
 * Produsele pentru ecrane. `status`: se încarcă, gata, fără internet sau eroare (site căzut).
 * Când revine internetul, se încarcă din nou singure.
 */
export function useKidsProducts(limit = 12) {
  const online = useOnline();
  const [state, setState] = useState<{ status: "loading" | "ready" | "error"; products: ShopProduct[] }>({
    status: "loading",
    products: [],
  });

  useEffect(() => {
    if (!online) return;
    let alive = true;
    fetchKidsProducts(limit)
      .then((products) => alive && setState({ status: "ready", products }))
      .catch(() => alive && setState({ status: "error", products: [] }));
    return () => {
      alive = false;
    };
  }, [limit, online]);

  const status: "loading" | "ready" | "offline" | "error" =
    !online && state.status !== "ready" ? "offline" : state.status;
  return { status, products: state.products };
}

/** „Heidi – Johanna Spyri” → „Heidi” (ca în Figma). */
export function shortProductName(name: string) {
  return name.split(" – ")[0];
}
