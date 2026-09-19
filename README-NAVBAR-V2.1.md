# Eldad Kids — Navbar V2.1

Fix strict local pentru desktop.

## Schimbare

Dropdown-ul `Descoperă` conține acum DOAR modulele de conținut:
- Muzică
- Desene animate
- Povești
- Emisiuni

`Despre noi` și `Contact` rămân doar ca linkuri directe în navbar.

## Mobile

NU se schimbă nimic.
Structura mobilă rămâne exact cum este:
- Descoperă
- Mai mult
- Pentru părinți

## Instalare

```bash
unzip -o eldad-kids-navbar-v2.1-dropdown-cleanup-update.zip -d .
rm eldad-kids-navbar-v2.1-dropdown-cleanup-update.zip
npm run build
npm run dev
```
