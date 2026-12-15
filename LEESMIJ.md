# Envero, startpagina voor GitHub Pages

Statische site: een pagina (`index.html`), zonder bouwstap. Gemaakt op 15 december 2026 uit het ontwerp "Startpagina · espresso en oker".

## Publiceren

1. Maak op GitHub een repository aan, bijvoorbeeld `envero-site`.
2. Zet de inhoud van deze map in de hoofdmap van de repository (dus `index.html` bovenaan, niet in een submap). Uploaden kan via "Add file", "Upload files".
3. Ga naar Settings, Pages. Kies bij "Build and deployment" de bron "Deploy from a branch", branch `main`, map `/ (root)`.
4. Na een minuut staat de site op `https://<gebruikersnaam>.github.io/<repository>/`.

Alle paden in de site zijn relatief. Hij werkt daardoor ongewijzigd op een eigen domein, op `<naam>.github.io` en in een submap.

## Eigen domein

Vul bij Settings, Pages het domein in. GitHub maakt dan zelf het bestand `CNAME` aan. Stel bij de domeinbeheerder de DNS in zoals GitHub aangeeft en zet daarna "Enforce HTTPS" aan.

## Voor het openbaar gaat

- `index.html` bevat `<meta name="robots" content="noindex">`. Zoekmachines nemen de site daardoor niet op. Haal die regel weg zodra de site openbaar mag.
- Deze links hebben nog geen bestemming en wijzen nu naar de bovenkant van de pagina: Lees ons manifest, Maak kennis met onze ondernemingen, Onze mensen.
- Menu en knoppen wijzen naar blokken op deze pagina, omdat de andere pagina's er nog niet zijn.
- In de voet ontbreken e-mailadres, telefoonnummer en een privacyverklaring.

## Inhoud van de map

| Bestand | Wat het is |
|---|---|
| `index.html` | De startpagina |
| `404.html` | Pagina voor een adres dat niet bestaat |
| `assets/css/site.css` | Opmaak en lettertypen |
| `assets/js/site.js` | Uitklappen van de drie pijlers |
| `assets/fonts/` | Jost en Hanken Grotesk, zelf gehost; licenties erbij |
| `assets/img/` | Twee foto's |
| `assets/logo/` | Logo's van de ondernemingen |
| `.nojekyll` | Zegt tegen GitHub dat de bestanden ongewijzigd geserveerd worden |
| `robots.txt` | Staat zoekmachines toe de pagina te lezen; de noindex-regel in de pagina beslist |

Zonder JavaScript blijft alle tekst leesbaar: de drie pijlers staan dan alle drie open.
