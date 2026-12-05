# Eldad Kids V1.7.4 — Feature Placeholders + Shop Fix

Continuă peste V1.7.3.

## Ce am schimbat

### Desene animate
- am înlocuit imaginile foto din secțiunea `Povești care prind viață` cu **placeholdere custom**
- am pus placeholder și pe cardul mare principal
- am pus placeholder și pe cele 3 carduri din `Episoade pentru următoarea aventură`
- astfel zona rămâne coerentă până când adăugăm conținutul real

### Shop Kids
- am corectat cardul mare din secțiunea Shop
- partea din stânga a revenit la fundal **închis**, ca în variantele bune de dinainte
- textele, punctele și pill-ul sunt din nou vizibile corect pe fundalul închis
- partea ilustrată din dreapta rămâne separată și deschisă la culoare

## Fișiere modificate
- `src/components/Featured.tsx`
- `src/app/globals.css`

## Fișiere noi
- `public/eldad-kids/desene/featured-curajul-care-creste.svg`
- `public/eldad-kids/desene/episode-01.svg`
- `public/eldad-kids/desene/episode-02.svg`
- `public/eldad-kids/desene/episode-03.svg`

## Instalare
```bash
unzip -o eldad-kids-v1.7.4-feature-placeholders-shop-fix-update.zip -d .
rm eldad-kids-v1.7.4-feature-placeholders-shop-fix-update.zip
npm run dev
```
