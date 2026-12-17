# LK Electrics — website

One-page website voor **LK Electrics** (vroeger "Kodraljiu Elektriciteit"; naam gewijzigd door eigenaar, dec 2026), elektriciens in West-Vlaanderen (België).
Domein en e-mailadres bevatten nog de oude naam; teamnamen (Kodralija/Kodraljiu) zijn persoonsnamen en blijven.
Live op: https://kodraljiuelektriciteitswerken.site/
Repo: https://github.com/lodin123/elektriciteitswerken-Kodraljiu

## Taal en toon
- Alle tekst op de site is in het **Nederlands (Vlaams)**, aanspreekvorm **"u"**.
- Toon: professioneel, betrouwbaar, nuchter. Geen overdreven marketingtaal.
- Antwoord de eigenaar (Lod) in het Nederlands.

## Techniek
- Puur **HTML + CSS + JavaScript**, geen framework, geen build-stap.
- Bestanden:
  - `index.html` — de volledige pagina (header, hero, diensten, over ons, realisaties, team, reviews, contact, footer)
  - `style.css` — alle stijlen; kleuren als CSS-variabelen in `:root`
  - `script.js` — particles.js, AOS-scrollanimaties, hero-parallax, reviewslider, realisatiefilter, hamburgermenu, actieve navlink, formulier
  - `sitemap.xml`, `robots.txt`, `google4435719ee1bbff5e.html` (Google Search Console-verificatie: NIET verwijderen of hernoemen)
- Externe bibliotheken via CDN: Google Fonts (Archivo), Font Awesome 6.5, AOS 2.3.4, particles.js 2.0.
- Lokaal bekijken: Live Server-extensie in VS Code ("Go Live", poort 5500).
- Contactformulier gebruikt het `netlify`-attribuut. Dat werkt alleen als de site op Netlify gehost wordt. **Nog na te gaan** of berichten echt aankomen.

## Huisstijl
- Kleuren (zie `:root` in `style.css`):
  - `--navy: #0a1628` (hoofdkleur, donkere achtergronden)
  - `--navy-light: #112240`
  - `--yellow: #c94040` — let op: de naam zegt "yellow" maar het is het **merkrood**
  - `--yellow-dark: #a83232` (rood voor tekst op lichte achtergrond)
  - `--gray: #64748b`, `--gray-light: #f1f5f9`
  - Helder rood/koraal **op donkere achtergrond** (hero): `#ff4d4d` → `#ff7a63`, iconen `#ff5a4f` (contrast 5,5–7:1 op navy; #c94040 haalt daar maar 3,7:1)
- Lettertype: **Archivo Expanded** (Google Fonts, `font-stretch: 125%`, 400–800) overal (gekozen door eigenaar, dec 2026). Breed lettertype: test altijd op 320px of tekst niet buiten beeld valt.
- Afronding: `--radius: 12px` voor kaarten; **knoppen zijn pilvormig** (`border-radius: 999px`).
- Knoppen: wit met navy tekst op donkere achtergrond; navy met witte tekst in het contactformulier. Geen felrode knoppen (eigenaar vond die afschrikken).
- Gsm (≤768px): vaste afgeronde balk onderaan met Bellen / WhatsApp (koraalrood rgba(255,110,95,.65), witte tekst 5,4:1; iconen van alle drie koraal #ff8a75) / Offerte; de zwevende WhatsApp-knop is daar verborgen.
- Hero: woorden verschijnen één voor één; eenmalige glans bij openen enkel over de titel (woord na woord); "West-Vlaanderen." glanst om de 7 s. Alles uit bij `prefers-reduced-motion`. Foto beweegt niet mee met de cursor, tekst slechts heel licht.
- Gebruik bestaande variabelen en stijlen; geen losse nieuwe kleuren of knopstijlen verzinnen.

## Contactgegevens (overal gelijk houden)
- Telefoon: 0472 52 22 82 (`tel:+32472522282`)
- E-mail: Kodraljiu@gmail.com
- WhatsApp: https://wa.me/32472522282
- Regio: West-Vlaanderen, vooral de kust (bevestigd door eigenaar, dec 2026)
- Contactgegevens staan op meerdere plaatsen: hero, contactsectie, WhatsApp-knop, footer én de schema-markup (JSON-LD) in `<head>`. Pas ze altijd overal aan.

## Harde regels
1. **Geen verzonnen reviews, cijfers of claims.** Reviews alleen als het echte klantreviews zijn (bij voorkeur gelinkt aan het Google-bedrijfsprofiel). Cijfers zoals "75+ projecten", "100% tevreden" of "24/7 beschikbaar" alleen als de eigenaar bevestigt dat ze kloppen. Bij twijfel: vragen, niet verzinnen.
2. **Geen AREI-keuringen aanbieden.** In België mag enkel een erkend controleorganisme een elektrische keuring uitvoeren en een attest afleveren. Wel toegestaan: installaties keuringsklaar maken, inbreuken herstellen na een afgekeurde keuring, conform maken volgens het AREI.
3. **Geen placeholders of instructietekst zichtbaar voor bezoekers** (zoals "Vervang de placeholders...").
4. **Afbeeldingen:** altijd optimaliseren voor web (doel < 300 KB per foto, juiste extensie, WebP of JPEG) en **EXIF/GPS-gegevens verwijderen** vóór ze op de site komen.
5. Openingsuren en beschikbaarheid moeten overeenkomen tussen de zichtbare tekst en de schema-markup.
6. Geen nieuwe zware bibliotheken toevoegen voor kleine effecten.

## Werkwijze
- Commit vóór grote wijzigingen, zodat er altijd een veilig punt is.
- Test elke wijziging op **375px (telefoon), 768px (tablet) en 1440px (desktop)**.
- Houd rekening met toegankelijkheid: contrast minstens 4,5:1, alt-teksten, labels bij formuliervelden, zichtbare focus.
- Kleine, duidelijke wijzigingen; leg kort uit wat je veranderd hebt.

## Openstaande verbeterpunten (review dec 2026)
### Eerst oplossen (eigenaar moet info geven)
- [ ] Reviews: echt of niet? Zo niet: vervangen door echte reviews of sectie verwijderen.
- [ ] Realisaties: placeholders vervangen door echte werffoto's (of sectie verbergen) en de zichtbare instructietekst onder de galerij verwijderen.
- [x] Dienst "Keuringen" herformuleerd: keuringsklaar maken, keuring zelf via een extern erkend keuringsorganisme (partner), herstellen na afkeuring (bevestigd door eigenaar, dec 2026). Review over "elektrische keuring" verwijderd, realisatie hernoemd.
- [ ] Teamfoto's vervangen door professionele werkfoto's; `team2.jpg` bevat GPS-gegevens, `team1.jpg` is een selfie waar het gezicht amper op staat.
- [x] Openingsuren: ma–zo (elke dag) 08:00–18:00 (bevestigd door eigenaar, dec 2026). "24/7" overal verwijderd; uren zichtbaar bij contact en in schema. Geen 24/7- of spoeddienst beloven.
- [ ] Contactformulier testen op de live site.

### Beter maken (kan meteen)
- [x] Reviewslider: op desktop één brede kaart met de volgende afgesneden; navigatiepuntjes slaan kaarten over.
- [x] Witte tekst op rode knoppen; placeholdertekst in formuliervelden donkerder (nu #94a3b8 = 2,6:1).
- [x] Afbeeldingen optimaliseren (hero 194 KB, teamfoto's 480×480 ~30 KB, EXIF/GPS verwijderd).
- [x] Naam gecontroleerd: "Liridon Kodralija" is correct gespeld (bevestigd door eigenaar, dec 2026). Niet "corrigeren" naar Kodraljiu.
- [x] Dienstkaarten: verschillende kleurverlopen (blauw/olijf/bordeaux/groen) gelijktrekken met de huisstijl.
- [x] `og:image` naar volledige URL (https://kodraljiuelektriciteitswerken.site/...) en een favicon toevoegen.
- [ ] Schema-markup: GitHub-`sameAs` is verwijderd. Er is nog geen Google-bedrijfsprofiel (dec 2026); `sameAs` toevoegen zodra dat er is.
- [x] Footer-nav: link "Realisaties" toevoegen. Hamburgerknop: `aria-expanded` bijwerken.

### Afwerking
- [ ] Particles.js en parallax lichter maken of uitschakelen bij `prefers-reduced-motion`.
- [ ] Werkgebied concreter maken (gemeenten) voor lokale SEO. Nu: "West-Vlaanderen, vooral de kust". Verzonnen plaatsnamen bij realisaties en reviews zijn verwijderd (Google toonde Kortrijk/Roeselare/Veurne als werkgebied).
- [x] `meta keywords` verwijderd.
