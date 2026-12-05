# Eldad Kids

Un singur proiect cu două părți: **site-ul** și **aplicația**.

| Folder | Ce e | Cu ce e făcut | Unde ajunge |
|---|---|---|---|
| [`site/`](site/) | Site-ul Eldad Kids | Next.js | Vercel (proiectul `eldad-ki-ds`, Root Directory = `site`) |
| [`mobile/`](mobile/) | Aplicația de telefon | Expo (React Native) | Expo Go / EAS (Android) |
| [`figma-plugin/`](figma-plugin/) | Pluginul care desenează aplicația în Figma | JavaScript + Python | Figma |
| [`docs/`](docs/) | Specificații, texte pentru magazin, istoricul versiunilor site-ului | Markdown | – |

## Pornire rapidă (din rădăcina proiectului)

```bash
npm run site        # pornește site-ul pe http://localhost:3000
npm run app         # pornește aplicația (scanezi codul QR cu Expo Go)
npm run site:build  # verifică dacă site-ul se construiește fără erori
```

Prima dată, pe un calculator nou: `npm run install:all`.

## Ce au în comun

- **Pozele, ilustrațiile, vocile și coperțile** stau o singură dată, în `site/public/eldad-kids/`. Aplicația le ia de acolo (vezi `mobile/metro.config.js`).
- **Conținutul** (povești, cântece, evenimente) e în `site/src/data/` pentru site și în `mobile/src/data/` pentru aplicație.

## Unde se publică

- Munca se urcă în repo-ul echipei: `Misiunea-Eldad/EldadKidsApp`.
- Site-ul live se actualizează când `main` este copiat în `DanielUIUX/Eldad-KIds` (de acolo îl ia Vercel).
