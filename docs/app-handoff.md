# Handoff Spec: Eldad Kids — aplicația mobilă (v0.3)

Sursa de design: [Figma · Eldad Kids App](https://www.figma.com/design/S5QcVnZadg3QGrWQE9aBXm)
Platformă țintă: iOS și Android, cadru de referință **390 × 844** (iPhone 14/15).
Stare: design în lucru. Secțiunile marcate **[DE DESENAT]** sunt specificate aici, dar nu există încă în Figma.

---

## 1. Overview

Eldad Kids este o aplicație cu cântece, povești biblice, desene animate și cărți pentru copii.
**Principiul de bază, preluat de pe site:** copiii nu au cont. Contul este **doar al părintelui sau tutorelui** și deblochează favoritele, înscrierile la evenimente și comunitatea părinților (grup WhatsApp). Conținutul se poate explora și fără cont.

Utilizatori:
- **Părintele**: creează contul, înscrie copilul la evenimente, cumpără, intră în comunitate.
- **Copilul**: ascultă, citește și se uită, de obicei pe telefonul părintelui. De aceea țintele de atingere sunt mari, textul e scurt, iar acțiunile importante cer confirmare.

---

## 2. Design tokens

> **Pagina Figma „🎨 Design System”** conține toate fundațiile de mai jos:
> - variabilele: colecția Eldad Colors, plus `cyan-dark`, `yellow-dark`, `violet-dark`, `success` și `night`; colecția Eldad Spacing, cu spațierile și razele;
> - stilurile de text `Eldad/…`;
> - seturile de componente cu toate stările din secțiunea 6: Button, Input, Chip, Toggle, Checkbox, Radio, Badge, Icon Button.

Toate culorile sunt variabile Figma în colecția **Eldad Colors** și au aceleași nume ca variabilele CSS din `src/app/globals.css`.

### Culori
| Token | Valoare | Utilizare |
|---|---|---|
| `color-ink` | #17171D | Text principal, chip activ, mini player |
| `color-muted` | #6E6E78 | Text secundar, iconițe inactive |
| `color-warm` | #FFFDF8 | Fundalul ecranelor |
| `color-paper` | #FFFFFF | Carduri, câmpuri, tab bar |
| `color-soft` | #F6F4EF | Separatoare, etichete neutre |
| `color-border` | #E4DFD6 | Contur câmpuri, butoane secundare, chipuri |
| `color-pink` | #F70A63 | CTA principal, tab activ, accent brand |
| `color-pink-text` | #C20A4D | Linkuri, prețuri, text roz pe fundal deschis |
| `color-pink-soft` | #FFD4E4 | Fundal tab activ, badge-uri |
| `color-cyan` / `-soft` | #1FC6DD / #C9F4F7 | Accent Muzică |
| `color-yellow` / `-soft` | #FFC720 / #FFEFAE | Accent Povești, evenimente |
| `color-violet` / `-soft` | #7E61F2 / #E1D8FF | Accent Desene, **comunitatea părinților** |
| `color-green` | #75CC7F | Succes (vezi nota de accesibilitate 10.2) |

Pentru iconițele așezate pe fundalurile `-soft` se folosesc nuanțe închise: cyan #0B8DA1, galben #8D6A00, violet #6544CB. Valorile vin din `globals.css` (`.mega-icon-*`).

**Tonul de culoare al conținutului:** fiecare cântec, poveste sau serie are un `accent` sau `tone` în `site/src/data/*.ts`. Coperta folosește `-soft` ca fundal și nuanța închisă pentru iconiță. Fotografiile și coperțile reale își păstrează culorile originale (regula din Visual System V3.1).

### Tipografie
| Token | Font | Mărime / line-height | Utilizare |
|---|---|---|---|
| `font-display` | Baloo 2 ExtraBold | 30–34 / 105% | Titlul de pe Welcome, titlul paginii |
| `font-h1` | Baloo 2 ExtraBold | 26–28 / 110% | Titlu de detaliu (poveste, eveniment) |
| `font-h2` | Baloo 2 Bold | 20–22 / 120% | Titluri de secțiune („Explorează”) |
| `font-card-title` | Baloo 2 ExtraBold | 17–20 / 110% | Titluri de card, prețuri |
| `font-reading` | Nunito Regular | 17 / 155% | Textul poveștilor |
| `font-body` | Nunito SemiBold | 14–15 / 140% | Descrieri |
| `font-label` | Nunito Bold | 13 | Etichete de câmp, chipuri |
| `font-caption` | Nunito SemiBold | 12 | Metadate (durată, vârstă) |
| `font-button` | Nunito ExtraBold | 19 (principal) / 16 (secundar) | Butoane: 19 px pe roz, pentru contrast |

Fonturile trebuie incluse în aplicație (Google Fonts: Nunito, Baloo 2). Textul trebuie să respecte setarea de mărime a fontului din sistem (Dynamic Type / Font scale). Vezi 8.4.

### Spațiere
| Token | Valoare | Utilizare |
|---|---|---|
| `space-2xs` | 4 px | Între titlu și metadate |
| `space-xs` | 6 px | Între rândurile de cântec |
| `space-sm` | 8 px | Între chipuri, între iconiță și text |
| `space-md` | 12 px | Spațiu în grilă, padding în rând |
| `space-lg` | 16 px | Padding de card |
| `space-xl` | 20 px | **Marginea laterală a ecranului** |
| `space-2xl` | 22–24 px | Între secțiunile paginii |
| `safe-top` | 54–58 px | Zona de sus (status bar / Dynamic Island) |
| `safe-bottom` | 24–34 px | Indicatorul home |

### Raze și umbre
| Token | Valoare | Utilizare |
|---|---|---|
| `radius-sm` | 10 px | Badge-uri, etichete |
| `radius-md` | 14–16 px | Coperți mici, câmpuri |
| `radius-lg` | 20–22 px | Carduri, dale |
| `radius-xl` | 26–28 px | Carduri hero, foi de jos (bottom sheet) |
| `radius-pill` | 26 px | Butoane de 52 px înălțime |

Designul aplicației e plat: nu folosește umbre, separarea vine din culoare. Doar foaia de jos stă peste un fundal întunecat (`#17171D`, opacitate 55%).

---

## 3. Layout

> **Înălțimea ecranului în Figma: 390 × 867** (de la 18.11.2026; înainte 390 × 844). E proporția 20:9 a telefoanelor Android moderne, iar prototipul a fost testat pe un Xiaomi 13T Pro. În aplicația reală layout-ul e fluid: barele de jos se ancorează la marginea de jos (safe area), nu la o înălțime fixă.

- Marginea laterală este `space-xl` (20 px) pe toate ecranele. Lățimea utilă la 390 px este 350 px.
- Fiecare ecran e o coloană verticală. Paginile lungi se derulează, iar **tab bar-ul și mini playerul rămân fixe** jos.
- Grilele sunt pe 2 coloane, cu 12 px între ele (dalele Explorează, produsele din Shop).
- Caruselele orizontale au cardurile aliniate la marginea de 20 px și sunt tăiate la marginea din dreapta, ca să se vadă că se poate derula. Se derulează cu snap pe card.
- Ecranele principale au tab bar. Ecranele deschise peste ele au **bara de sus cu buton Înapoi**: Shop, Părinți, Evenimente, detaliile, Contact.

### Navigație
**Tab bar** cu 5 taburi, componenta `Tab Bar`, variantele `Active=…`: **Acasă · Muzică · Desene · Povești · Cont**.
- Shop Kids se deschide din Acasă (dala și caruselul) și din Cont.
- Părinți (comunitatea) se deschide din bannerul de pe Acasă, din Cont și din foaia de după login.
- Evenimentele se deschid din Acasă și din Cont.

### Fluxul de cont
```
Welcome ─┬─ „Creează cont de părinte” → Register → Cont creat (CTA WhatsApp) → Acasă
         ├─ „Am deja cont” → Login → Acasă + foaia „Bine ai revenit” (CTA WhatsApp)
         └─ „Explorează fără cont” → Acasă (fără banner de comunitate și fără Cont; tabul Cont arată Login)
```

---

## 4. Componente

| Componentă | Variantă | Proprietăți | Note |
|---|---|---|---|
| `Brand/Logo` | – | – | Logoul oficial (`site/public/eldad-kids-logo.jpg`, decupat, fundal transparent). **Doar pe fundal deschis.** Raport 2,12:1, înălțime minimă 40 px. Pe Acasă are lățimea 96, în barele de login 102, pe Welcome 260. |
| `Button/Primary` | – | `Etichetă` (text) | 52 px înălțime, lățime FILL, `color-pink`, text `font-button` alb. |
| `Button/Secondary` | – | `Etichetă` | 52 px, `color-paper`, contur 1,5 px `color-border`, text `color-ink`. |
| `Input Field` | – | `Etichetă`, `Text`, `Ochi` (bool) | Etichetă deasupra (`font-label`) și câmp de 52 px cu raza 16. `Ochi` arată sau ascunde parola. |
| `Tab Bar` | `Active=Acasă/Muzică/Desene/Povești/Cont` | – | 84 px cu zona de jos inclusă. Tabul activ are fundal `pink-soft` și text ExtraBold roz. |
| `Song Row` | – | `Titlu`, `Detalii` | 68 px. Copertă 52 px în culoarea tonului, buton play de 40 px. Când cântecul se redă, rândul are fundal `pink-soft`. |
| `Mini Player` | – | `Titlu`, `Detalii` | 60 px, fundal `color-ink`. Apare deasupra tab bar-ului cât timp rulează audio. |
| Checkbox | on / off | – | Pătrat de 24 px cu raza 7. Zona de atingere e **tot rândul** (minim 44 px). |
| Chip de filtru | activ / inactiv | – | 34 px. Activ: `ink` cu text alb. Inactiv: `paper` cu contur. |

---

## 5. Specificații pe ecrane

### 5.1 Welcome
- De sus în jos: link „Explorează fără cont” (dreapta sus), logo de 260 px, ilustrație (3 bule rotite cu −8°/0°/+8°), titlu `font-display`, subtitlu, paginație cu 3 puncte, apoi CTA-urile lipite jos.
- Paginația sugerează un onboarding de 3 slide-uri, cu swipe orizontal. **[DE DESENAT]** slide-urile 2 și 3 (Povești, Comunitate). Dacă rămâne un singur slide, se scot punctele.

### 5.2 Login
- Câmpuri: Email (`type=email`, `autocomplete=email`) și Parolă (`autocomplete=current-password`, cu ochiul de afișare).
- „Ai uitat parola?” deschide **[DE DESENAT]** ecranul Resetare parolă (email → „Ți-am trimis un link”).
- „Continuă cu Google” e opțional. Dacă nu se implementează, se scoate împreună cu separatorul „sau”.
- Nota de siguranță (`cyan-soft`) explică de ce copiii nu au cont.

### 5.3 Register
- Câmpuri: Nume, Email, Parolă (minimum 8 caractere, textul de ajutor e în câmp).
- **Obligatorii:** „Confirm că sunt părinte sau tutore” și acceptarea Termenilor. **Opțional și nebifat implicit:** newsletterul (cerință GDPR).
- „Creează contul” rămâne activ. La trimitere se arată erorile pe câmpuri (vezi 7).

### 5.4 Cont creat → CTA comunitate
- Logo, cerc de succes, „Contul e gata, {prenume}!” și cardul violet al comunității cu 3 beneficii.
- CTA principal **„Intră în grupul WhatsApp”** deschide linkul de invitație (`https://chat.whatsapp.com/…`, încă nefurnizat) în aplicația WhatsApp, cu fallback în browser.
- „Mai târziu · mergi la aplicație” duce pe Acasă.
- **Regula:** ecranul apare o singură dată, după înregistrare. Bannerul de pe Acasă rămâne până când părintele intră în grup sau îl închide.

### 5.5 Acasă (pagină lungă)
Ordinea secțiunilor: bara de sus (logo, clopoțel de notificări cu punct roz, avatar cu inițialele) → salut → căutare → „Continuă să asculți” (doar dacă există istoric) → banner comunitate → Explorează (grilă 2×2) → carusel „Cântece noi” → „Povestea zilei” → carusel „Desene pentru tine” → „Evenimente apropiate” (următorul eveniment) → carusel „Din Shop Kids” → mini player → tab bar.
- Produsele din Shop vin din API-ul Store al eldadshop.ro (vezi `src/lib/eldadshop.ts`, categoria 77). Prețul redus apare cu prețul vechi tăiat și un badge „-X%”.
- Utilizatorul care explorează fără cont nu vede salutul personalizat („Salut!”) și nici bannerul de comunitate.

### 5.6 Muzică
- Chipuri de filtru pe categorii (Toate, Eldad Kids, Închinare, Povești biblice, Live, Colind), playerul mare și lista completă cu toate cele 11 cântece din `musicTracks`.
- Player: copertă de 220 px, favorit, bara de progres cu buton de 16 px (se poate trage), apoi amestecare, înapoi, play/pause de 68 px, înainte, repetare.
- Audio-ul e partajat cu mini playerul global, la fel ca `GlobalMusicPlayer` de pe site.

### 5.7 Video (fost „Desene”)
- Conținutul real vine din `site/src/data/songs.ts`: 2 cântece animate (Samuel, Daniel în Babilon) și 2 videoclipuri oficiale cu echipa (Cu toată inima, Sunt doar un copil). Fiecare are copertă YouTube 16:9 și data publicării. Durata nu e afișată, pentru că nu e în date.
- Ecranul **Player video**: playerul, etichetele (tip, dată), descrierea, Favorit, „Pe YouTube ↗”, legătura spre povestea biblică cu același subiect și lista „Urmează”.
- Linkul spre canal: `https://www.youtube.com/@EldadKids` (iese din aplicație, marcat cu ↗).
- Seriile de mai jos rămân doar concept, până apar serii reale.

#### Concept anterior: serii
- Chipuri (Toate, Biblia, Muzică, Aventură, Familie), seria recomandată (violet) și lista de serii din `shows.ts`, cu vârsta și durata afișate **înainte** de deschidere, ca pe site.

### 5.8 Povești și detaliul unei povești
- Lista: „Povestea zilei” plus rânduri cu toate cele 6 povești din `stories.ts`. Tonul de culoare vine din câmpul `tone`.
- Detaliu: ilustrație, etichete (categorie, durată, vârstă), titlu, referința biblică (`pink-text`), paragrafele (`font-reading`), cardul „Ce învățăm” (`moral`), întrebările de discuție și bara fixă „Ascultă povestea”.
- „Ascultă povestea” e o **propunere**. Dacă nu există audio, bara se înlocuiește cu „Mărește textul” și „Întrebări”.

### 5.9 Shop Kids
- Bara de sus: Înapoi, titlul, coșul (cu badge care arată numărul de produse).
- Chipuri, grilă 2×2 de carduri (copertă 96 px, titlu pe **2 rânduri, apoi „…”**, preț și „+”), nota „Plata și livrarea se fac pe eldadshop.ro”.
- **„+” nu creează un coș local.** Deschide pagina produsului (`product.url`) pe eldadshop.ro, ca pe site. Coșul din bara de sus duce la `eldadshop.ro/cos`.
- Produs epuizat (`inStock=false`, de exemplu „Fă următorul pas”): coperta are opacitate 50%, badge-ul „Stoc epuizat” și „+” e dezactivat.

### 5.10 Cont
- Profil (avatar cu inițiale, nume, email, badge „Cont de părinte”), banner comunitate (violet), meniul 1 (Favorite, Înscrierile mele, Shop Kids, Evenimente & tabere), meniul 2 (Despre, Contact, Siguranță & confidențialitate, **Ieși din cont**).
- „Ieși din cont” cere confirmare printr-un dialog.

### 5.11 Părinți (comunitatea)
- Hero violet cu CTA alb „Intră în grupul WhatsApp ↗”, 3 beneficii, nota de siguranță și întrebări frecvente în acordeon.
- Nota de siguranță spune explicit că **numărul de telefon va fi vizibil celorlalți membri**. Nu se scoate: e o informație despre confidențialitate pe care părintele trebuie s-o știe înainte să intre.

### 5.12 Evenimente, detaliu eveniment, înscriere
- Lista: chipuri (Toate, Pentru copii, Concerte, Tabere), carduri cu data (blocul zi/lună), titlu, locație, vârstă, locuri disponibile și CTA. Datele vin din `events.ts`.
- Detaliu: ilustrație, status, titlu, fapte (dată, loc, vârstă și locuri), program (`schedule`) și CTA fix „Înscrie copilul”.
- Înscriere: rezumatul evenimentului, apoi Numele copilului, Vârsta, Telefonul părintelui și confirmarea „sunt părinte sau tutore”. CTA fix: „Trimite înscrierea”.
- **[DE DESENAT]** ecranul de confirmare a înscrierii („Te așteptăm pe 24 octombrie!”, adaugă în calendar, plus un CTA secundar spre comunitate).

### 5.13 Contact
- Nume, Email, chipuri de subiect (o singură alegere) și Mesaj (textarea de 110 px, minimum 10 caractere). CTA fix: „Trimite mesajul”.

### 5.14 [DE DESENAT] Despre Eldad Kids
- Conținutul vine din `src/app/despre/page.tsx`.

---

### 5.14b Ecranele din Cont
- **Siguranță & confidențialitate:** controlul părintelui (Modul copil, confirmare înainte de linkuri externe, istoric pe telefon), datele tale (ce salvăm, descărcare, politica și termenii ↗), apoi „Șterge contul” cu confirmare.
  - Textele legale (politica, termenii) se completează de echipă. Ecranul doar trimite spre ele.
- **Înscrierile mele:** filtrul Viitoare / Trecute și cardul înscrierii (dată, loc, copil, stare „Confirmată”), cu „Adaugă în calendar” și „Anulează înscrierea”.
  - Anularea cere confirmare și eliberează locul.
  - Când nu există înscrieri: „Nu ai înscrieri încă” + „Vezi evenimente”.
- **Notificări:** grupate „Azi” / „Mai devreme”, cu punct roz pentru necitite și „Citite toate”. Fiecare notificare deschide ecranul ei (eveniment, video, Shop, comunitate). Se deschid din clopoțelul de pe Acasă.
- **Setări:**
  - Notificări pe categorii; reducerile din Shop sunt **oprite implicit**;
  - Redare: autoplay, descărcări doar pe Wi-Fi, calitate video;
  - Aplicație: limbă, mărimea textului, versiune.
- **Editare profil:** poza, nume, email, telefon (opțional), „Copiii mei” (doar nume și vârstă, pentru completarea automată la înscrieri; fără cont de copil), „Schimbă parola” și butonul fix „Salvează modificările”.

### 5.14c Playlisturi pe momente și descărcări
- **Playlisturile**, cu cântecele reale din `musicTracks`:
  - **Dimineața:** Alo, Alo; Laudă; În fiecare zi; Veniți copii de pretutindeni (≈14 min);
  - **În mașină:** Lupta de la Gabaon; Învață de la Iov; A frânt temeliile morții; Ce minunat e Dumnezeu; Alo, Alo; Laudă (≈22 min);
  - **La culcare:** Mare și Sfânt; Dorința mea; Azi mă închin (≈11 min).

  Apar pe Acasă („Pentru fiecare moment”) și în Muzică, sub filtre. Componerea lor se poate schimba din date, fără să se schimbe designul.
- **Ecranul de playlist** (exemplul desenat: La culcare), cu tema de noapte: „Ascultă tot”, amestecare, descărcare, temporizatorul de somn și lista de cântece.
- **Temporizatorul de somn:**
  - opțiuni: 10/15/20/30 min, „La finalul cântecului” sau Oprit;
  - muzica se stinge treptat în ultimele 30 de secunde;
  - timpul ales se reține pentru playlistul „La culcare”.
- **Descărcările mele** (din Cont):
  - spațiul ocupat pe telefon (cântece și video), opțiunea „Descarcă doar pe Wi-Fi” (pornită implicit);
  - playlisturile descărcate, plus videoclipurile în curs de descărcare, cu progres și anulare;
  - „Șterge toate descărcările” cere confirmare.
  - Descărcările se pot asculta și în Modul copil.

### 5.15 Modul copil
Principiul vine de pe site: „Copilul explorează. Părintele păstrează controlul.”
- **Pornire:** Cont → „Modul copil” → ecranul de setare.
  - *Ce vede copilul:* Muzică, Video și Povești pot fi pornite sau oprite. Shop și linkurile spre YouTube sunt mereu ascunse.
  - *Timp de ecran pe zi:* 15/30/45 min, 1 oră sau fără limită.
  - *Ieșire:* o întrebare pentru adult (implicit) sau „ține apăsat 3 secunde”.
- **Ecranul copilului:** timpul rămas, lacătul „Părinte”, salut mare, 3 dale mari (Ascultă, Privește, Citește) și „Continuă”.
  - Fără căutare, Cont, Shop, banner de comunitate sau linkuri externe. Țintele de atingere au minimum 64 px.
- **Ecranele de conținut pentru copil** (Ascultă, Privește, Citește, Video), cu bara de jos „Acasă · Ascultă · Privește · Citește”:
  - butoane mari: play de 84–92 px, iconițe din bară de 30 px;
  - fără căutare, liste de redare cu amestecare, favorite sau „Pe YouTube”;
  - Video pentru copil: fundal închis, video mare, play/pauză, „Urmează”;
  - timpul rămas și lacătul „Părinte” sunt pe fiecare ecran.
- **Ieșirea:** „7 + 5 = ?” cu 4 răspunsuri mari. Un răspuns greșit face un „shake” scurt și nu blochează nimic. Răspunsul corect duce în Cont.
  - Întrebarea trebuie generată aleator la fiecare afișare, ca un copil mai mare să n-o poată memora.
- **Pauza:** apare când timpul se termină. Muzica se oprește treptat (fade-out de 3 s), nu brusc. „Părinte: mai adaugă 10 minute” trece tot prin poarta pentru părinți.
- **Reguli tehnice:**
  - modul copil rămâne activ după închiderea aplicației;
  - notificările sunt oprite cât timp e activ;
  - timpul se resetează la miezul nopții.

## 6. Stări și interacțiuni

| Element | Stare | Comportament |
|---|---|---|
| `Button/Primary` | Apăsat | Fundal `pink-text` (#C20A4D), scale 0,98 |
| `Button/Primary` | Încărcare | Spinner alb de 20 px în locul textului, dezactivat, își păstrează lățimea |
| `Button/Primary` | Dezactivat | Opacitate 40%, fără feedback la atingere |
| `Button/Secondary` | Apăsat | Fundal `soft` |
| `Input Field` | Focus | Contur de 2 px `pink` |
| `Input Field` | Eroare | Contur de 2 px `pink-text`, mesajul sub câmp (12 px, `pink-text`, iconiță „!”) |
| `Input Field` | Dezactivat | Fundal `soft`, text `muted` |
| Tab | Apăsat | Trece imediat în starea activă. Un al doilea tap pe tabul activ derulează la începutul paginii. |
| `Song Row` | Tap | Pornește cântecul și deschide mini playerul. Rândul devine „Se redă”. |
| `Song Row` | Apăsare lungă | Meniu: Adaugă la favorite, Redă următorul |
| Dală, card | Apăsat | Scale 0,97, 120 ms |
| Favorit (inimă) | Activ | Inimă plină `pink` și animație „pop” |
| Banner comunitate | Închidere | **[DE DESENAT]** buton X în colțul din dreapta sus. Odată închis, nu mai apare pe Acasă, dar rămâne disponibil în Cont. |
| Mini player | Tap | Deschide Muzică |
| Mini player | Swipe în jos | Oprește redarea și ascunde playerul (la fel ca X) |
| Bara de progres | Tragere | Derulare în piesă (seek). Afișează timpul în timpul tragerii. |
| Caruseluri | Swipe | Snap pe card, fără paginație |
| Foaia de jos | Swipe în jos sau tap pe fundal | Se închide, la fel ca „Nu acum” |

---

## 7. Cazuri limită

**[DE DESENAT] pentru stările de mai jos.**

- **Erori la login:** „Email sau parolă greșită.” apare deasupra butonului, iar câmpurile primesc starea de eroare. Fără rețea: „Nu ai conexiune. Încearcă din nou.” și butonul „Reîncearcă”.
- **Erori la înregistrare:** câmp gol: „Completează {câmpul}.” Email invalid: „Adresa de email nu pare corectă.” Parolă: „Parola are nevoie de cel puțin 8 caractere.” Fără confirmarea de părinte: „Confirmă că ești părinte sau tutore ca să continui.”
- **Încărcare:** schelete (skeleton) pentru carduri și rânduri, în `soft` cu efect shimmer de 1,2 s. Nu se folosesc spinnere pe tot ecranul.
- **Shop indisponibil (API eșuat):** cardul „Nu am putut încărca produsele.” cu butonul „Deschide eldadshop.ro”.
- **Stări goale:** Favorite: „Încă nu ai favorite. Atinge ♥ la un cântec sau o poveste.” Înscrieri: „Nu ai înscrieri încă.” plus „Vezi evenimente”. Căutare fără rezultate: „Nu am găsit nimic pentru «x».” și sugestii.
- **Texte lungi:** titlurile de produs au maximum 2 rânduri, apoi „…”. Titlurile din Song Row au 1 rând, apoi „…”. Titlurile de poveste și eveniment se împart pe mai multe rânduri, maximum 3. Numele lung de pe profil are 1 rând, apoi „…”.
- **Date lipsă:** dacă nu există copertă, se folosește blocul colorat cu iconiță, ca acum. Dacă nu există audio, butonul play e ascuns.
- **Eveniment plin** (`seatsLeft=0`): CTA-ul devine „Listă de așteptare” (secundar), iar badge-ul arată „Complet”.

---

## 8. Animații

| Element | Declanșator | Animație | Durată | Easing |
|---|---|---|---|---|
| Foaia de jos | Apariție după login | Urcă de jos, fundalul trece de la 0 la 55% | 280 ms | `cubic-bezier(.2,.8,.2,1)` |
| Mini player | Pornește audio | Urcă 16 px și apare treptat | 220 ms | ease-out |
| Card sau dală | Apăsare | Scale 1 → 0,97 → 1 | 120 ms | ease-out |
| Inimă favorit | Activare | Scale 1 → 1,25 → 1 | 260 ms | spring |
| Ilustrația de pe Welcome | Repaus | Bulele plutesc ±4 px (ca `floaty` de pe site) | 5 s, în buclă | ease-in-out |
| Tranziție între ecrane | Push | Intrare din dreapta (implicit iOS/Android) | sistem | sistem |

Dacă sistemul are activat **Reduce Motion**, se scot plutirea și efectul „pop”. Tranzițiile devin estompări de 150 ms.

---

## 9. Accesibilitate

### 9.1 Ordinea focusului și etichete
- Ordinea focusului: bara de sus → conținutul, de sus în jos → mini player → tab bar.
- Butoanele care au doar iconiță au nevoie de etichetă: Înapoi („Înapoi”), Notificări („Notificări, 1 nouă”), Căutare, Coș („Coș, {n} produse”), Favorit („Adaugă la favorite”, cu starea selectat sau neselectat), Play („Redă {titlu}”), X mini player („Oprește redarea”).
- Tab bar: rolul `tab`, iar tabul activ e anunțat ca „selectat”.
- Coperțile și ilustrațiile decorative sunt ascunse pentru cititorul de ecran.
- Linkurile externe (WhatsApp, eldadshop.ro) anunță: „Se deschide în afara aplicației”.
- Bara de progres e un slider ajustabil, cu valoarea „1 minut 9 secunde din 2 minute 52”.

### 9.2 Probleme de contrast găsite (trebuie rezolvate)
| Combinație | Contrast | Verdict | Recomandare |
|---|---|---|---|
| Text alb pe `color-pink` (butoanele primare) | ~4,0:1 | ✅ după corectură | **Rezolvat:** eticheta butonului are acum **19 px ExtraBold**, adică „text mare” WCAG (prag 3:1). Culoarea brandului rămâne neschimbată. |
| `pink-soft` pe `pink` („Continuă să asculți”) | ~3,1:1 | ✅ după corectură | **Rezolvat:** text alb plin |
| Etichetă tab activ, `pink` pe `pink-soft` | ~3,0:1 | ✅ după corectură | **Rezolvat:** eticheta tabului activ e `pink-text` (~4,6:1) |
| Bifă albă pe `color-green` (Cont creat) | ~2,0:1 | ✅ după corectură | **Rezolvat:** cercul de succes e #3F9A4A |
| `color-muted` pe `color-warm` | ~5,0:1 | ✅ | – |
| `pink-text` pe `color-warm` | ~6,0:1 | ✅ | – |

### 9.3 Ținte de atingere
- Minimum **44 × 44 px**. Atenție la „X” din mini player (32 px vizibil, zona de atingere trebuie extinsă la 44 px) și la etichetele mici.
- Checkboxurile au ca zonă de atingere tot rândul.

### 9.4 Mărimea textului
- Totul trebuie să funcționeze până la 200% mărime de text. Grilele de 2 coloane trec pe 1 coloană peste 150%.

---

## 10. Stare (11.11.2026)
Construite în Figma cu pluginul local `figma-plugin/`. Fiecare mod a rulat cu toți pașii OK și a fost verificat pe capturi și video.

**Polish (11.11.2026)**: ecranele de mai jos au fost refăcute cu aceleași nume de elemente, așa că legăturile de prototip se refac singure.
- **Acasă**: card „Continuă să asculți” în gradient, dale, carusele, povestea zilei, eveniment, Eldad Shop. Variantele „se încarcă” și „după login” sunt aliniate.
- **Muzică**: cele 11 cântece. **Player** nou, pe tot ecranul, care urcă de jos.
- **Video** și **Player video**, acesta din urmă pe temă închisă.
- **Povești** și **Poveste · Detaliu**: ilustrație pe toată lățimea, foaie de lectură, bară de ascultare.
- **Cont**, cu meniuri grupate.
- **Welcome**, Onboarding 2–3, **Login**, **Register** (cu „Continuă cu Apple”) și variantele cu erori.
- **Shop Kids**, **Evenimente** (cele 4 evenimente reale) și **Eveniment · Detaliu**.
- **Modul copil**: Acasă, Ascultă, Privește, Citește.
- Separat: playlisturi, temporizator și descărcări. Pagina **🎨 Design System** cu variabile, stiluri de text și componente cu stări. Pagina **🚀 Store Pack** (vezi `docs/store-listing.md`).

Coperțile și ilustrațiile reale sunt puse peste tot, prin modul `covers`, care rulează la fiecare refacere.

Rămâne de făcut:
1. Linkul de invitație al grupului WhatsApp.
2. ~~Polish pe ecranele mici~~: făcut pe 11.11.2026 (modurile `small1`–`small3`).
3. ~~Stările „Căutare fără rezultate”, offline, eveniment plin cu listă de așteptare~~: făcute pe 11.11.2026 (modurile `small1`, `offline`, `waitlist`).
4. Ilustrații dedicate fiecărei povești. Cele de acum vin din datele site-ului și nu se potrivesc toate cu povestea.
5. Deciziile pentru publicare din `docs/store-listing.md` și alegerea iconiței, după feedbackul final.
