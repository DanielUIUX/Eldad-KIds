# Eldad Kids V1.3.2 — UI + Motion Fixes

Update făcut după testarea V1.3.1 pe homepage și analiza screen recording-ului.

## Fix critic: titlurile secțiunilor

În V1.3.1, animația `clip-path` putea rămâne în starea ascunsă pe anumite
browser-e / tablete dacă IntersectionObserver rata momentul intrării în viewport.

V1.3.2 schimbă sistemul:
- titlurile sunt **vizibile permanent by default**
- animația este doar un enhancement
- dacă JS / observer-ul nu rulează, titlul rămâne vizibil
- păstrăm un reveal mai premium cu mask + blur + translate

## Navbar

Pe desktop:
- logo = stânga
- meniul = perfect centrat
- cart + „Pentru părinți” = lipite de partea dreaptă a containerului
- spațiul mare inutil din dreapta dispare

## Motion polish nou

- kicker-ele secțiunilor au reveal separat
- CTA arrows au micro-motion
- cardurile importante primesc un gloss sweep discret la hover
- conținutul featured are un mic secondary settle după intrarea secțiunii
- indicatorul de swipe Shop are motion subtil

## Buton „Sus”

- apare după aproximativ 620px de scroll
- smooth scroll până sus
- ring-ul exterior arată progresul în pagină
- desktop: icon + „Sus”
- mobile: icon-only, poziționat deasupra floating player-ului

## Instalare Codespaces

```bash
unzip -o eldad-kids-v1.3.2-ui-motion-fixes-update.zip -d .
rm eldad-kids-v1.3.2-ui-motion-fixes-update.zip
```

Nu este nevoie de `npm install`.

## Fișiere
- `src/components/HomeMotion.tsx`
- `src/components/ScrollToTop.tsx`
- `src/app/page.tsx`
- `src/app/globals.css`
