# Eldad Kids — Povești V1.1 Reading + Listening

## Ce aduce

### `/povesti`
- 4 povești creștine originale pentru copii
- fiecare card duce la pagina proprie
- CTA separat pentru Citește / Ascultă
- search + filtre
- cover-uri locale noi

### `/povesti/[slug]`
Fiecare poveste are:
- copertă
- categorie
- vârstă
- durată
- referință biblică
- text complet
- mod Citește
- mod Ascultă
- control font + / -
- morală biblică
- 3 întrebări pentru familie

### Ascultare
Folosește `window.speechSynthesis` / `SpeechSynthesisUtterance` cu `lang="ro-RO"`.

Asta înseamnă:
- nu avem nevoie de fișiere audio acum
- vocea depinde de motorul TTS instalat pe telefon / PC
- pe Android Chrome funcționează dacă dispozitivul are serviciul de text-to-speech activ
- paragraful citit este evidențiat
- Play / Pause / Resume / Restart / Stop

## Povești incluse

1. Lumina din fereastră — Matei 5:14–16
2. Pâinea împărțită — Faptele Apostolilor 20:35
3. Curajul de a spune adevărul — Efeseni 4:25
4. Când ploaia nu se oprea — Filipeni 4:6–7

Textele sunt originale, create pentru Eldad Kids.

## Instalare

```bash
unzip -o eldad-kids-povesti-v1.1-reading-listening-update.zip -d .
rm eldad-kids-povesti-v1.1-reading-listening-update.zip
npm run build
npm run dev
```

## Test

- `/povesti`
- `/povesti/lumina-din-fereastra`
- `/povesti/lumina-din-fereastra?mod=asculta`
- pornește / pune pauză / continuă / stop
- schimbă dimensiunea textului
- verifică mobile + desktop
