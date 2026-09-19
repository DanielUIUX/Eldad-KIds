# Eldad Kids V1.7.3 — Story / Events / Visibility Fixes

Continuă peste V1.7.2 și rezolvă observațiile noi:

## Ce am schimbat

### Povești
- am înlocuit coverul principal cu o variantă mai clară pentru **David și Goliat**
- am refăcut cardurile de povești cu imagini mai animate / ilustrative:
  - David și Goliat
  - Daniel în groapa cu lei
  - Isus liniștește furtuna
- am scos iconul care apărea peste coverul cardurilor de povești

### Evenimente
- am înlocuit cele 3 carduri mici cu covere dedicate:
  - **Zi de bucurie Eldad Kids** → copii bucuroși / joacă
  - **Cântăm împreună LIVE** → cover inspirat din zona Eldad Kids Music
  - **O zi cu sens** → copil zâmbitor / atmosferă caldă
- astfel nu mai apar zonele cu imagine lipsă / broken image

### Shop
- la cardul mare din secțiunea Shop am revenit la direcția vizuală mai apropiată de prima versiune
- am scos ilustrația mare precedentă și am readus varianta tip bag / concept simplu

### Pentru părinți
- am întărit vizibilitatea titlului principal
- am făcut mai vizibile și titlurile / textele din cele 3 carduri de jos

## Fișiere modificate
- `src/components/Featured.tsx`
- `src/components/StorySection.tsx`
- `src/components/EventsSection.tsx`
- `src/components/ShopSection.tsx`
- `src/app/globals.css`

## Fișiere noi
- `public/eldad-kids/stories/david-goliath-animated.svg`
- `public/eldad-kids/stories/daniel-lions-animated.svg`
- `public/eldad-kids/stories/jesus-storm-animated.svg`
- `public/eldad-kids/events/zi-de-bucurie.svg`
- `public/eldad-kids/events/cantam-impreuna-live.svg`
- `public/eldad-kids/events/o-zi-cu-sens.svg`

## Instalare
```bash
unzip -o eldad-kids-v1.7.3-story-events-visibility-update.zip -d .
rm eldad-kids-v1.7.3-story-events-visibility-update.zip
npm run dev
```
