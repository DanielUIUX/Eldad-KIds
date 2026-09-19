# Eldad Kids V1.3.3 — Fluidity + Mobile Shop

Update după analiza ultimului screen recording.

## Shop pe mobile
Sliderul a fost simplificat intenționat:
- fără scale pentru cardul activ
- fără opacity pe cardurile vecine
- fără reveal / tilt / gloss pe produsele din slider
- se vede **un produs complet + aproximativ jumătate din următorul**
- scroll-snap rămâne, deci swipe-ul se oprește frumos pe fiecare produs

Ideea este ca utilizatorul să înțeleagă sliderul din compoziție, nu din animații.

## Fluiditate / aer
Am redus senzația de homepage aglomerat prin:
- mai mult spațiu vertical între secțiuni
- mai mult spațiu între heading și conținutul principal
- umbre mai discrete
- animații permanente mai lente și mai subtile
- eliminarea unor note explicative secundare pe mobile
- mai mult spațiu între cardurile secundare
- mai puține forme decorative pe ecrane mici

Animațiile de intrare care ți-au plăcut rămân.

## Instalare Codespaces

```bash
unzip -o eldad-kids-v1.3.3-fluidity-mobile-shop-update.zip -d .
rm eldad-kids-v1.3.3-fluidity-mobile-shop-update.zip
```

Nu este nevoie de `npm install`.

## Fișiere
- `src/components/HomeMotion.tsx`
- `src/app/globals.css`
