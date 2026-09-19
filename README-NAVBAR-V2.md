# Eldad Kids — Navbar V2

Reorganizare a navigației globale, fără să schimbăm identitatea vizuală sau hamburger-ul aprobat.

## Structura desktop

- Logo
- Descoperă
  - Muzică
  - Desene animate
  - Povești
  - Emisiuni
- Evenimente
- Shop Kids
- Despre noi
- Contact
- Coș
- Pentru părinți

`Despre noi` și `Contact` sunt acum linkuri directe, nu ascunse în footer.

## Mega menu

Mega-menu-ul `Descoperă` păstrează cele 4 tipuri de conținut și primește jos două shortcut-uri:
- Despre Eldad Kids
- Contact

## Mobile

Meniul este împărțit în două blocuri clare:

### Descoperă
- Muzică
- Desene animate
- Povești
- Emisiuni

### Mai mult
- Evenimente
- Shop Kids
- Despre noi
- Contact

`Pentru părinți` rămâne CTA-ul principal separat jos.

## UX

- active state pentru pagina curentă
- `aria-current="page"` pe linkurile active
- scroll intern dacă meniul mobil devine prea înalt
- păstrăm animația hamburger → X existentă
- păstrăm cart drawer-ul existent
- fără modificări în alte module

## Instalare

```bash
unzip -o eldad-kids-navbar-v2-update.zip -d .
rm eldad-kids-navbar-v2-update.zip
npm run build
npm run dev
```

## Test

- desktop 1041px+
- tabletă / mobile
- `/despre`
- `/contact`
- `/parinti`
- `/shop`
- `/povesti`
- verifică active state
- verifică hamburger-ul și închiderea meniului
- verifică iconul coșului
