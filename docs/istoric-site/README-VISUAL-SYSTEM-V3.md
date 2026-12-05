# Eldad Kids — Visual System V3 / Flat Minimal

Direcția vizuală a fost simplificată la nivel global.

## Principiul nou

Referința este hero-ul actual de pe homepage:
- fundal simplu, deschis
- fără gradient
- mult spațiu alb
- accente controlate

Paleta vizuală:
- neutral / charcoal: `#17171D`
- warm white: `#FFFDF8`
- primary Eldad pink: `#F70A63`
- secondary cyan: `#1FC6DD`
- variante mai închise/deschise ale acelorași două accente

Violet, galben, portocaliu și verde decorativ au fost eliminate sau convertite
în pink / cyan / neutral. Imaginile fotografice nu sunt recolorate.

## Ce s-a schimbat

### Hero-uri
Toate hero-urile principale sunt acum pe fundal `#FFFDF8`, fără:
- radial gradients
- linear gradients
- glow-uri colorate de fundal

Se aplică pentru:
- Muzică
- Desene
- Povești
- Emisiuni
- Evenimente
- Shop Kids
- Părinți
- Despre
- Contact
- pagini detail pentru conținut / eveniment / produs

### Site global
- toate gradientele CSS au fost eliminate
- suprafețele dark rămân charcoal simplu
- cardurile colorate folosesc doar pink / cyan foarte deschis sau neutral
- accentele violet / yellow / orange / green decorative au fost reduse
- stările și contrastele existente sunt păstrate cât mai clar
- imaginile reale rămân punctul principal de culoare

### Ce NU se modifică
- layout-urile aprobate
- ordinea secțiunilor
- funcționalitatea
- navbar-ul
- mobile menu
- cart drawer logic
- player-ele
- carouselurile
- datele / conținutul

## Verificare statică

- 0 apariții `gradient(` în CSS-ul rezultat
- modificare CSS-only
- nu sunt schimbate componente React / logica

## Instalare

```bash
unzip -o eldad-kids-visual-system-v3-flat-minimal-update.zip -d .
rm eldad-kids-visual-system-v3-flat-minimal-update.zip
npm run build
npm run dev
```

## Recomandare de QA

Verifică:
- `/`
- `/muzica`
- `/desene`
- `/desene/aventuri-cu-sens`
- `/povesti`
- o poveste individuală
- `/emisiuni`
- un show individual
- `/evenimente`
- un eveniment individual
- `/shop`
- un produs
- `/shop/cos`
- `/shop/checkout`
- `/parinti`
- `/despre`
- `/contact`

Desktop + mobile/tablet.
