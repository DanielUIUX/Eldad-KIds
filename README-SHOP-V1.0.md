# Eldad Kids — Shop Kids V1.0

Prima versiune completă a modulului Shop Kids.

## Include

- `/shop` — catalog premium și responsive
- căutare funcțională
- filtre pe categorii
- sortare după preț
- 6 produse demo locale
- `/shop/[slug]` — pagină individuală de produs
- cantitate + „Adaugă în coș”
- coș persistent în `localStorage`
- counter real în navbar
- `/shop/cos` — coș cu quantity + remove + clear
- `/shop/checkout` — checkout DEMO pentru validarea UI
- checkout-ul NU procesează plăți și NU salvează comenzi
- Shop Kids rămâne separat de Eldad Shop

## Important

Produsele, prețurile, stocul și livrarea sunt demonstrative în V1.0.
Nu sunt prezentate drept catalog comercial real.

## Instalare

```bash
unzip -o eldad-kids-shop-v1.0-update.zip -d .
rm eldad-kids-shop-v1.0-update.zip
npm run build
npm run dev
```

## Test rapid

- `/shop`
- caută „rucsac”
- schimbă toate filtrele
- sortează crescător/descrescător
- intră pe `/shop/rucsac-eldad-kids`
- adaugă 2 produse
- verifică counter-ul din navbar
- `/shop/cos`
- modifică quantity / elimină produs
- `/shop/checkout`
- refresh pe orice pagină și verifică dacă rămâne coșul

După validare vizuală facem Shop Kids V1.1 polish.
