# Eldad Kids — Emisiuni V1.0

Prima versiune completă a modulului Emisiuni.

## Include

- `/emisiuni`
- hero premium cu emisiune featured
- search funcțional
- filtre:
  - Toate
  - Biblia pe înțelesul copiilor
  - Muzică
  - Aventură & joc
  - Pentru familie
- 6 emisiuni demo
- carduri responsive cu:
  - categorie
  - vârstă
  - durată
  - badge
- `/emisiuni/[slug]`
- pagină individuală de emisiune
- listă episoade
- durată și descriere pentru fiecare episod
- structură pregătită pentru player video real
- secțiune dedicată părinților
- 6 cover-uri locale, fără dependențe externe

## Important

Conținutul și episoadele sunt demonstrații UI.
Butoanele Play NU pornesc încă video real.

## Instalare

```bash
unzip -o eldad-kids-emisiuni-v1.0-update.zip -d .
rm eldad-kids-emisiuni-v1.0-update.zip
npm run build
npm run dev
```

## Test

- `/emisiuni`
- search
- toate filtrele
- `/emisiuni/clubul-curajului`
- `/emisiuni/biblia-pentru-mine`
- desktop + mobile
