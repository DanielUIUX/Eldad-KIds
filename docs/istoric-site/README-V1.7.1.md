# Eldad Kids V1.7.1 — Homepage Fine Polish

Update-ul continuă direcția V1.7 și aplică modificările cerute după review-ul
video.

## Ce s-a făcut

### Hero
- am scos textul `ELDAD KIDS` de deasupra titlului principal
- rândul cu beneficii este compact și aliniat pe un singur rând pe desktop:
  - Conținut pentru copii
  - Valori creștine
  - Creat cu grijă
  - PC, tabletă și telefon

### Ce găsești la Eldad Kids
- cardurile sunt puțin mai vii
- au acum un accent color discret și un hover mai clar
- păstrăm totuși direcția minimalistă

### Desene animate
- în secțiunea de homepage am trecut pe imagini reale
- cover-ul featured este foto real
- episoadele din listă folosesc și ele imagini reale
- contrastul textelor a fost corectat

### Povești
- textul featured este vizibil
- ilustrația din partea dreaptă / carduri a fost înlocuită cu imagini reale
- cardurile din listă folosesc imagini reale
- contrastul textelor a fost corectat

### Evenimente
- imagine featured reală
- cardurile din listă folosesc imagini reale
- textul rămâne clar și vizibil

### Shop
- secțiunea folosește imagini reale
- cardurile de produse au poze reale
- păstrăm stilul minimalist

### Pentru părinți
- textul și elementele importante au contrast mai bun și se citesc clar

### Slider mobile
- am eliminat blocarea agresivă pe axa X
- acum vertical page scroll trebuie să meargă când gestul începe peste slider
- păstrăm navigarea cu butoane și progress bar

## Fișiere modificate
- `src/components/Hero.tsx`
- `src/components/ExploreGrid.tsx`
- `src/components/Featured.tsx`
- `src/components/StorySection.tsx`
- `src/components/EventsSection.tsx`
- `src/components/ShopSection.tsx`
- `src/components/ParentsSection.tsx`
- `src/components/MobileCarouselController.tsx`
- `src/app/globals.css`

## Instalare

```bash
unzip -o eldad-kids-v1.7.1-homepage-fine-polish-update.zip -d .
rm eldad-kids-v1.7.1-homepage-fine-polish-update.zip
```

Nu este nevoie de `npm install`.

## Notă
Acest update este focusat pe homepage.
Pentru paginile dedicate (`/muzica`, `/desene`, `/povesti`) direcția rămâne:
imagini reale + design minimalist + culori reduse.
