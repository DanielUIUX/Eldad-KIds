# Eldad Kids V1.3.5 — Mobile Scroll + Cart Badge

Update după ultimele două screen recordings.

## 1. Cart badge
Am refăcut badge-ul cantității:
- stă complet în interiorul butonului
- numărul nu mai este tăiat
- suportă și valori cu două cifre
- iconul de cart este mutat puțin ca badge-ul să aibă spațiu
- minimum 16px păstrat

## 2. Emisiuni
Am eliminat complet textul:
`ELDAD KIDS • ON AIR`

Am inclus și fallback CSS, deci nu mai apare nici dacă browserul păstrează temporar o versiune veche a componentei.

## 3. Slidere mobile
Problema din video era senzația că sliderul „prinde” scroll-ul când derulezi vertical.

Am schimbat:
- `scroll-snap-type: x mandatory` → `x proximity`
- am eliminat extinderea sliderului în afara containerului
- am eliminat marginile negative
- nu mai folosim `overscroll-behavior: contain`
- gesturile verticale pot continua natural prin slider
- sliderul rămâne swipeable orizontal

Compoziția rămâne:
**1 card complet + aproximativ jumătate din următorul**.

Se aplică la:
- Desene
- Povești
- Evenimente / Tabere
- Shop Kids

## Instalare Codespaces

```bash
unzip -o eldad-kids-v1.3.5-mobile-scroll-cart-update.zip -d .
rm eldad-kids-v1.3.5-mobile-scroll-cart-update.zip
```

Nu este nevoie de `npm install`.
