# Eldad Kids V1.7.6 — Carousel Polish + Contrast Guard

## Regula UI/UX introdusă

De aici înainte:
- orice text se verifică pe fundalul REAL pe care apare
- heading/body/description trebuie să rămână lizibile
- nu introducem butoane, badge-uri sau texte decorative fără rol clar
- evităm white-on-light / dark-on-dark
- homepage-ul păstrează minimum 16px pentru textele funcționale

## Fix vizibil din screenshot

În secțiunea Povești, pe mobile:
- `MAI MULTE POVEȘTI` nu mai este aproape alb pe fundal deschis
- `Alege povestea de azi.` este dark și clar
- metadata cardurilor are contrast corect

Am întărit aceeași regulă și pentru:
- Desene animate
- Evenimente
- Shop
- Pentru părinți

## Carousel polish

Toate caruselele homepage-ului folosesc acum strict modelul nativ care funcționează
în `/muzica` și `/desene`:

- flex row
- 12px gap
- overflow-x auto
- card 74% pe mobile
- scrollbar ascuns
- momentum nativ
- fără JS pentru swipe
- fără pointer capture
- fără preventDefault
- fără axis lock
- fără snap forțat
- fără progress/navigation din vechiul sistem

Pe telefoane foarte înguste cardul este 72% pentru un preview mai clar al următorului.

## Instalare

```bash
unzip -o eldad-kids-v1.7.6-carousel-polish-contrast-guard-update.zip -d .
rm eldad-kids-v1.7.6-carousel-polish-contrast-guard-update.zip
```

Nu este nevoie de `npm install`.
