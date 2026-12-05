# Eldad Kids — Shop Kids V1.3 Cart Polish

Polish local peste V1.2, fără să schimbăm arhitectura Shop Kids.

## Cart Drawer

- animație mai fluidă și mai premium
- header mai clar cu număr produse + status „salvat automat”
- carduri de produs cu spacing și ierarhie îmbunătățite
- produsul adăugat recent este evidențiat discret
- preț unitar și total pe linie mai ușor de citit
- footer compact cu subtotal + două CTA-uri
- scrollbar discret pentru coșuri lungi
- safe-area mai bun pe mobile
- focus trap în drawer
- ESC continuă să închidă drawer-ul
- după închidere, focusul revine pe butonul de unde ai deschis coșul

## Notificare add-to-cart

- thumbnail-ul produsului
- check vizual
- numele produsului
- bară de progres până la dispariția toast-ului
- poziționare care nu se suprapune peste drawer pe desktop
- layout full-width controlat pe mobil

## Checkout mobile

- pașii Coș / Date / Plată rămân lizibili
- inputs puțin mai mari
- spacing mai bun între secțiuni
- CTA-ul demo rămâne accesibil jos pe mobile
- contrast și text minimum 16px păstrate

## Instalare

```bash
unzip -o eldad-kids-shop-v1.3-cart-polish-update.zip -d .
rm eldad-kids-shop-v1.3-cart-polish-update.zip
npm run build
npm run dev
```

## Test

1. `/shop`
2. Adaugă produs → toast + drawer
3. Adaugă același produs încă o dată
4. + / - / remove
5. deschide și închide coșul din navbar
6. X / backdrop / ESC
7. coș cu 4-5 produse și scroll intern
8. `/shop/checkout` pe mobil
