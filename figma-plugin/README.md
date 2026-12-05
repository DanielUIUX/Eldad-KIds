# Eldad Kids – App Builder (plugin Figma local)

Pluginul completează designul aplicației în fișierul Figma **Eldad Kids App**. Rulează local, în Figma, deci nu consumă din limita de apeluri a serverului Figma MCP.

## Instalare (o singură dată)
1. Deschide **aplicația Figma desktop**. Pluginurile locale nu merg din browser.
2. Deschide fișierul **Eldad Kids App**.
3. Meniu → **Plugins → Development → Import plugin from manifest…**
4. Alege fișierul `figma-plugin/manifest.json` din acest proiect.

## Rulare
Meniu → **Plugins → Development → Eldad Kids – App Builder**. Rularea durează câteva secunde.

La final apare un mesaj, iar în stânga sus pe canvas e cardul **„Plugin report”**, cu fiecare pas marcat `OK` sau `EROARE`. **Trimite o captură cu raportul și cu ecranele**, ca să pot corecta ce nu arată bine.

> Rulează pluginul **o singură dată**. Ecranele refăcute se înlocuiesc, dar ecranele noi s-ar dubla la a doua rulare. Dacă trebuie rulat din nou, apasă întâi Ctrl/Cmd+Z ca să anulezi rularea anterioară.

## Structură
- `src/main.js`: codul pluginului. **Aici se fac modificările.**
- `code.js`: fișier **generat**, care conține imaginile și `src/main.js`. Figma rulează acest fișier.
- `tools/build.py`: regenerează `code.js`. Ia imaginile din `site/public/eldad-kids` (coperțile cântecelor, ilustrațiile poveștilor, seriilor și evenimentelor) și copertele cărților din API-ul eldadshop.ro.
  ```bash
  python3 -m venv .venv && .venv/bin/pip install pillow resvg-py
  .venv/bin/python figma-plugin/tools/build.py
  ```
- `tools/mock.js`: test rapid fără Figma, ca să prinzi erorile de cod înainte de rulare: `node figma-plugin/tools/mock.js figma-plugin/code.js "buildHome2(0,0);"`

## Moduri (`const MODE` în `src/main.js`)
- `'build'`: prima rulare, construiește totul. A rulat deja pe 10.11.2026, cu toți pașii OK.
- `'games'` (**setarea actuală**): **Jocuri biblice**, în secțiunea „7 · JOCURI BIBLICE”, în stil de carte ilustrată: piesele jocului sunt **ilustrațiile reale ale poveștilor** (acuarelele din `site/public/eldad-kids/povesti/ilustratii`, incluse de `tools/build.py` ca `ill/…`). Fără gradienți, cercuri decorative sau iconițe folosite ca ilustrații; un singur accent (roz) pentru acțiunea principală; stickere decupate din acuarele, ca stickerele adevărate.
  - **Jocuri** (ilustrația jocului principal, lista celorlalte jocuri, rândul cu stickere), **Știi povestea?** (grilă cu ilustrațiile), **Quiz** (ilustrația pe toată lățimea, întrebare, 3 răspunsuri; stările Indiciu și Corect), **Final** (stickerul mare și versetul), **Ce poveste e asta?** (un detaliu din ilustrație), **Memorie biblică** (cărți cu detalii din ilustrații), **Versetul săptămânii** (tipografic), **Colecția ta** (12 stickere);
  - **v3**: pagina Jocuri are câte un card pentru fiecare joc, cu o mică imagine a felului în care se joacă (quiz-ul înalt, lupa peste un detaliu, evantaiul de cărți, rândul versetului cu loc gol). Versetul săptămânii are datele săptămânii și 3 pași (Citește, Completează, Spune-l din memorie). Ecran nou **Citește din Biblie · Psalmul 23**: pasajul întreg (Cornilescu), versetul săptămânii evidențiat, întrebări de discutat în familie;
  - intrări: cardul „Jocuri biblice” pe Acasă (cu două stickere) și „Joacă jocul poveștii” la finalul cărții.
- `'episode'`: Emisiuni · episodul de probă: **Emisiuni · episodul de probă** („Noe și promisiunea curcubeului”), în secțiunea „6 · EMISIUNI · EPISOD”, după propunerea echipei Eldad (lecția biblică, cultură generală, lucru manual, joc de recapitulare):
  - **Episod · Detaliu**: video, drumul celor 4 părți (Lecția ✓, Știai că? ✓, Atelier, Joc), ideea principală + întrebarea pentru acasă, 3 carduri „Știai că?”, cardul atelierului, cardul jocului și „Trimite creația” (pentru părinți);
  - **Atelier** (toate lucrurile manuale + „Creațiile voastre”), **Atelier · Arca din cutie** (materiale, fișa PDF, pași, nota de siguranță), **Pasul 2 din 5**, **Gata!** (sticker);
  - **Trimite creația**: poză (doar creația, fără fața copilului), prenume, vârstă, episod, acordurile părintelui, „Trimite pe WhatsApp”;
  - **Jocul episodului**: întrebare cu voce și 3 răspunsuri cu imagini, starea „Indiciu” (fără „greșit” apăsat), finalul cu stele și sticker;
  - **Modul copil · Acasă · cu Atelier**: a patra dală mare, „Creează”;
  - prototip: punct de start „Eldad Kids · Episod (emisiuni)” și toate legăturile din flux.
- `'viewport'`: ecranele la 390 × 867: ecranele trec de la 390 × 844 (iPhone) la **390 × 867**, proporția 20:9 a telefoanelor Android moderne (ex. Xiaomi 13T Pro). Pe aceste telefoane, în prototip, tab bar-ul și barele de jos stau acum lipite de marginea ecranului, fără conținut vizibil sub ele. Mută barele fixe, ferestrele de jos și fundalurile întunecate, apoi reface cartea și animația. Constanta `VH` din `src/main.js` controlează înălțimea pentru toate ecranele noi.
- `'book'`: Poveste · Detaliu ca o carte: **Poveste · Detaliu este acum cartea** („David și uriașul Goliat”), în secțiunea „5 · POVESTE · DETALIU (MOD CARTE)”. Vechea pagină cu text derulat e scoasă, iar toate cardurile de povești deschid direct cartea.
  - sus, comutatorul **Citește | Ascultă**: Ascultă duce la ecranul nou **Poveste · Ascultă** (ilustrație, textul care se citește acum, cu propoziția evidențiată, progres, -10 / pauză / +10), iar Citește te întoarce la carte;
  - 9 ecrane: copertă, 7 pagini (câte un paragraf mare pe pagină, cu ilustrație pe paginile impare și literă mare la început) și final (Sfârșit, Ce învățăm, întrebări);
  - aspect de carte: teanc de pagini în spate, cotor în stânga, colțul paginii ridicat jos în dreapta, numărul paginii;
  - jos: înapoi / înainte și punctele de progres; X închide cartea;
  - **animația de dat pagina**: secțiunea „5b · MOD CARTE · ANIMAȚIE” are câte 3 cadre pentru fiecare întoarcere. Pagina curentă se ridică puțin, se îngustează spre cotor (perspectivă), se umbrește și lasă să se vadă pagina următoare, cu umbra marginii pe ea. Cadrele se leagă cu Smart Animate și „After delay”, deci la swipe animația curge singură (~0,5 s);
  - în prototip: **swipe pe pagină** sau săgeata pornesc animația, săgeata înapoi întoarce pagina; „Citește ca o carte” din Poveste · Detaliu și prima poveste din Modul copil · Citește deschid cartea.
- `'a11y'`: mărește țintele de atingere la 44 px și reface verificarea finală: mărește la minim 44 × 44 px elementele apăsabile mai mici (linkuri text, butoanele „+” din Shop, lista din Player etc.), fără să schimbe aspectul, apoi reface verificarea finală.
- `'rename'`: rulat pe 11.11.2026, toți pașii OK: în tot fișierul (App Screens, Design System, Store Pack), părintele devine **Daniel Bran** (inițiale DB, daniel@exemplu.ro, copilul Andrei Bran), iar cântecul care se redă devine **Ce minunat e Dumnezeu** (4:30): cardul de pe Acasă, mini playerul, Playerul, Modul copil și rândul marcat din Muzică. Pune apoi coperta potrivită. Codul pluginului folosește deja noile valori, deci și refacerile viitoare le păstrează.
- `'audit'`: verificare finală: verificare finală, **nu modifică ecranele**. Pune pe canvas cardul „Audit report” cu:
  - textele sub contrastul WCAG AA (4,5:1, sau 3:1 pentru text mare), calculat față de fundalul real din spatele fiecărui text;
  - elementele apăsabile mai mici de 44 × 44 px;
  - diacriticele cu sedilă (ş/ţ în loc de ș/ț) și textele rămase cu „desen”.
- `'waitlist'`: rulat pe 11.11.2026, toți pașii OK: starea „eveniment plin”.
  - **Eveniment · Plin**: detaliul evenimentului cu „Locuri epuizate”, bara de locuri plină, nota despre lista de așteptare și butonul „Intră pe lista de așteptare”;
  - **Listă de așteptare**: confirmarea cu locul pe listă (4) și ce urmează (notificare, 24 de ore pentru confirmare, ieșire oricând).
- `'offline'`: rulat pe 11.11.2026, toți pașii OK: starea fără internet.
  - **Home · offline**: Acasă cu un banner închis „Ești offline · Poți asculta ce ai descărcat” (duce la Descărcări), iar conținutul care cere internet e estompat;
  - **Fără internet**: ecran pentru tabul Video (sau Shop) fără conexiune: ilustrație, mesaj, ce ai descărcat (cu play), „Reîncearcă” și „Mergi la Descărcări”.
- `'small3'`: rulat pe 11.11.2026, toți pașii OK: ultimele ecrane mici refăcute (polish).
  - **Eveniment · Înscriere**: rezumatul evenimentului, numele copilului, vârsta (4–12), nevoi speciale, părintele din cont, telefon, acorduri, bara de jos;
  - **Înscriere confirmată**: confetti, bilet cu evenimentul și copilul, comunitatea, Gata / Adaugă în calendar;
  - **Resetare parolă** și **Link trimis**, în stilul ecranelor de intrare;
  - **Cont creat**: cardul comunității pe violet, cu butonul WhatsApp;
  - **Ieși din cont**: noul Cont, cu o fereastră care urcă de jos.
- `'small2'`: rulat pe 11.11.2026, toți pașii OK: ecranele din Cont refăcute (Setări, Notificări, Siguranță & confidențialitate, Editare profil, Înscrierile mele, Descărcările mele). Rândurile de setări au acum titlul grupului deasupra cardului (ca în Cont), iconițe mai mari și mai mult spațiu.
- `'small1'`: rulat pe 11.11.2026, toți pașii OK: ecrane mici, lotul 1 (polish).
  - **Căutare**: rezultate din toate categoriile (poveste, video, cântec), căutări recente, „Populare acum”, plus ecranul nou **Căutare · fără rezultate** cu sugestii;
  - **Favorite · gol**: ilustrație nouă și două butoane;
  - **Despre**: carduri cu principiile, cardul închis „Copilul explorează…”, ce găsești în aplicație;
  - **Comunitate părinți**: card violet, ce primești, nota de siguranță și butonul WhatsApp (încă linkul provizoriu);
  - **Contact**: subiecte, formular și nota pentru adulți.
- `'kid3'`: rulat pe 11.11.2026, toți pașii OK: **Modul copil** refăcut (polish), mai jucăuș.
  - forme de culoare pe fundal, timpul rămas cu bară de progres, lacătul pentru părinte ca buton rotund, titluri mari;
  - dale mari pe Acasă, cu cerc decorativ și săgeată, plus „Continuă” cu coperțile reale;
  - Ascultă: card roz în gradient cu coperta, progres și butoane mari, grilă de cântece cu play pe copertă;
  - Privește și Citește: carduri mai mari, cu coperțile și ilustrațiile reale;
  - bara de jos a copilului, ca o pastilă plutitoare.

  Ecranele Setare, Pentru părinți, Pauză și Video rămân cum erau.
- `'shop2'`: rulat pe 11.11.2026, toți pașii OK: **Shop Kids**, **Evenimente** și **Eveniment · Detaliu** refăcute (polish).
  - Shop: banner roz în gradient, cartea recomandată (Heidi, -17%), grilă cu restul cărților (titlu, autor, preț, „Stoc epuizat”), butoane spre eldadshop.ro;
  - Evenimente: cele 4 evenimente reale de pe site (Zi de bucurie, Cântăm împreună LIVE, O zi cu sens, Tabăra Curaj), cu ilustrațiile lor, starea înscrierilor și „Înscrie copilul”;
  - Eveniment · Detaliu: ilustrația pe toată lățimea, 4 carduri cu data, ora, locul, vârsta, locurile libere, programul ca linie de timp și bara de jos cu „Înscrie copilul”.
- `'auth2'`: rulat pe 11.11.2026, toți pașii OK: ecranele de intrare refăcute (polish).
  - Welcome și Onboarding 2–3: forme de culoare pe fundal, logo, ilustrații cu contur alb, „11 cântece · 6 povești · 4 video”, pager, butoane și nota legală;
  - Login și Register: butoanele Google și **Apple** (Apple cere „Sign in with Apple” când există login cu Google), „sau cu email”, formular, „Ține-mă minte”, indiciu pentru parolă, acorduri pe card;
  - Login · eroare și Register · erori, refăcute din noile ecrane.
- `'account2'`: rulat pe 11.11.2026, toți pașii OK: **Cont** refăcut (polish).
  - antet cu Setări, cardul de profil (avatar cu creion, insigna „Cont de părinte”);
  - comunitatea pe un card violet în gradient, cu butonul „Intră”;
  - Modul copil evidențiat pe galben;
  - meniurile grupate: Activitatea mea, Eldad Kids, Ajutor și setări; „Ieși din cont” separat și versiunea aplicației.
- `'video2'`: rulat pe 11.11.2026, toți pașii OK: **Video** și **Player video** refăcute (polish).
  - Video: cardul mare cu Samuel (NOU, butoanele Urmărește și favorit), două carusele (Cântece animate, Cu echipa Eldad Kids), cardul canalului YouTube, nota pentru părinți;
  - Player video pe temă închisă: playerul pe toată lățimea, detaliile, Favorit / Pe YouTube / Trimite, legătura spre poveste și „Urmează”.
- `'story'`: rulat pe 11.11.2026, toți pașii OK: **Poveste · Detaliu** refăcut (polish).
  - ilustrația pe toată lățimea, cu butoanele Înapoi, Mărime text și Favorit deasupra;
  - foaia de lectură care urcă peste ilustrație: etichete, titlu, referință, progresul de citire, textul (primul paragraf mai mare) și „Sfârșit”;
  - „Ce învățăm”, întrebările pentru familie, butonul „Am citit povestea”, alte povești;
  - bara „Ascultă povestea”, închisă la culoare și fixă jos.
- `'stories'`: rulat pe 11.11.2026, toți pașii OK: **Povești** refăcut (polish).
  - „Continuă să citești” cu copertă, progres și buton;
  - povestea zilei pe un card violet în gradient, cu ilustrația, referința biblică și butoanele Citește / Ascultă;
  - toate cele 6 povești într-o grilă de 2 coloane, cu ilustrația, tema, durata și vârsta;
  - nota pentru părinți.
- `'music'`: rulat pe 11.11.2026, toți pașii OK: **Muzică** refăcut și ecranul nou **Player**, pe tot ecranul.
  - Muzică: butoanele „Ascultă tot” și „Amestecă”, playlisturile, toate cele 11 cântece (primul marcat „se redă”) și o notă despre descărcări;
  - Player: copertă mare, titlu și favorite, progres, controale (amestecă, înapoi, pauză, înainte, repetă), unelte (temporizator, descarcă, trimite, listă), „Urmează”;
  - Mini Player, cardul „Continuă să asculți”, cardurile de cântece și rândurile din Muzică deschid Playerul, care urcă de jos.
- `'home2'`: rulat pe 11.11.2026, toți pașii OK: aliniază la noul Acasă cele două variante ale lui:
  - **Home · se încarcă**: schelet refăcut pe noul aranjament;
  - **05 Home · CTA după login**: noul Acasă, cu fereastra „Bine ai revenit” mutată peste el.
- `'home'`: rulat pe 11.11.2026, toți pașii OK: ecranul **Acasă** refăcut (polish). Păstrează numele elementelor, așa că legăturile de prototip se refac singure.
  - card nou „Continuă să asculți”: gradient roz, copertă mare, progres cu buton, controale (favorite, înapoi, play, înainte, temporizator);
  - antet cu logo, clopoțel cu punct de notificare, avatar și salut;
  - bannerul comunității cu iconiță și săgeată;
  - 4 dale Explorează cu iconiță, titlu și număr;
  - carduri noi pentru cântece (cu buton play pe copertă), video, povestea zilei (Citește / Ascultă), eveniment (cu dată mare) și Eldad Shop (preț, preț vechi tăiat).

  După refacere, pune coperțile, fixează barele și refac legăturile de prototip. Se poate rula din nou: înlocuiește ecranul Acasă de fiecare dată.
- `'store'`: rulat pe 11.11.2026, toți pașii OK: pagina nouă **🚀 Store Pack**. Ecranele nu se modifică.
  - iconița aplicației: 3 variante la 1024 px, cu previzualizări la mărimile reale (iPhone, Android cerc și squircle);
  - ecranul de pornire pentru iOS și pentru Android 12+, plus feature graphic pentru Google Play (1024 × 500);
  - 7 capturi App Store (1320 × 2868) și 7 Google Play (1080 × 1920), cu ecranele reale în telefon și titluri.

  Textele și deciziile pentru magazine sunt în `docs/store-listing.md`. La fiecare rulare, pagina se refă de la zero.
- `'system'`: rulat pe 11.11.2026, toți pașii OK: pagina nouă **🎨 Design System**. Ecranele nu se modifică.
  - variabile noi: `cyan-dark`, `yellow-dark`, `violet-dark`, `success`, `night` (în Eldad Colors) și colecția **Eldad Spacing** (spațieri și raze);
  - 11 stiluri de text `Eldad/…` (Display, H1, H2, Card title, Reading, Body, Body small, Label, Caption, Button, Button small);
  - fundații: copertă și principii, culori cu contrastul calculat, tipografie, spațiere și raze, iconițe;
  - componente cu toate stările: Button (Primary/Secondary/Ghost × Default/Pressed/Disabled/Loading), Input (5 stări), Chip, Toggle, Checkbox, Radio, Badge, Icon Button;
  - componentele din aplicație, la un loc.

  Se poate rula din nou: toate paginile se refac, inclusiv seturile cu stări (atenție: instanțele făcute din ele s-ar detașa). Rulat pe 11.11.2026, toți pașii OK; a doua rulare corectează seturile tăiate și pune butoanele în tabel 3 × 4.
- `'playlists'`: rulat pe 11.11.2026, toți pașii OK. Playlisturi pe momente, cu cântecele reale grupate:
  - Dimineața (4 cântece), În mașină (6), La culcare (3);
  - ecranul **Playlist · La culcare**, cu temporizatorul de somn într-o fereastră care urcă de jos;
  - ecranul **Descărcările mele**;
  - carduri pe Acasă și în Muzică, plus rândul nou din Cont.

  Se poate rula din nou fără să dubleze ecranele.
- `'account'`: rulat pe 11.11.2026, toți pașii OK: 5 ecrane noi în rândul 3: Siguranță & confidențialitate, Înscrierile mele, Notificări, Setări, Editare profil. Adaugă în Cont rândul „Setări” și face profilul apăsabil, iar clopoțelul de pe Acasă duce la Notificări. Se poate rula din nou fără să dubleze ecranele.
- `'kid2'`: rulat pe 10.11.2026, toți pașii OK:
  - ecranele de conținut din Modul copil: Ascultă, Privește, Citește și Video, cu bara de jos pentru copil (Acasă, Ascultă, Privește, Citește);
  - legăturile de prototip pentru ele;
  - include și finisările din „polish”.

  Se poate rula din nou fără să dubleze ecranele.
- `'kid'`: rulat pe 10.11.2026, cu toate legăturile verificate în video: **Modul copil**, o secțiune nouă cu 4 ecrane: setarea pentru părinte, ecranul copilului, poarta „Doar pentru părinți” și pauza de la final. Adaugă rândul „Modul copil” în Cont și legăturile de prototip. Se poate rula din nou fără să dubleze ecranele.
- `'polish'` (inclus acum și în `'kid2'`): finisări mici, care se pot rula din nou: butonul de jos din Player arată pauză, iar nota de pe ecranul Video nu mai folosește emoji ↗.
- `'video'`: rulat pe 10.11.2026, 6 pași OK. tabul „Desene” devine **„Video”**, cu conținutul real de pe site (`site/src/data/songs.ts`):
  - 2 cântece animate: Samuel și Daniel în Babilon;
  - 2 videoclipuri cu echipa: Cu toată inima și Sunt doar un copil;
  - ecranul nou **Player video**;
  - pe Acasă, caruselul „Video pentru tine”;
  - coperțile YouTube, plus legăturile de prototip refăcute.

  Se poate rula din nou fără să dubleze ecranele.
- `'prototype'`: face fișierul un **prototip pe care se poate da click**:
  - legături între ecrane: tab bar, Mini Player, butoanele „Înapoi”, fluxul de cont, Acasă, Povești, Cont, evenimente și înscriere;
  - pe paginile lungi, tab bar-ul, mini playerul și barele de jos rămân fixe la derulare;
  - tranziții ca pe telefon: ecranele deschise din alt ecran intră din dreapta („push”), iar „Înapoi” face drumul invers. Tab-urile, fereastra de după login și dialogul „Ieși din cont” apar cu o estompare scurtă;
  - două puncte de start: „Eldad Kids · de la început” (Welcome) și „Eldad Kids · Acasă”;
  - spațiu mai mare între secțiuni.

  Linkurile externe merg la eldadshop.ro, iar butonul WhatsApp de pe pagina Părinți are deocamdată un link provizoriu.
- `'sections'`: rulat pe 10.11.2026, 4 secțiuni. grupează fiecare rând de ecrane și componentele într-o **secțiune Figma** cu nume (Componente, 1 · Cont & Comunitate, 2 · Explorare, 3 · Cont, Părinți & Evenimente). Numele secțiunilor rămân lizibile la orice zoom. Se poate rula din nou: secțiunile care există deja sunt sărite.
- `'fix'`: rulat pe 10.11.2026, cu toți pașii OK. Poate fi rulat din nou fără probleme: aplică doar corecturile găsite în analiza video și **se poate rula fără să dubleze ecranele**:
  - bara „Ascultă povestea” de pe Poveste · Detaliu, care se strânsese și avea textele suprapuse;
  - eticheta „COMPONENTE”, care se suprapunea cu numele componentei Song Row;
  - textul de pe Favorite, fără emoji ♥;
  - logoul de pe Onboarding 2–3, la aceeași mărime ca pe Welcome;
  - salutul de pe Acasă, fără repetiție: „Bună dimineața, / Maria 👋”;
  - **nou:** titlurile mari de rând mutate deasupra numelor de ecran, ca să nu se mai suprapună.

- `'covers'`: rulat pe 10.11.2026, 58 de coperți puse. Pune **coperțile reale** și se poate rula oricând:
  - cele 11 coperți de cântece (YouTube) în Muzică, pe Acasă și în Mini Player;
  - ilustrațiile poveștilor, seriilor și evenimentului, ca pe site;
  - copertele celor 8 cărți din Shop, așezate întregi pe fundalul colorat.

  Coperta potrivită se găsește după titlul din card. Iconițele vechi sunt doar ascunse, nu șterse.

Figma citește `code.js` din nou la fiecare rulare, deci nu trebuie să reimporți pluginul.

## Ce face (modul build)
- **Contrast:** butonul principal are text de 19 px, eticheta tabului activ e `pink-text`, textele de pe cardul roz sunt albe, iar cercul de succes e mai închis.
- **Bannerul de comunitate** de pe Acasă primește buton de închidere (X).
- **Pagini complete** (refăcute):
  - Povești: toate cele 6, „Continuă să citești”, povestea zilei;
  - Desene: toate cele 6 serii, filtru pe vârste;
  - Poveste · Detaliu: textul complet, „Ce învățăm”, întrebări, „Alte povești”;
  - Shop Kids: 8 produse reale, reducere, stoc epuizat;
  - Eveniment · Detaliu: activități, program cu detalii, nota pentru părinți.
- **Ecrane noi:**
  - Onboarding 2 și 3;
  - Login · eroare, Register · erori;
  - Resetare parolă, Link trimis;
  - Home · se încarcă, Căutare, Shop · eroare;
  - Cont · Ieși din cont, Favorite · gol;
  - Înscriere confirmată, Despre.
- **Aranjare pe canvas:** componentele sus, apoi 3 rânduri: Cont & Comunitate, Explorare, Cont/Părinți/Evenimente.
