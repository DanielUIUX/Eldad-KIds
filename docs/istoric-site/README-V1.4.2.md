# Eldad Kids V1.4.2 — Mobile Menu Viewport Fix

Am analizat video-ul și cauza este clară.

## Problema

Când erai mai jos în pagină și deschideai hamburgerul, meniul era legat prin
`position: absolute` de poziția headerului în document.

În plus, vechiul scroll-lock cu `overflow:hidden` pe `<html>` putea afecta
comportamentul `position: sticky` pe Chrome Android.

Rezultatul: meniul putea rămâne / să sară spre partea de sus a documentului,
în loc să apară în fața ta.

## Fix V1.4.2

Pe tabletă/mobile:
- meniul hamburger este acum `position: fixed`
- este ancorat direct în viewport, sub navbar
- indiferent unde ești în pagină, apare imediat în ecran
- backdrop-ul este tot `fixed`
- backdrop-ul blochează gesturile pe pagina din spate
- nu mai modificăm `overflow` pe `<html>`
- animația burger → X și animația meniului rămân neschimbate
- dacă meniul este mai înalt decât ecranul, doar meniul poate face scroll intern

## Instalare Codespaces

```bash
unzip -o eldad-kids-v1.4.2-mobile-menu-viewport-fix-update.zip -d .
rm eldad-kids-v1.4.2-mobile-menu-viewport-fix-update.zip
```

Nu este nevoie de `npm install`.

## Test

1. Intră pe homepage sau `/muzica`.
2. Derulează mult în jos.
3. Apasă hamburger.
4. Meniul trebuie să apară imediat sub navbar, în viewport-ul curent.
5. Închide-l și poziția paginii trebuie să rămână exact unde era.
