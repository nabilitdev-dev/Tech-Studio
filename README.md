# Amin Studio

Deutschsprachige Website für Webdesign und Automatisierung im Raum München mit Astro, TypeScript und nativem CSS.

## Leistungen und Automatisierungen

Die Startseite verlinkt sieben Leistungen. Sechs haben eigene Seiten unter `/leistungen/`. Die siebte ist die bestehende Übersicht `/Automatisierung/` mit Links zu 14 Abläufen. Die 20 neuen Seiten beziehen ihre Texte, Beispiele, FAQ und Verweise aus `src/lib/topics.ts`. Die acht Simulationen verwenden auf Übersicht und Detailseiten dieselben Daten aus `src/lib/workflows.ts`.

Die Startseite zeigt die kompakten Karten für Basic, Business und Enterprise. Der vollständige Vergleich steht unter `/leistungen-und-preise/`. Preise, Kurzbeschreibungen und Vergleichswerte stehen in `src/lib/packages.ts`. Die Themenzuordnung wird in `src/lib/topics.ts` gepflegt. Die Projektanfrage übernimmt das Paket und bei aktivem JavaScript auch das gewählte Thema. Der frühere Anfragepfad für „Individuell“ öffnet die Auswahl für Enterprise.

## Branchen

Die Übersicht unter `/branchen/` zeigt sieben Handwerksbranchen als Beispiele. „Andere Branche“ öffnet die Projektanfrage mit einem freien Feld für Branche und Vorhaben. Jede hat eine eigene Datei unter `src/lib/branchen/`. In `index.ts` stehen die Reihenfolge, die Verknüpfungen zu Leistungen und die Bezeichnungen für das Kontaktformular. Die Abschnitte einer Seite lassen sich einzeln als Fließtext, Vergleich, Beispiel, Liste oder Abfolge von Schritten anordnen.

Die Projektanfrage führt mit `?branche=<slug>#kontakt` zur Startseite. Mit JavaScript wird ein passender Satz in das leere Textfeld eingetragen. Die Paketwahl bleibt offen. Die regionalen Seiten behalten den Raum München als Einzugsgebiet.

Bei GitHub Pages übergibt der vorhandene Workflow `--site` und `--base`. Ohne diese Parameter verwenden Canonicals und `sitemap.xml` die Projektadresse auf GitHub Pages. Für eine eigene Domain beim Build `npm run build -- --site https://example.org` mit der tatsächlichen Domain ausführen. Die Sitemap enthält die Startseite, den Paketvergleich, 21 Themen, die Branchenübersicht und sieben Branchenseiten.

GitHub Pages liefert nur statische Dateien aus. Für den Formularversand ist der Node-Betrieb mit SMTP oder ein separat eingerichteter Formulardienst erforderlich.

## Lokal starten

Node.js 24 LTS und npm verwenden.

```sh
npm ci
npm run dev
```

## Produktionsbetrieb

Die Werte aus `.env.example` als Umgebungsvariablen des Hostingdienstes oder in einer lokalen `.env` hinterlegen. `CONTACT_FROM` ist die beim Mailanbieter freigegebene Absenderadresse, `CONTACT_TO` das Postfach für Anfragen. Die E-Mail-Adresse des Besuchers wird als Reply-To gesetzt. Für SMTP über Port 465 `SMTP_SECURE=true` verwenden. Bei Port 587 werden Zugangsdaten über STARTTLS übertragen.

```sh
npm run build
npm start
```

Der Node-Adapter liefert die statischen Seiten und verarbeitet das Formular unter `POST /api/kontakt`. `HOST` und `PORT` steuern die Bindung des Servers. Der Versand erfordert eine funktionierende SMTP-Konfiguration.

## Abnahme

```sh
npm run check
npm test
```

Die Playwright-Tests nutzen unter Windows ein installiertes Edge, ansonsten Chromium (`npx playwright install chromium`). Sie starten den Produktionsserver auf Port 4437 und einen lokalen SMTP-Testserver auf Port 4547. Paketdaten für Preisvergleich, mobile Karten und Formular stehen in `src/lib/packages.ts`.

