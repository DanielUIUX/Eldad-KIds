# Eldad Kids V1.3 — Homepage Polish

Am folosit și walkthrough-ul video trimis pentru polish-ul ultimei părți a homepage-ului.

## Decizii aplicate

### Evenimente
- vechea secțiune Evenimente V1.2.6 nu mai este randată
- vechea direcție vizuală Tabere V1.2.7 devine modulul principal **Evenimente & experiențe**
- Tabere este categorie în Evenimente, alături de:
  - Evenimente copii
  - Evanghelizări
  - Muzică & concerte
- `Tabere` este scos din navbar

### Shop Kids
- Shop Kids este acum tratat ca **magazin complet separat**
- am eliminat mesajele despre checkout prin Eldad Shop
- mesajul pregătește catalog, coș și checkout propriu
- pe mobil produsele sunt acum **slider orizontal / swipe**
- sliderul folosește scroll-snap și funcționează fără bibliotecă suplimentară

### Typography / UI
Rămâne regula:
- text minim 16px
- body 16px
- linkuri 16px
- titluri grupuri 18px
- butoane / CTA 18px

### Pentru părinți
- cele 3 carduri sunt aliniate și centrate mai echilibrat

### Footer
- refăcut mai compact
- linkuri 16px
- titluri coloane 18px
- CTA 18px
- logo mai controlat pe mobil
- mai mult spațiu de siguranță față de floating player

## Instalare Codespaces

```bash
unzip -o eldad-kids-v1.3-homepage-polish-update.zip -d .
rm eldad-kids-v1.3-homepage-polish-update.zip
```

Nu este nevoie de `npm install`.
