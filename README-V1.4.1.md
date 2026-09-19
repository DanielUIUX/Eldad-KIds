# Eldad Kids V1.4.1 — Global Navigation UX

Fix global pentru navigarea între pagini.

## 1. Pagina nouă începe întotdeauna de sus

Problema descrisă:
`Acasă → Muzică` sau alte navigări puteau deschide noua rută la poziția de
scroll păstrată de pe pagina anterioară, uneori chiar în zona footerului.

Acum, la fiecare schimbare reală de rută:
- scroll-ul este resetat imediat la `top: 0`
- resetul este repetat în următoarele frame-uri pentru Chrome/mobile
- browser scroll restoration este controlat
- linkurile cu ancoră (`#biblioteca`) rămân permise

## 2. Butonul „Sus” este GLOBAL

Nu mai există doar pe homepage.

Apare automat pe ORICE pagină care:
- este suficient de lungă pentru scroll
- utilizatorul a coborât mai mult de aproximativ 520px

Include:
- smooth scroll
- progress ring
- desktop + tabletă + telefon
- poziționare deasupra playerelor sticky pe ecrane mici

## 3. Homepage

Am eliminat instanța locală `ScrollToTop` din homepage pentru a nu exista
două butoane simultan. Acum este controlat exclusiv din `RootLayout`.

## Instalare Codespaces

```bash
unzip -o eldad-kids-v1.4.1-global-navigation-update.zip -d .
rm eldad-kids-v1.4.1-global-navigation-update.zip
```

Nu este nevoie de `npm install`.

## Test rapid

1. Intră pe homepage și mergi aproape de footer.
2. Apasă `Muzică`.
3. `/muzica` trebuie să se deschidă direct de SUS.
4. Derulează pagina Muzică.
5. Butonul `Sus` trebuie să apară și aici.
6. Apasă `Sus` — revenire smooth la început.
