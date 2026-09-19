# Eldad Kids — Emisiuni V1.1 Polish

Polish peste Emisiuni V1.0.

## Listing `/emisiuni`

- toolbar mai compact și mai bine aliniat
- counter rezultate integrat mai natural
- featured card cu micro-interacțiune discretă
- număr episoade pe featured și carduri
- footer util pe card: primul episod + CTA
- spacing și ierarhie îmbunătățite
- mobile păstrează scroll nativ pentru filtre
- reduced-motion respectat

## Pagina individuală

- indicator clar cu numărul de episoade
- layout nou cu preview + lista episoadelor
- selecția episodului este acum funcțională
- episodul activ este evidențiat
- preview-ul actualizează:
  - titlul
  - descrierea
  - durata
  - numărul episodului
- playerul rămâne explicit DEMO
- nu pornim video fals și nu pretindem că avem conținut oficial

## Instalare

```bash
unzip -o eldad-kids-emisiuni-v1.1-polish-update.zip -d .
rm eldad-kids-emisiuni-v1.1-polish-update.zip
npm run build
npm run dev
```

## Test

- `/emisiuni`
- search + filtre
- `/emisiuni/clubul-curajului`
- schimbă EP. 01 / EP. 02 / EP. 03
- verifică actualizarea preview-ului
- desktop + mobile
