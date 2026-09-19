# Eldad Kids — Events V1.1

Polish peste Events V1.0. Nu schimbă arhitectura modulului.

## Ce aduce V1.1

- indicator clar cu numărul de rezultate după filtrare
- disponibilitate / locuri afișate pe cardurile de eveniment
- disponibilitate afișată și în evenimentul featured
- capacitate + status locuri pe pagina individuală
- secțiune nouă „Program” cu timeline
- program separat pentru fiecare eveniment demo
- formularul arată disponibilitatea înainte de înscriere
- `autocomplete` pe datele părintelui
- scroll-margin pentru Calendar și formularul de înscriere
- polish responsive pe filtre, card footer, program și formular

## Important

Datele, capacitatea, locurile și programul sunt încă DEMO.
Nu sunt prezentate drept date reale Eldad și nu sunt salvate în backend.

## Instalare

```bash
unzip -o eldad-kids-events-v1.1-polish-update.zip -d .
rm eldad-kids-events-v1.1-polish-update.zip
npm run build
npm run dev
```

Testează:
- `/evenimente`
- schimbarea tuturor filtrelor
- `/evenimente/zi-de-bucurie-eldad-kids`
- `/evenimente/tabara-curaj`
- formularul demo pe un eveniment cu înscrieri deschise
- mobile + desktop
