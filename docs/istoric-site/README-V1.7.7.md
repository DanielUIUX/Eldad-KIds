# Eldad Kids V1.7.7 — Homepage Final QA / Polish

Acesta este ultimul pass de polish pentru homepage înainte să trecem la modulul Evenimente.

## Ce am făcut

- am întărit lizibilitatea textelor pe fundal deschis și închis
- footer-ul are contraste mai bune și heading-uri de grup de 18px
- toate elementele interactive importante au touch-target minim 46px
- am adăugat `focus-visible` clar pentru accesibilitate
- am uniformizat media/cardurile și `object-fit`
- am rafinat ritmul textelor din carduri
- am făcut caruselele mobile puțin mai aerisite și mai fluide
- păstrăm gestul nativ fără JS / axis-lock / pointer capture
- am ajustat spacing-ul mobil între secțiuni
- am păstrat explicit Shop Kids cu panoul din stânga închis și text alb
- am întărit lizibilitatea secțiunii Pentru părinți
- floating player ține cont de safe-area pe telefon
- am adăugat comportament `prefers-reduced-motion`

Nu am schimbat arhitectura homepage-ului și nu am adăugat CTA-uri sau texte noi.

## Instalare

```bash
unzip -o eldad-kids-v1.7.7-homepage-final-qa-polish-update.zip -d .
rm eldad-kids-v1.7.7-homepage-final-qa-polish-update.zip
npm run build
```

Dacă build-ul trece, testăm rapid în preview, apoi facem commit + push.
