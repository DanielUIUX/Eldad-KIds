# Eldad Kids V1.3.6 — Carousel Gesture Fix

Am analizat atent ultimul video. Problema se vede clar: când swipe-ul începe
în dreptul unui slider, Android Chrome poate bloca axa gestului pe acel
`overflow-x`, iar scroll-ul vertical al paginii pare că se oprește pentru
durata gestului.

V1.3.5 a redus problema, dar nu putea elimina complet comportamentul nativ al
browserului.

## Ce schimbă V1.3.6

Nu mai lăsăm browserul să gestioneze touch-ul orizontal al sliderelor.

### Vertical
`touch-action: pan-y`

Browserul primește direct gestul vertical și pagina continuă să deruleze
normal chiar dacă degetul pornește deasupra unui card din slider.

### Orizontal
Un mic controller JS preia DOAR gesturile clar orizontale:
- detectează direcția după primii ~9px
- dacă gestul este vertical sau diagonal spre vertical → NU atinge sliderul
- dacă este clar orizontal → mută sliderul
- la ridicarea degetului îl aliniază fluid la cel mai apropiat card

### Important
- CSS native `scroll-snap` este dezactivat pe touch mobile
- snap-ul este făcut controlat din JS
- nu se schimbă designul sliderelor
- rămâne compoziția `1 card + aproximativ jumătate din următorul`

Se aplică:
- Desene
- Povești
- Evenimente / Tabere
- Shop Kids

## Instalare Codespaces

```bash
unzip -o eldad-kids-v1.3.6-carousel-gesture-fix-update.zip -d .
rm eldad-kids-v1.3.6-carousel-gesture-fix-update.zip
```

Nu este nevoie de `npm install`.

## Fișiere
- `src/components/MobileCarouselController.tsx`
- `src/app/page.tsx`
- `src/app/globals.css`
