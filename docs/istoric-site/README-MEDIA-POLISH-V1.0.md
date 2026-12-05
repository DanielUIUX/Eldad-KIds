# Eldad Kids — Media Polish V1.0

Update pentru:
- Desene animate
- Muzică
- Povești

## Desene animate — schimbare majoră de arhitectură

Desenele sunt acum organizate exact pe modelul potrivit pentru produs:

SERIE → MAI MULTE EPISOADE

### `/desene`
- hero nou
- 4 serii demo
- search
- filtre după vârstă
- număr de episoade pe fiecare serie
- primul episod afișat în card
- vârstă și durată clare

### `/desene/[slug]`
- pagină individuală pentru fiecare serie
- preview mare
- listă completă de episoade
- selectarea episodului este funcțională
- preview-ul se actualizează
- fiecare episod are:
  - număr
  - titlu
  - durată
  - descriere
  - ideea principală
- player video explicit DEMO

Serii demo:
- Aventuri cu sens
- Povești animate
- Eldad Kids Mini
- Eroi din Biblie

Sunt incluse 4 cover-uri SVG locale noi.

## Muzică — polish

- search cu buton clear
- toolbar mai coerent
- filtre cu aria-pressed
- counter rezultate
- active track mai evident
- empty state cu reset
- mobile filters cu scroll nativ

## Povești — polish

- povestea selectată actualizează featured-ul
- Read / Listen lucrează pe povestea selectată
- audio dock afișează povestea corectă
- search cu clear
- counter rezultate
- povestea selectată este evidențiată
- empty state cu reset
- filtre mobile cu scroll nativ

## Important

Toate seriile, episoadele, poveștile și piesele rămân conținut DEMO unde nu există încă date oficiale conectate.

## Instalare

```bash
unzip -o eldad-kids-media-polish-v1.0-update.zip -d .
rm eldad-kids-media-polish-v1.0-update.zip
npm run build
npm run dev
```

## Test

### Desene
- `/desene`
- search + toate filtrele
- `/desene/aventuri-cu-sens`
- `/desene/eroi-din-biblie`
- selectează toate episoadele

### Muzică
- `/muzica`
- search
- filtre
- play/pause
- next/previous
- empty search

### Povești
- `/povesti`
- selectează poveste diferită
- Citește
- Ascultă
- verifică titlul în audio dock
- search + filtre

Testează desktop + mobile.
