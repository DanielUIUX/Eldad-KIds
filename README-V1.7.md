# Eldad Kids V1.7 — Minimal Kids Homepage Polish

Acesta este un redesign vizual al homepage-ului, fără să schimbăm arhitectura
funcțională construită până acum.

## Direcția nouă

Homepage-ul devine:
- mai minimalist
- mai aerisit
- mai puțin colorat
- mai apropiat de un produs digital premium
- în continuare potrivit pentru copii

### Paletă
Folosim în principal:
- alb / crem cald
- charcoal
- roz Eldad ca accent principal
- teal și tonuri naturale doar foarte rar

Am eliminat folosirea simultană a cyan + pink + yellow + violet în aproape
fiecare secțiune.

## Ce s-a schimbat

### Structură
- `WorldStrip` a fost eliminat din homepage
- pagina are mai puține opriri vizuale și curge mai natural

### Hero
- fotografia rămâne elementul principal
- am eliminat doodle-urile, swoosh-urile și excesul de decorații
- floating cards devin neutre
- copy-ul este puțin mai direct

### Descoperă
- toate cele 4 carduri folosesc același limbaj vizual
- fundaluri albe / neutre
- culoarea apare doar în detalii mici
- mai puțin aspect de „4 template-uri diferite”

### Desene / Muzică / Povești / Evenimente / Shop
- suprafețe mai calme
- umbre mai discrete
- ilustrații cu palete reduse
- am eliminat label-uri demo și note tehnice vizibile
- Shop nu mai folosește carduri rainbow

### Pentru părinți + Footer
- rămân dark, dar sunt mai liniștite
- mai puține decorații și animații permanente

### Motion
- păstrăm animațiile de intrare care au ieșit bine
- scoatem mișcările decorative continue și efectele gloss/3D care făceau
  designul să pară prea generat / prea încărcat

## Instalare Codespaces

```bash
unzip -o eldad-kids-v1.7-minimal-home-polish-update.zip -d .
rm eldad-kids-v1.7-minimal-home-polish-update.zip
```

Nu este nevoie de `npm install`.

## Fișiere
- `src/app/page.tsx`
- `src/app/globals.css`
- `src/components/Hero.tsx`
- `src/components/ExploreGrid.tsx`

După instalare verifică homepage-ul complet desktop + mobile înainte să
modificăm și mai mult secțiunile individuale.
