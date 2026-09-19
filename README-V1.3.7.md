# Eldad Kids V1.3.7 — Carousel Navigation + Progress

Update pentru swipe-urile mobile din:
- Desene animate
- Povești
- Evenimente / Tabere
- Shop Kids

## Swipe îmbunătățit

V1.3.7 nu mai alege cardul doar după poziția finală.

Acum ține cont de:
- distanța swipe-ului
- viteza swipe-ului (flick)
- direcția gestului
- indexul cardului de la care ai pornit

Un swipe scurt dar rapid merge natural la următorul card, iar o mișcare mică
accidentală revine la cardul curent.

Scroll-ul vertical rămâne prioritar și nu este blocat.

## Navigatoare

Sub fiecare slider pe mobile există acum:
- buton Înapoi
- progress bar
- indicator `01 / 03`
- buton Înainte

Butoanele se dezactivează corect la primul / ultimul element.

Progress bar-ul folosește culoarea secțiunii:
- Desene / Shop: roz Eldad
- Povești: violet
- Evenimente: portocaliu

## Instalare Codespaces

```bash
unzip -o eldad-kids-v1.3.7-carousel-navigation-update.zip -d .
rm eldad-kids-v1.3.7-carousel-navigation-update.zip
```

Nu este nevoie de `npm install`.

## Fișiere
- `src/components/MobileCarouselController.tsx`
- `src/app/globals.css`
