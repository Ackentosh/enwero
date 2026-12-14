# Envero, groepswebsite

Statische website voor GitHub Pages. Geen bouwstap: de bestanden in deze map zijn de site.

## Inhoud

| Bestand of map | Wat het is |
|---|---|
| `index.html` | Home |
| `bedrijven.html` | Bedrijven, routes naar de groep en fit check |
| `over-ons.html` | Team, herkomst, missie, visie en principes |
| `contact.html` | Contact en vragen |
| `404.html` | Pagina voor niet-bestaande adressen |
| `css/site.css` | Alle opmaak |
| `js/site.js` | Tabs, fit check en uitklappers |
| `fonts/` | Newsreader en Schibsted Grotesk (SIL Open Font License, licenties in de map) |
| `img/` | Teamfoto's en twee sfeerbeelden (WebP) |
| `.nojekyll` | Laat GitHub de bestanden ongewijzigd uitserveren |

## Publiceren op GitHub Pages

1. Maak een repository aan en zet de inhoud van deze map in de hoofdmap van de repository (dus `index.html` bovenaan, niet in een submap).
2. Ga in de repository naar Settings, dan Pages.
3. Kies bij Source voor "Deploy from a branch", selecteer de branch `main` en de map `/ (root)` en sla op.
4. Na enkele minuten staat de site op het adres dat GitHub op die pagina toont.

Voor een eigen domein vul je op dezelfde pagina het domein in bij Custom domain en stel je de DNS in zoals GitHub daar aangeeft. GitHub maakt dan zelf een bestand `CNAME` aan in de repository.

Alle verwijzingen in de site zijn relatief. De site werkt daardoor zowel op `gebruikersnaam.github.io/repository/` als op een eigen domein.

## Voor livegang

- **Zoekmachines:** elke pagina bevat nu `<meta name="robots" content="noindex">`, omdat dit een conceptversie is. Verwijder die regel uit de vier pagina's zodra de site af is.
- **Open plekken in de tekst** (zichtbaar gemarkeerd op de site):
  - aanbod en doelgroep nog invullen
  - bezoekadres nog invullen
  - e-mailadres nog invullen
- **Sitemap:** nog niet toegevoegd, omdat het domein niet vaststaat. Voeg `sitemap.xml` toe en verwijs ernaar in `robots.txt` zodra het domein bekend is.
- **Buzzo:** het label "AI-softwarefabriek" wijkt af van wat op buzzo.nl staat.

## Lokaal bekijken

Open `index.html` in een browser. Er is geen server nodig.
