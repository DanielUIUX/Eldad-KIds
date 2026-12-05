# Eldad Kids V1.7.5 — Homepage Native Carousels

Am analizat videoclipul trimis cu atenție, în special:
- pagina `/muzica`, secțiunea `Ce ascultăm azi?`
- pagina `/desene`, secțiunea `Alege universul de azi`

## Ce este diferit acolo și de ce funcționează bine

Caruselele bune din aceste două pagini sunt foarte simple:

- `display: flex`
- `overflow-x: auto`
- card ~72–74% din lățimea containerului
- se vede cardul curent + o parte din următorul
- browserul gestionează swipe-ul nativ
- nu există `pointer capture`
- nu există `preventDefault`
- nu există axis-lock JS
- nu există snap forțat
- gestul vertical rămâne al paginii

Asta este cauza pentru care poți începe un scroll vertical chiar de pe card
și pagina continuă natural.

## Ce am schimbat pe homepage

Am aplicat aceeași arhitectură pentru toate caruselele mobile:

- Episoade Desene animate
- Povești
- Evenimente
- Shop Kids

Am eliminat sistemul JS care controla manual swipe-ul homepage-ului.
`MobileCarouselController` rămâne doar ca no-op ca să nu stricăm importurile
existente.

Pe mobile:
- un card ocupă aproximativ 74%
- se vede următorul card
- swipe-ul este nativ
- vertical scroll trebuie să funcționeze direct deasupra cardurilor
- nu mai există blocarea axei
- nu mai există snap forțat
- navigatoarele/progress bar-ul vechi sunt ascunse, exact ca pe paginile
  Muzică și Desene animate

Desktop-ul rămâne grid, fără modificări de structură.

## Instalare

```bash
unzip -o eldad-kids-v1.7.5-homepage-native-carousels-update.zip -d .
rm eldad-kids-v1.7.5-homepage-native-carousels-update.zip
```

Nu este nevoie de `npm install`.

## Test important pe telefon

Pe fiecare carousel din homepage:
1. începe un swipe orizontal direct pe card -> carouselul se mișcă
2. începe un swipe vertical direct pe același card -> homepage-ul trebuie
   să urce/coboare imediat
3. poți opri carouselul și între două carduri, exact ca în `/muzica`
4. trebuie să se vadă un card complet + o parte din următorul
