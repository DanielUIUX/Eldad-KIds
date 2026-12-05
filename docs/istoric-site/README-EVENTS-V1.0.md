# Eldad Kids — Events V1.0

Prima versiune completă a modulului Evenimente.

## Ce include

- `/evenimente` reconstruit complet
- hero dedicat Events, coerent cu Muzică / Desene / Povești
- eveniment principal în hero
- filtre reale în UI:
  - Toate
  - Evenimente copii
  - Tabere
  - Muzică & concerte
  - Evanghelizări
- calendar cu 6 evenimente demo
- carduri responsive cu:
  - status
  - dată
  - oră
  - locație
  - vârstă
- secțiune dedicată explicației că Taberele sunt un tip de Eveniment
- secțiune Pentru părinți
- pagini individuale `/evenimente/[slug]`
- detalii complete pentru fiecare eveniment
- UI demo pentru înscriere prin părinte
- `/tabere` redirecționează către `/evenimente?tip=tabere`
- 6 ilustrații placeholder locale, fără dependențe externe

## Important

Datele evenimentelor sunt demonstrative. UI-ul spune clar acest lucru.

Formularul de înscriere este momentan doar demonstrație de interfață și NU
salvează date. Backend-ul îl conectăm ulterior la Supabase.

## Reguli UI/UX păstrate

- minimum 16px pentru text funcțional
- butoane/CTA 18px
- contrast verificat pe fundal deschis și închis
- fără elemente decorative care imită funcții inexistente
- mobile-first
- filtrele mobile folosesc scroll nativ
- fără touch axis-lock sau pointer capture

## Instalare

```bash
unzip -o eldad-kids-events-v1.0-update.zip -d .
rm eldad-kids-events-v1.0-update.zip
npm run build
```

După build:
- `/evenimente`
- `/evenimente/zi-de-bucurie-eldad-kids`
- `/evenimente/tabara-curaj`
- `/tabere`
