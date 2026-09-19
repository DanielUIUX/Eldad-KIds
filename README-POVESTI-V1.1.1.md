# Eldad Kids — Povești V1.1.1 Layout Restore

Corecție locală după feedback.

## Ce NU se schimbă

Pagina `/povesti` revine la layout-ul și cardurile aprobate anterior:
- hero-ul anterior
- featured book visual
- colecțiile anterioare
- cardurile abstracte anterioare
- spacing / grid / culori neschimbate

## Ce se schimbă strict funcțional

- `Citește` dintr-un card → deschide `/povesti/[slug]`
- `Ascultă` dintr-un card → pornește direct playerul de jos
- playerul folosește citirea vocală a browserului / dispozitivului
- hero `Citește povestea` → pagina dedicată
- hero `Ascultă povestea` → pornește playerul
- pagina dedicată a poveștii rămâne cea din V1.1:
  - Citește
  - Ascultă
  - font +/-
  - morală biblică
  - întrebări pentru familie

## Instalare

```bash
unzip -o eldad-kids-povesti-v1.1.1-layout-restore.zip -d .
rm eldad-kids-povesti-v1.1.1-layout-restore.zip
npm run build
npm run dev
```

## Test

1. `/povesti` — verifică să fie layout-ul/cardurile vechi.
2. Apasă `Citește` pe un card — trebuie să intre în pagina dedicată.
3. Revino la `/povesti`.
4. Apasă `Ascultă` — trebuie să apară playerul și să înceapă citirea.
5. În pagina dedicată verifică din nou `Citește / Ascultă`.
