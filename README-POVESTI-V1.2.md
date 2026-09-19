# Eldad Kids — Povești V1.2 Bible Stories + Card Actions

Update strict local. NU schimbă layout-ul aprobat al paginii `/povesti`.

## Cardurile

Acum fiecare card are două butoane egale și clare:

- `Citește` — buton outline
- `Ascultă` — buton dark

Ambele au aceeași dimensiune, aliniere și greutate vizuală.

## Conținutul poveștilor

Poveștile sunt acum relatări biblice, repovestite pe înțelesul copiilor:

1. David și uriașul Goliat — 1 Samuel 17
2. Daniel în groapa cu lei — Daniel 6
3. Isus potolește furtuna — Marcu 4:35–41
4. Samuel Îl ascultă pe Dumnezeu — 1 Samuel 3:1–10
5. Isus hrănește mulțimea — Ioan 6:1–13
6. Zacheu și întâlnirea cu Isus — Luca 19:1–10

Fiecare are:
- relatarea pentru copii
- referința biblică
- morală
- 3 întrebări pentru familie

## Comportament păstrat

- `Citește` → pagina dedicată `/povesti/[slug]`
- `Ascultă` → playerul pornește direct pe pagina `/povesti`
- în pagina dedicată există în continuare `Citește / Ascultă`

## Instalare

```bash
unzip -o eldad-kids-povesti-v1.2-bible-stories-update.zip -d .
rm eldad-kids-povesti-v1.2-bible-stories-update.zip
npm run build
npm run dev
```
