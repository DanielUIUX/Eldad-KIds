# Eldad Kids — Shop Kids V1.1 Polish

Polish peste Shop Kids V1.0, fără schimbarea arhitecturii comerciale.

## Ce aduce V1.1

- toolbar-ul catalogului este mai compact și mai coerent vizual
- feedback mai clar pentru filtrare și numărul de produse
- carduri produse cu hover/focus mai premium
- feedback „Adăugat” mai sigur și cleanup pentru timeout
- pagina produsului afișează totalul după cantitate
- mesaj clar că coșul este salvat local în browser
- secțiune „Poate îți mai place” cu produse similare
- coșul afișează mai clar prețul unitar și totalul pe produs
- acțiuni mai clare în coș
- checkout cu indicator vizual Coș → Date → Plată
- formularul checkout este împărțit în secțiuni mai ușor de scanat
- reduced-motion și focus states păstrate
- minimum 16px pentru textele funcționale
- mobile responsive rafinat

## Important

- Produsele și prețurile sunt încă DEMO.
- Checkout-ul NU procesează plăți.
- NU se creează comenzi reale.
- Coșul rămâne doar în `localStorage` pe dispozitivul/browserul curent.

## Instalare

```bash
unzip -o eldad-kids-shop-v1.1-polish-update.zip -d .
rm eldad-kids-shop-v1.1-polish-update.zip
npm run build
npm run dev
```

## Test

1. `/shop`
2. filtre + search + sortare
3. quick add din card
4. `/shop/rucsac-eldad-kids`
5. schimbă cantitatea și verifică totalul
6. verifică produsele similare
7. `/shop/cos`
8. quantity / remove / refresh
9. `/shop/checkout`
10. desktop + mobile
