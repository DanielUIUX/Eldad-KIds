# Eldad Kids: pachetul App Store / Google Play

Imaginile sunt în fișierul Figma, pe pagina **🚀 Store Pack**, creată de modul `store` al pluginului. Textele de mai jos sunt o **propunere**. Tot ce e marcat **[DE CONFIRMAT]** trebuie hotărât înainte de publicare.

---

## 1. Imagini

| Ce | Mărime | Unde în Figma | Note |
|---|---|---|---|
| Iconița iOS | 1024 × 1024 PNG | `App Icon A/B/C` | Fără transparență și fără colțuri rotunjite, pentru că Apple aplică singur masca. |
| Iconița Google Play | 512 × 512 PNG | aceeași iconiță, exportată la 0,5× | Pentru varianta adaptivă din aplicație: fundal plin și desenul de prim-plan în zona sigură de 66 / 108 dp. |
| Ecranul de pornire iOS | ecran întreg | `Splash · iOS` | În Xcode: Launch Screen cu logoul centrat pe #FFFDF8. |
| Ecranul de pornire Android 12+ | sistem | `Splash · Android 12+` | `windowSplashScreenBackground` #FFFDF8, cu iconița animată sau statică. |
| Feature graphic Google Play | 1024 × 500 | `Google Play · Feature graphic` | Obligatoriu pe Google Play. |
| Capturi App Store | 1320 × 2868 (iPhone 6,9″) | `App Store 6.9″ · 1…7` | Apple le micșorează automat pentru ecranele mai mici. Maxim 10 capturi. |
| Capturi Google Play | 1080 × 1920 | `Google Play · 1…7` | Minim 2, maxim 8 capturi. |

**Iconița [DE CONFIRMAT]:**
- **A**: logoul pe fundal crem;
- **B**: logoul pe un card alb, pe roz;
- **C**: un semn simplu, o notă muzicală pe roz.

Logoul complet are text mic, care la 60 px se citește greu. Recomand ca iconița să fie **C** sau un semn desenat din logo (de exemplu, doar „EK” sau personajul, dacă există unul). Variantele A și B se pot folosi pe ecranul de pornire și pe feature graphic.

**Ordinea capturilor** (primele 3 se văd direct în rezultatele căutării):
1. Muzică, povești și video pentru copii (Acasă)
2. Cântecele Eldad Kids, oricând (Muzică)
3. Liniște la culcare (playlistul La culcare)
4. Cântece animate și clipuri (Video)
5. Povești din Biblie (Povești)
6. Modul copil, un spațiu sigur
7. Comunitatea părinților

---

## 2. Texte: App Store

| Câmp | Limită | Text propus |
|---|---|---|
| Nume | 30 | **Eldad Kids** |
| Subtitlu | 30 | Muzică și povești creștine |
| Text promoțional | 170 | Cântecele Eldad Kids, povești din Biblie și clipuri animate, într-o aplicație sigură pentru copii, cu playlisturi pentru dimineață, drum și culcare. |
| Cuvinte cheie | 100 | copii,cantece,povesti,biblie,crestin,muzica,desene,animate,familie,culcare,inchinare,duminica |

**Descriere** (folosită și pentru Google Play):

> Eldad Kids aduce cântecele, poveștile și clipurile Eldad Kids într-o aplicație făcută pentru copii și părinți.
>
> **Muzică**
> • Cântecele Eldad Kids, oricând
> • Playlisturi pentru fiecare moment: Dimineața, În mașină, La culcare
> • Temporizator de somn: muzica se stinge încet, ca să nu trezească pe nimeni
> • Descărcări pentru drum, ca să asculți și fără internet
>
> **Video**
> • Cântece animate și videoclipuri cu echipa Eldad Kids
>
> **Povești din Biblie**
> • De citit împreună sau de ascultat
> • „Ce învățăm” și întrebări pentru discuția în familie
>
> **Modul copil**
> • Un spațiu doar pentru copii: Muzică, Video și Povești
> • Fără linkuri externe și fără Shop
> • Timp de ecran ales de părinte, cu o pauză blândă la final
> • Ieșirea e protejată de o întrebare pentru adulți
>
> **Pentru părinți**
> • Comunitatea părinților, într-un grup WhatsApp
> • Evenimente și tabere Eldad Kids, cu înscriere din aplicație
> • Cărți pentru copii de la Eldad Shop

---

## 3. Texte: Google Play

| Câmp | Limită | Text propus |
|---|---|---|
| Nume | 30 | **Eldad Kids** |
| Descriere scurtă | 80 | Cântece, povești din Biblie și clipuri animate pentru copii. |
| Descriere completă | 4000 | aceeași descriere de mai sus |

---

## 4. Decizii înainte de publicare [DE CONFIRMAT]

1. **Categoria pe App Store.**
   - Varianta 1: **Educație** ca principală și **Muzică** ca secundară.
   - Varianta 2: **Categoria Kids**. Atunci, *orice* link extern (Shop, WhatsApp, YouTube) și orice achiziție trebuie să treacă printr-o **poartă pentru părinți**, iar aplicația nu poate avea reclame sau analiză de la terți.

   Aplicația are deja poarta în Modul copil. Pentru categoria Kids, ar trebui pusă și în fața linkurilor din zona pentru părinți.
2. **Google Play: publicul țintă.** Dacă publicul include copii sub 13 ani, se aplică **politica Families**:
   - politică de confidențialitate;
   - doar SDK-uri aprobate pentru familii;
   - fără colectare de date de la copii fără acord.
3. **Clasificarea de vârstă:** 4+ pe App Store și „Toată lumea” pe Google Play, după chestionarele oficiale.
4. **Politica de confidențialitate (URL obligatoriu)**, plus datele pentru „App Privacy” (Apple) și „Data safety” (Google). Din design reiese că aplicația colectează:
   - numele și emailul părintelui, la contul de părinte;
   - vârsta copilului.

   Lista finală o stabilește dezvoltarea.
5. **Contul pentru Apple Review:** un cont de test de părinte, trecut în App Store Connect.
6. **Linkul grupului WhatsApp:** în design e încă un link provizoriu.
