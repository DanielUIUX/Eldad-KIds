# Eldad Kids — Global UI/UX QA V2

Acest update este un strat final de QA peste stadiul actual aprobat al frontend-ului.
Nu redesenează modulele și nu schimbă arhitectura produsului.

## Ce am corectat

### 1. Accessibility global
- skip-to-content pentru tastatură
- focus-visible consistent pentru linkuri, butoane și formulare
- suport global `prefers-reduced-motion`
- butonul global „Sus” respectă reduced motion
- stările de succes pentru Contact și Event Registration au `role=status` / `aria-live`

### 2. Readability / contrast
- am eliminat ultimele texte legacy de 14–15px printr-un guard final de 16px
- am crescut contrastul textelor secundare de pe suprafețele dark ale homepage-ului
- am crescut contrastul textelor secundare din footer

### 3. Touch targets
- controalele cantității din Cart Drawer: minimum 44×44px
- controalele cantității din pagina Coș: minimum 44×44px
- cantitatea de pe pagina produsului: minimum 44px
- search clear în Shop / Desene / Emisiuni / Muzică / Povești: 44×44px
- favorite în Povești: 44×44px
- controalele playerului Muzică: 44×44px
- playerul floating homepage: 44×44px

### 4. Mobile / safe-area
- playerul Muzică respectă `safe-area-inset-bottom`
- playerul Povești respectă `safe-area-inset-bottom`
- floating player-ul homepage respectă zona de gesture/navigation a telefonului
- mobile menu primește safe-area bottom guard

### 5. Footer QA
- am eliminat iconurile Instagram / YouTube / Facebook care aveau `href="#"`
- nu inventăm linkuri sociale până nu avem URL-urile oficiale
- bottom footer rămâne curat și fără acțiuni moarte

### 6. Robustness
- butoanele demo din homepage au `type="button"` explicit
- formularele demo explică în continuare clar că datele nu sunt trimise
- `text-size-adjust: 100%` pentru consistență pe mobile
- scroll offset consistent pentru header-ul sticky și ancore

## Verificări statice efectuate
- nu mai există linkuri `href="#"` în `src`
- nu există font-size sub 16px în CSS Modules
- toate importurile locale `@/...` din snapshot-ul reconstruit se rezolvă
- paginile Events și `/tabere` au fost verificate pe structura actuală: Events real + redirect Tabere

## Instalare

```bash
unzip -o eldad-kids-global-uiux-qa-v2-update.zip -d .
rm eldad-kids-global-uiux-qa-v2-update.zip
npm run build
npm run dev
```

## Smoke test înainte de push

Verifică rapid:

- `/`
- `/muzica`
- `/desene`
- `/desene/aventuri-cu-sens`
- `/povesti`
- `/povesti/david-si-goliat`
- `/emisiuni`
- `/emisiuni/clubul-curajului`
- `/evenimente`
- `/shop`
- `/shop/cos`
- `/shop/checkout`
- `/parinti`
- `/despre`
- `/contact`

Pe mobil verifică în special:
- hamburger → X
- carouselurile native
- Cart Drawer
- player Muzică
- player Povești
- scroll vertical pornit de pe carduri

## Push după build + smoke test

```bash
git status --short
git add .
git commit -m "Eldad Kids global UI UX QA v2"
git push
```

Vercel va porni automat deploy-ul de pe `main`.
