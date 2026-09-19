# Eldad Kids — Visual System V3.1 Balanced

Corecție peste Visual System V3 după QA vizual.

## Regula finală

Separăm **UI-ul** de **conținutul vizual**:

- UI / suprafețe mari: simplu, aerisit, fără fundaluri decorative agresive
- hero-urile modulelor: rămân plate / deschise, exact ca în V3
- acțiuni și controale: neutral + Eldad pink, cyan doar ca accent secundar
- fotografii, cover-uri, ilustrații și demo artwork: își păstrează culorile originale

## Ce repară acest update

- homepage-ul revine EXACT la starea aprobată înainte de V3
- cover-urile colorate din Muzică revin
- cover-urile / cardurile colorate din Povești revin
- ilustrația mare a poveștii revine
- imaginile din Events nu mai sunt acoperite de un strat opac
- imaginile din Desene și Emisiuni își recapătă overlay-ul corect
- imaginile din paginile detail își recapătă contrastul corect
- iconița playerului global revine pink, ca înainte
- vizualul secțiunii Părinți de pe homepage revine complet

## Ce NU se schimbă

- hero-urile simplificate din V3
- navbar-ul
- layout-urile aprobate
- responsive
- carousels / swipe
- cart drawer
- funcționalitatea playerelor
- datele / conținutul

## Important

Gradientele sunt permise din nou **doar în artwork / cover / overlay de imagine**, unde fac parte din ilustrație sau sunt necesare pentru lizibilitate. Nu le folosim ca decor gratuit pe hero-uri.

## Instalare

```bash
unzip -o eldad-kids-visual-system-v3.1-balanced-update.zip -d .
rm eldad-kids-visual-system-v3.1-balanced-update.zip
npm run build
npm run dev
```

## QA recomandat

Verifică în special:
- homepage: player + secțiunea Părinți + cardurile
- `/muzica`: cover/playlist colorate, hero flat
- `/povesti`: book art + toate cardurile colorate, hero flat
- `/evenimente`: imaginea featured vizibilă, hero flat
- `/desene`: imaginile din serii vizibile
- `/emisiuni`: covers vizibile
- paginile detail: overlay corect peste imagine
