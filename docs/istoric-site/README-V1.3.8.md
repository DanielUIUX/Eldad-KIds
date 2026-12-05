# Eldad Kids V1.3.8 — Carousel Axis Lock

Acum am prins exact ce descriai.

Problema nu era că sliderul are o înălțime greșită, ci că atunci când
țineai degetul apăsat pe card și făceai swipe, telefonul permitea și
componenta verticală a gestului. De aici senzația de „scroll vertical”
în interiorul zonei sliderului.

## Ce face V1.3.8

Dacă gestul începe PE slider:
- stânga / dreapta → swipe slider
- sus / jos → pagina NU se mișcă până nu ridici degetul

Pentru scroll vertical al homepage-ului, gestul trebuie început în afara
zonei sliderului.

## Tehnic

- `touch-action: pan-x`
- `overflow-y: hidden`
- momentum nativ al telefonului pentru swipe
- scroll-snap orizontal
- am eliminat drag-ul custom JS
- butoanele înainte/înapoi rămân
- progress bar-ul și contorul rămân sincronizate

Se aplică la:
- Desene
- Povești
- Evenimente / Tabere
- Shop Kids

## Instalare Codespaces

```bash
unzip -o eldad-kids-v1.3.8-carousel-axis-lock-update.zip -d .
rm eldad-kids-v1.3.8-carousel-axis-lock-update.zip
```

Nu este nevoie de `npm install`.
