import type { Branch } from './types';

export default {
  title: 'Webdesign für Garten- und Landschaftsbau',
  description: 'Zeig deine Gartenprojekte auf einer eigenen GaLaBau-Website. Amin Studio plant mit dir, wie Kunden ihr Grundstück und ihre Wünsche beschreiben können.',
  heading: ['Webdesign für', 'Garten- und Landschaftsbau'],
  lead: 'Deine Kunden zeigen dir ihren Garten schon vor dem ersten Ortstermin. Ich plane mit dir, wie aus einem Foto und einer Idee eine brauchbare Projektanfrage wird.',
  sections: [
    {
      style: 'split',
      heading: 'Der Apfelbaum soll bleiben.',
      intro: 'Sonst darf sich fast alles ändern. Die Kinder sind ausgezogen, der Sandkasten ist weg und am Abend sitzt die Familie am liebsten unter dem alten Baum. Wer so einen Garten neu gestalten lassen möchte, sucht vielleicht erst einmal nach „Sitzplatz unter Bäumen“.',
      outro: 'Für deine GaLaBau-Website wähle ich mit dir Projekte aus, die genau solche Wünsche aufgreifen. Neben dem fertigen Sitzplatz erzählen wir, was anfangs da war, welche Idee du eingebracht hast und wie deine Kunden den Platz heute nutzen.'
    },
    {
      style: 'steps',
      heading: 'Vom Lieblingsgarten zur eigenen Anfrage',
      intro: 'Ein Paar entdeckt auf dem Handy eine Terrasse mit breiten Natursteinstufen. Wie könnte ein ähnlicher Übergang in den eigenen, schmalen Garten aussehen? Dafür können wir direkt beim Projekt eine Fotoanfrage anbieten.',
      items: [
        ['Ein Projekt als Vorbild wählen', 'Die Anfrage übernimmt auf Wunsch den Namen der gezeigten Terrasse. Das Paar kann ergänzen, dass ihm besonders die Stufen gefallen und es beim Belag noch unschlüssig ist.'],
        ['Den eigenen Garten zeigen', 'Ein optionaler Upload bietet Platz für eine Gesamtansicht vom Haus aus und ein Bild vom Zugang zur Baustelle. Wer gerade kein Foto hat, kann den Höhenunterschied in eigenen Worten beschreiben.'],
        ['Den Rahmen abstecken', 'Mit Postleitzahl, geschätzter Fläche und Wunschzeitraum kannst du einschätzen, ob das Vorhaben in dein Einsatzgebiet und in die Saisonplanung passt.']
      ],
      outro: 'Beim Rückruf kannst du gleich auf die enge Zufahrt eingehen und mit dem Paar besprechen, was ihr beim Ortstermin gemeinsam klären wollt.'
    },
    {
      style: 'compare',
      heading: 'Wie weit fährst du für welchen Auftrag?',
      intro: 'Bei der lokalen Suche im Garten- und Landschaftsbau spielt der Weg zur Baustelle eine Rolle. Falls du für die Neuanlage eines Gartens weiter fährst als für die laufende Pflege, machen wir das schon bei der jeweiligen Leistung deutlich.',
      items: [
        ['Gartengestaltung und Terrassenbau', 'Ein Projekt aus der Nachbargemeinde zeigt, wo dein Team größere Arbeiten übernimmt. Dazu passen Angaben zu Grundstücksgröße, verwendeten Materialien und Baustellenzugang.'],
        ['Regelmäßige Gartenpflege', 'Für wiederkehrende Einsätze nennen wir die Orte entlang deiner Touren. Bei der Anfrage können Kunden die gewünschte Häufigkeit und den Umfang der Pflege angeben.']
      ]
    }
  ],
  faq: [
    ['Was brauche ich, um meine GaLaBau-Website erstellen zu lassen?', 'Schick mir zwei oder drei Projekte, die du gern wieder übernehmen würdest. Für jedes brauche ich den Auftrag, den Ort und ein paar freigegebene Fotos. Im Gespräch halten wir fest, worauf du bei einer neuen Anfrage zuerst achtest.'],
    ['Können Kunden direkt vom Smartphone ein Foto hochladen?', 'Ja. Wir können die Auswahl eines vorhandenen Fotos und die Aufnahme vor Ort vorsehen. Vor der Umsetzung besprechen wir die Dateigrößen, den Empfänger der Bilder und die Kosten für die Erweiterung.'],
    ['Wie zeige ich einen Garten, der erst noch einwächst?', 'Halte bei der Übergabe einen festen Blickwinkel fest. Wenn du im nächsten Frühjahr wieder dort bist, fotografierst du dieselbe Stelle erneut. Mit dem Aufnahmezeitpunkt unter jedem Bild lässt sich die Entwicklung der Pflanzung gut nachvollziehen.'],
    ['Kann ich saisonal andere Leistungen in den Vordergrund stellen?', 'Ja. Wenn im Herbst die Planung für das nächste Frühjahr beginnt, kann der erste Verweis auf der Startseite zur Gartenplanung führen. Wir stimmen ab, wann ich die Schwerpunkte ändern soll und welcher Aufwand dafür anfällt.']
  ],
  closing: 'Erzähl mir, welche Gartenprojekte du in der nächsten Saison annehmen möchtest.'
} satisfies Branch;
