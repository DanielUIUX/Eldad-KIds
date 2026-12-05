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
3. **Acasă** (făcut, pe ramura `feat/site-acasa`) – ordinea din aplicație: Povestea zilei, Continuă să asculți, Explorează 2×2, Cântece noi, Video, Următorul eveniment, Shop, Părinți. Fără etichete plutitoare și fără kickere.
**Fără crem (decizia lui Daniel, 5 decembrie 2026):** pe tot site-ul fundalurile, cardurile și foile sunt alb curat, iar neutrele sunt gri rece. Toate nuanțele calde au fost înlocuite, inclusiv în paginile vechi.

4. **Povești** – lista de povești e făcută (ramura `feat/site-povesti`), după un exemplu trimis de Daniel (un „raft de cărți” dintr-un clip Instagram): cărțile stau în picioare, cu cotorul colorat și titlul scris pe el; cartea aleasă se întoarce în 3D cu coperta în față, iar panoul ia culoarea ei. Dedesubt: titlul, rezumatul, „Citește”/„Ascultă”, primele două propoziții și săgeți pentru povestea următoare. La început e întoarsă povestea zilei. Panoul colorat ține toată lățimea ecranului și se lipește de subsol. La cererea lui Daniel, aici facem excepție de la stilul plat: polița e din lemn cu fibră (textură desenată în CSS/SVG, fără poze), peretele are o granulație fină și lumină de sus, iar titlul „Povești” stă în același panou cu raftul. Detalii: povestea zilei are un semn de carte alb, titlul e scris și pe copertă, sub început apare „Ce învățăm”, iar săgețile de la tastatură mută între cărți. Fără filtre de vârstă (Daniel: nu e sigur că poveștile vor fi împărțite pe vârste). Respinse de Daniel: panou colorat + grilă de carduri colorate; ilustrații mari pe alb; raft cu coperți pătrate pe poliță gri. Scoase din pagina veche: benzile „01/02/03”, colecțiile inventate, căutarea, inima „Salvează”. Pagina unei povești e refăcută în același stil: cartea aleasă stă pe polița de lemn lângă titlu, povestea se citește pe o foaie de hârtie (Citește / Ascultă, mărimea textului, propoziția ascultată evidențiată), apoi „Ce învățăm”, „Vorbiți împreună” și povestea următoare. Scoase: etichetele cu majuscule, iconițele de pe butoane, vârsta și categoria.
5. **Muzică** – refăcută (ramura `feat/site-muzica`) în aceeași familie cu raftul de la Povești: pe același perete stă un pick-up din lemn, cu discul cântecului ales (coperta e eticheta discului). Discul se învârte și brațul se așază pe el cât timp cântă; peretele ia culoarea cântecului. Lângă el: titlul, cântecul curent, înapoi / play / înainte și bara de timp. Dedesubt, pe o foaie: toate cântecele, cu etichete după fel (Laudă, Închinare, Colind…). Jos, pe alb: videoclipurile. Scoase: etichetele cu majuscule și textele de umplutură.
6. **Evenimente** – lista e refăcută (ramura `feat/site-evenimente`): pe același perete atârnă un panou de plută cu ramă de lemn, iar fiecare eveniment e un bilet de hârtie albă prins cu o pioneză (cotor colorat cu data, linie de rupere, ce / când / unde / vârstă, locuri rămase, „Detalii și înscriere”). Primul bilet e evenimentul care urmează, mai lat și cu rezumat. Etichete după fel; apar doar felurile care au evenimente. Evenimentele trecute dispar singure. Scoase: pozele din forme geometrice, benzile „01/02/03”, cardurile de statistici. Pagina unui eveniment e refăcută la fel: biletul lui, mare, prins pe panou (titlu, rezumat, când / unde / pentru cine / locuri, „Înscrie copilul”), apoi pe foi albe „Despre eveniment”, „Programul”, „Pentru părinți” și formularul de înscriere în trei pași. Formularul încă nu trimite nimic (spune „se activează în curând”).
7. **Părinți** – refăcută (ramura `feat/site-parinti`): pe peretele violet deschis stă un clipboard de lemn cu clemă de metal și o foaie albă „Cum avem grijă” (fără conturi publice, deciziile rămân la părinte, vezi înainte ce primește copilul). Apoi „Comunitatea părinților” cu trei bilețele albe lipite cu bandă colorată și regulile comunității; până primim linkul de WhatsApp scrie cinstit „Linkul de invitație apare aici în curând”. La final, o foaie albă cu „Întrebări frecvente” care se deschid una câte una și „Scrie-ne”. Scoase: benzile „01/02/03”, insignele, linkurile spre Emisiuni. **Despre, Contact** – încă în stilul vechi; texte de rescris simplu, fără insigne și fără fraze de broșură.
8. **Emisiuni** – ascundem pagina până există conținut real (sau o lăsăm cu „În curând”).
9. **Curățenie** – ștergem stratul vechi din `globals.css` (V1.2 → V3.1), toate `!important`-urile și SVG-urile provizorii nefolosite.

Fiecare pas: verificat pe calculator și telefon, apoi publicat. Site-ul rămâne funcțional între pași.

---

## 4. Regula pentru site

Site-ul rămâne site: are secțiuni late (text + povestea zilei sus, grile pe 4–6 coloane), nu o coloană de telefon.
Piesele sunt însă aceleași ca în aplicație: dale cu ton, coperți cu play, rândul de eveniment, bannerul violet, carduri plate.

Hotărâri pentru site (5 decembrie 2026), după exemplele trimise de Daniel (Dribbble, Behance):
- Fundal alb, nu crem. Contururile și fundalurile de sub poze sunt gri neutru.
- Puține elemente, mari, cu mult spațiu între secțiuni. Fără rânduri de carduri mici.
- Sus: titlul mare, apoi ilustrația poveștii zilei pe toată lățimea, cu un card alb în colț.
- Culoarea apare în panouri mari (Cântece pe albastru deschis, Evenimente pe galben deschis, Părinți pe negru), nu în multe carduri colorate.
- Fără iconițe pe butoane. Titluri fără punct la final și fără formule în trei cuvinte.
- Dalele „Explorează” rămân, ca în aplicație (cerut de Daniel), fără cercul decorativ.
- Sub hero stă cardul roz de player, ca „Continuă să asculți” din aplicație: se deschide când pornești un cântec.
- Cântecele sunt rânduri ca în aplicație, nu coperți mari. Cântecele animate stau pe un panou violet.
- Comunitatea părinților e un panou violet deschis, cu cele trei beneficii din aplicație, pus înaintea evenimentelor.
- Antetul e alb și plat. Pe telefon și tabletă meniul coboară de sub bară într-o singură mișcare, fără efecte în cascadă.
- „Cărți din Eldad Shop”: 4 cărți mari (poză, nume scurt, preț).

## 5. De scos și din aplicație (găsite pe ecranul Acasă)

Am verificat doar ecranul Acasă al aplicației. Restul ecranelor se verifică pe rând.

| Ce | Unde | De ce |
|---|---|---|
| Cercul decorativ din colțul dalelor „Explorează” | `mobile/src/components/home/explore-grid.tsx` (`deco`) | Decor fără rost. Pe site dalele sunt deja fără el |
| Titlul „Video pentru tine” | `home/video-carousel.tsx` | Lista nu e aleasă pentru copil; e aceeași pentru toți. Pe site: „Video” |
| Titlul „Cântece noi” | `home/new-songs.tsx` | Lista e fixă, nu cele mai noi. Pe site: „Cântece” |
| Emoji-ul 👋 din salut | `home/home-header.tsx` | Decor |
| Numere scrise de mână („11 cântece”, „6 povești din Biblie”) | `home/explore-grid.tsx` | Rămân greșite când se adaugă conținut. Pe site se numără singure |
| Cartonașele SVG de la evenimente | `mobile/src/data/events.ts` (`events/v1/*.svg`) | Ilustrații provizorii, aceleași ca pe site |
| Fundalul crem `#FFFDF8` (`warm`) | `mobile/src/theme/tokens.ts` | Pe site l-am făcut alb, la cererea lui Daniel. De hotărât dacă se schimbă și în aplicație |
| Degradeul roz, cercurile decorative și eticheta cu majuscule | `home/continue-listening.tsx` | Aplicația e plată; pe site cardul e roz simplu |
| Stiluri rămase nefolosite (`artDeco`, `book`) | `home/story-of-day.tsx` | Cod mort de la o variantă veche |

## 6. Rămas de făcut pe Acasă (ține de alți pași)

- Antetul e alb și plat. Subsolul e un bloc negru pe toată lățimea, pe toate paginile: sus partea „Pentru părinți” (mutată de pe Acasă), apoi logo, linkurile paginilor și un rând cu celelalte site-uri Eldad.
- „Emisiuni” e scos din meniu și din subsol. Pagina există încă și mai are linkuri din Despre și Părinți (pașii 6–7).
- Butonul „Intră în comunitate” duce la pagina Părinți până primim linkul de WhatsApp.
