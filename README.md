# Amin Studio

Deutschsprachige Website für Webdesign und Automatisierung im Raum München mit Astro, TypeScript und nativem CSS.

## Leistungen und Automatisierungen

Die Startseite verlinkt sieben Leistungen. Sechs haben eigene Seiten unter `/leistungen/`. Die siebte ist die bestehende Übersicht `/Automatisierung/` mit Links zu 14 Abläufen. Die 20 neuen Seiten beziehen ihre Texte, Beispiele, FAQ und Verweise aus `src/lib/topics.ts`. Die acht Simulationen verwenden auf Übersicht und Detailseiten dieselben Daten aus `src/lib/workflows.ts`.

Die Startseite zeigt die kompakten Karten für Basic, Business und Enterprise. Der vollständige Vergleich steht unter `/leistungen-und-preise/`. Preise, Kurzbeschreibungen und Vergleichswerte stehen in `src/lib/packages.ts`. Die Themenzuordnung wird in `src/lib/topics.ts` gepflegt. Die Projektanfrage übernimmt das Paket und bei aktivem JavaScript auch das gewählte Thema. Der frühere Anfragepfad für „Individuell“ öffnet die Auswahl für Enterprise.

## Branchen

Die Übersicht unter `/branchen/` zeigt sieben Handwerksbranchen als Beispiele. „Andere Branche“ öffnet die Projektanfrage mit einem freien Feld für Branche und Vorhaben. Jede hat eine eigene Datei unter `src/lib/branchen/`. In `index.ts` stehen die Reihenfolge, die Verknüpfungen zu Leistungen und die Bezeichnungen für das Kontaktformular. Die Abschnitte einer Seite lassen sich einzeln als Fließtext, Vergleich, Beispiel, Liste oder Abfolge von Schritten anordnen.

Die Projektanfrage führt mit `?branche=<slug>#kontakt` zur Startseite. Mit JavaScript wird ein passender Satz in das leere Textfeld eingetragen. Die Paketwahl bleibt offen. Die regionalen Seiten behalten den Raum München als Einzugsgebiet.

Bei GitHub Pages übergibt der vorhandene Workflow `--site` und `--base`. Ohne diese Parameter verwenden Canonicals und `sitemap.xml` die Projektadresse auf GitHub Pages. Für eine eigene Domain beim Build `npm run build -- --site https://example.org` mit der tatsächlichen Domain ausführen. Die Sitemap enthält die Startseite, den Paketvergleich, 21 Themen, die Branchenübersicht, sieben Branchenseiten sowie die Designgalerie und elf Designseiten.

GitHub Pages führt kein PHP aus. Das Anfrageformular versendet dort nichts, und die Datenschutzerklärung zeigt mit `PUBLIC_HOSTING=github-pages` die passenden Texte.

## Designgalerie

Unter `/designs/` lassen sich elf fiktive Onepager nach Stil filtern. Die Startseite zeigt Voltwerk, Pigment und Firstwerk sowie einen separaten Link zu Nordgrat. Jede der sieben Branchenseiten führt zu ihrem eigenen Beispiel. Luftlinie gehört zur Klima- und Kältetechnik.

Die Karten öffnen die jeweilige Seite unter `/designs/<id>/` im selben Tab. Die Herkunft und der gewählte Stil bleiben für den Rückweg im Browser-Verlauf gespeichert. Ein geteilter Direktlink führt zurück zur Galerie. Die Funktionen innerhalb der Entwürfe simulieren etwa eine Terminauswahl oder eine Anfragebearbeitung. „Design anfragen“ öffnet das bestehende Formular von Amin Studio. Ein bereits bearbeiteter Projekttext wird beim Wechsel von der Startseite zur Galerie oder zu einer Demo im Tab zwischengespeichert und bei der Rückkehr innerhalb von 30 Minuten wiederhergestellt.

Die Angaben in `src/lib/designs.json` liefern die Zuordnung zu Branchen und Stilvorlagen. Die Onepager bestehen aus der gemeinsamen Hülle `src/pages/designs/[slug].astro` und je einem eigenen Entwurf in `src/components/demos/`. Die Website liefert Schrift und Bilder lokal aus. Die [Bildnotizen](DESIGN-BILDER.md) dokumentieren die ergänzten Motive.

Die Galeriekarten verwenden lokale WebP-Aufnahmen der fertigen Onepager. Nach gestalterischen Änderungen lassen sie sich mit Playwright und einem lokalen Chromium-Browser aktualisieren. Unter Windows erkennt das Skript die Standardinstallation von Edge. Für eine andere Installation kann `PLAYWRIGHT_EXECUTABLE_PATH` gesetzt werden.

```sh
npm run build
node scripts/render-designs.mjs
npm run build
node scripts/verify-designs.mjs
```

Der zweite Build übernimmt die neuen Kartenbilder in `dist`. Für den Test einer statischen Veröffentlichung mit Projektpfad die Umgebungsvariable `DESIGN_BASE` auf denselben Pfad wie das Build-Argument `--base` setzen, beispielsweise `/Tech-Studio`. Die Prüfung verwendet nur den statischen Ausgabeordner. Die vollständigen Tests laufen über `npm test`.

## Lokal starten

Node.js 24 LTS und npm verwenden.

```sh
npm ci
npm run dev
```

## Veröffentlichung auf Hetzner Webhosting

Die Website besteht aus statischen Dateien. Nur `api/kontakt.php` läuft auf dem Server und übergibt Anfragen an [Resend](https://resend.com).

1. In konsoleH PHP 8.1 oder neuer wählen und ein SSL-Zertifikat für die Domain mit `www` installieren. `public/.htaccess` leitet auf HTTPS und die Adresse ohne `www` um.
2. Bei Resend einen API-Schlüssel mit der Berechtigung „Sending access“ anlegen.
3. `hetzner-config.example.php` ausfüllen und auf dem Webhosting als `public_html/api/config.php` speichern. Die Datei nie in `public/` ablegen oder committen.
4. Mit der tatsächlichen Domain bauen und den Inhalt von `dist/` per SFTP nach `public_html/` laden, einschließlich `.htaccess` und `api/.htaccess`:

```sh
npm run build -- --site https://aminstudio.de
```

`config.php` liegt nur auf dem Server. Beim Hochladen keine Option verwenden, die dort zusätzliche Dateien löscht. `https://<domain>/api/config.php` muss mit 403 antworten.

Ohne bestätigte Domain stellt Resend nur an die Adresse des eigenen Resend-Kontos zu. Für einen eigenen Absender die Domain bei Resend anlegen, die angezeigten DNS-Einträge setzen und `contact_from` eintragen. Die Adresse des Besuchers steht als Antwortadresse in der E-Mail. Schlägt der Versand fehl, steht der Grund im PHP-Fehlerprotokoll.

## Abnahme

```sh
npm run check
npm test
```

Die Playwright-Tests nutzen unter Windows ein installiertes Edge, ansonsten Chromium (`npx playwright install chromium`). Sie starten die gebaute Website auf Port 4437. Paketdaten für Preisvergleich, mobile Karten und Formular stehen in `src/lib/packages.ts`. Die Paketnamen in `public/api/kontakt.php` müssen dazu passen, das prüft ein Test.

Die Tests für `kontakt.php` laufen nur, wenn `TEST_URL` auf einen Server mit PHP zeigt. Dafür `dist/` in einen temporären Ordner kopieren und dort `api/config.php` mit `resend_api_key` = `test-key`, `contact_to` = `anfragen@example.test`, `contact_from` = `studio@example.test` und `api_url` = `http://127.0.0.1:4547` anlegen. Der Test ersetzt Resend unter dieser Adresse, es wird keine E-Mail versendet.

```sh
php -S 127.0.0.1:4438 -t <Ordner>
TEST_URL=http://127.0.0.1:4438 npx playwright test
```
