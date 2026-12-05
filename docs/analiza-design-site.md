# Analiza designului site-ului (decembrie 2026)

Scop: site-ul să arate ca aplicația (același sistem de design) și să scăpăm de tot ce pare „generat”:
decor fără rost, texte de umplutură, ilustrații provizorii.

Sursa adevărului pentru design: `mobile/src/theme/tokens.ts` și `docs/app-handoff.md` (secțiunile 2–4).

---

## 1. Ce e „AI slop” acum pe site

### 1.1 Decor care nu spune nimic
| Ce | Unde | De ce deranjează |
|---|---|---|
| Etichete plutitoare peste poze („Descoperă · Povești”, „Ascultă · Muzică”, „Credință · Bucurie · Aventură”) | Acasă, hero | Nu duc nicăieri; arată ca un șablon de landing page |
| Carduri de sticlă cu „SIGURANȚĂ · În primul rând”, „EVENIMENTE · Detalii pentru părinți” | Acasă › Pentru părinți | Insigne fără conținut |
| Kicker cu majuscule spațiate deasupra fiecărui titlu („EMISIUNI ELDAD KIDS”, „ELDAD KIDS · FAMILII”, „ÎN FOCUS · TABĂRĂ”) | Toate paginile (210 `letter-spacing`) | Aplicația nu le folosește; încarcă pagina |
| Benzi „01 / 02 / 03” (Citește · Ascultă · Descoperă) | Povești, Evenimente, Părinți | Repetă meniul, nu informează |
| Iconița „Sparkles” ✨ și stelele „✦” | 10 componente | Clișeul nr. 1 al designului generat |
| Cercuri „orbit”, „glow”, luni, raze în fundal | Povești, Emisiuni, Colecții (52 de locuri) | Decor abstract fără legătură cu conținutul |
| Umbre mari, sticlă (`backdrop-filter`), degradeuri | 249 umbre, 150 degradeuri, 29 blur | Aplicația e **plată**: fără umbre, separarea vine din culoare |
| 27 de animații (`@keyframes`): tilt, parallax, reveal pe fiecare titlu | `globals.css` | Pagina „se mișcă” fără motiv |

### 1.2 Ilustrații provizorii
| Ce | Unde |
|---|---|
| Omuleți din forme geometrice (David cu bâta, Daniel, barca) | Acasă › Povești (`public/eldad-kids/stories/*.svg`) |
| Cartonașe colorate în loc de poze la evenimente („Lumina din iesle”, „Colindăm împreună”) | Evenimente, Acasă (`events/v1/*.svg`) |
| Personaje din cercuri și dreptunghiuri, carte deschisă desenată | Emisiuni |
| Coperți vechi de povești (`povesti/v1/*.svg`) | nu se mai folosesc după poveștile cu voce |

Aplicația folosește acuarelele reale (povești), coperțile YouTube (video) și pozele cărților (shop).

### 1.3 Texte de umplutură
- Titluri în trei cuvinte cu punct: „Credință. Bucurie. Aventură.”, „Prietenie. Aventură. Credință.”
- Fraze de broșură: „Experiențe cu sens. Informație clară.”, „Gândit cu grijă”, „Creat cu grijă”, „Siguranță în primul rând”, „totul într-un singur loc”.
- Repetări: „Copiii descoperă. Părinții rămân informați/aproape.” apare pe Acasă și pe Părinți.

### 1.4 Conținut inventat
- **Emisiuni** („Clubul Curajului”, „Biblia pentru mine”, „Cântăm împreună”, cu episoade și durate) nu există încă. În aplicație, Emisiunile sunt aprobate, dar neimplementate.
- Butonul „Salvează povestea” (inimă) nu salvează nimic.

### 1.5 Codul din spate
- `globals.css` are **12.908 rânduri**: fiecare versiune (V1.2 … V3.1) a fost lipită peste cea dinainte.
- **655 de `!important`**: regulile noi le suprascriu cu forța pe cele vechi.
- **54 de raze de colț diferite**. Aplicația are 5: 10, 16, 22, 28 și pastilă.
- Același lucru (cardul de poveste, butonul, eticheta) e desenat de 3–4 ori, diferit pe fiecare pagină.

---

## 2. Ce are aplicația și site-ul nu are

| Element | În aplicație | Pe site acum |
|---|---|---|
| **Mini player** | 60 px, fundal `ink`, copertă, titlu, play alb rotund, X | Pastilă albă, plutitoare, alt stil |
| **Rând de cântec** | 68 px, copertă 52, play 40, fundal `pink-soft` când cântă | Rânduri cu număr „01”, contur roz |
| **Carduri** | Plate, colț 22, contur `#E4DFD6`, fără umbră | Umbre, sticlă, colțuri 23–34 |
| **Chipuri de filtru** | 34 px, activ = `ink` cu text alb | Asemănătoare, dar 44 px și alt contur |
| **Butoane** | 52 px, pastilă; principal roz, secundar alb cu contur | Negre, colț 15 |
| **Dale „Explorează”** | Grilă 2×2 cu ton de culoare (cyan, violet, galben, roz) | Bandă cu 4 butoane mici |
| **Poveste** | Carte cu pagini, alegerea vocii, după citire: întrebări + sticker | Text lung + panou de ascultare (nou) |
| **Povestea zilei, Continuă să asculți, Următorul eveniment** | Pe Acasă | Lipsesc |
| **Tonuri de conținut** | Copertă `-soft` + iconiță închisă | Degradeuri |

---

## 3. Planul propus (pe pași, fiecare se publică separat)

1. **Fundația** – un fișier nou `site/src/styles/tokens.css` cu exact valorile aplicației (culori, raze, spațieri, tipografie). Componentele de bază: Buton, Chip, Card, Copertă cu ton.
2. **Playerul** – mini playerul ca în aplicație (ink, 60 px) și rândul de cântec de 68 px, pe Acasă și Muzică.
3. **Acasă** – ordinea din aplicație: Povestea zilei, Continuă să asculți, Explorează 2×2, Cântece noi, Video, Următorul eveniment, Shop, Părinți. Fără etichete plutitoare și fără kickere.
4. **Povești** – cardurile ca în aplicație; pagina poveștii cu modul „carte” și ecranul de după citire.
5. **Evenimente** – carduri plate; în loc de cartonașele SVG, poze reale (le cer de la voi) sau o copertă simplă cu ton și dată.
6. **Părinți, Despre, Contact** – texte rescrise simplu, fără insigne și fără fraze de broșură.
7. **Emisiuni** – ascundem pagina până există conținut real (sau o lăsăm cu „În curând”).
8. **Curățenie** – ștergem stratul vechi din `globals.css` (V1.2 → V3.1), toate `!important`-urile și SVG-urile provizorii nefolosite.

Fiecare pas: verificat pe calculator și telefon, apoi publicat. Site-ul rămâne funcțional între pași.
