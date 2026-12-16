# Amin Studio

Deutschsprachige Webdesign-Landingpage mit Astro, TypeScript und nativem CSS.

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

