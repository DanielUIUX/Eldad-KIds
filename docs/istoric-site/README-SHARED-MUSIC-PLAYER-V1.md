# Eldad Kids — Shared Music Player V1

Update pentru un singur player muzical global și sincronizat.

## Ce se schimbă

### 1. Homepage + Muzică folosesc ACELAȘI player
Playerul mic vechi de pe homepage este eliminat.

Playerul global folosește designul playerului din pagina Muzică și păstrează
aceeași stare între navigări:
- piesa curentă
- Play / Pause
- poziția în piesă
- volum
- mute
- shuffle

### 2. Toate controalele muzicale sunt conectate
Pe homepage:
- mini-playerul din secțiunea Muzică
- lista de 4 melodii
- playerul global

Pe `/muzica`:
- playerul featured
- lista de melodii
- playerul global

Toate controlează aceeași stare.

### 3. Player global
Butoane funcționale:
- Shuffle on/off
- Previous
- Play / Pause
- Next
- Stop + reset la 0:00
- Volume
- Mute
- slider volum
- seek din progress bar

Pe mobil playerul are controalele pe două rânduri, astfel încât nu ascundem
Previous / Next / Stop / Volume.

### 4. Poveștile rămân SEPARATE
Pe `/povesti` și `/povesti/[slug]` playerul global de muzică este ascuns și
muzica este pusă pe pauză.

Playerul de povești rămâne separat și apare doar atunci când utilizatorul alege
`Ascultă`, exact cum era stabilit.

### 5. Pregătit pentru audio real
Track-urile actuale sunt încă demo și nu au URL-uri audio oficiale.

Contextul nou suportă deja:
`audioSrc?: string`

Când introducem fișierele sau URL-urile reale, playerul folosește automat un
element HTML `<audio>` și controalele de volum / seek / next / previous rămân
aceleași.

Până atunci, UI-ul playerului, timpul, seek-ul și toate stările sunt funcționale
în mod demo.

## Instalare

```bash
unzip -o eldad-kids-shared-music-player-v1-update.zip -d .
rm eldad-kids-shared-music-player-v1-update.zip
npm run build
npm run dev
```

## Test recomandat

1. `/`
   - Play / Pause în secțiunea Muzică
   - selectează piesa 2
   - verifică playerul global
   - Next / Previous / Stop
   - deschide Volume și mută sliderul

2. navighează la `/muzica`
   - piesa selectată trebuie să rămână aceeași
   - starea Play / Pause trebuie să rămână sincronizată
   - selectează altă piesă din biblioteca Muzică
   - verifică playerul global și featured player

3. navighează la `/desene` sau `/evenimente`
   - playerul muzical rămâne disponibil

4. navighează la `/povesti`
   - playerul muzical trebuie să dispară și să se pună pe pauză
   - `Ascultă` la o poveste trebuie să folosească doar playerul de povești
