import type { Branch } from './types';

export default {
  title: 'Webdesign für SHK-Betriebe | Heizung & Sanitär',
  description: 'Eine Website für deinen SHK-Betrieb, die bei Heizungswechsel, Wartung und Badsanierung die richtigen Fragen stellt. Persönlich betreut von Amin Studio.',
  heading: ['Websites für', 'SHK-Betriebe'],
  lead: 'Was muss dein Büro wissen, bevor es einen Termin vergibt? Daraus entwickle ich die Website für deinen Heizungs- und Sanitärbetrieb.',
  sections: [
    {
      style: 'example',
      heading: 'Montagmorgen liegt eine Heizungsanfrage im Postfach',
      intro: '„Wir brauchen eine neue Heizung. Können Sie uns zurückrufen?“ Bevor dein Team die erste Frage zur Anlage stellen kann, ist der Hausbesitzer schon auf dem Weg zur Arbeit. So könnte seine Nachricht aussehen, wenn die Website beim Anfragen hilft.',
      items: [
        ['Vorhaben', 'Heizungstausch im Einfamilienhaus'],
        ['Bisherige Anlage', 'Ölheizung von 1998'],
        ['Zeitraum', 'Vor dem nächsten Winter'],
        ['Rückruf', 'Werktags ab 16 Uhr']
      ],
      outro: 'Dein Büro kann den Rückruf für den Nachmittag einplanen und die Anfrage gleich an die Person weitergeben, die bei euch Heizungsmodernisierungen betreut.'
    },
    {
      style: 'list',
      heading: 'Was dein Team für die erste Einschätzung braucht',
      intro: 'Beim Webdesign für Heizungsbauer und Sanitärbetriebe gehe ich die häufigsten Anrufe mit dir durch. Für jedes Anliegen halten wir fest, welche Angaben ihr vorab braucht und was ihr besser vor Ort klärt.',
      items: [
        ['Heizungswechsel', 'Gebäudetyp und bisherige Heizungsart geben dem Beratungsgespräch eine Richtung. Wer das Baujahr der Anlage nicht kennt, kann die Anfrage trotzdem abschicken.'],
        ['Wartung', 'Habt ihr die Anlage schon einmal gewartet? Mit der Kundennummer oder dem Standort des Geräts kann dein Büro im eigenen System nach dem letzten Einsatz suchen.'],
        ['Badrenovierung', 'Eine bodengleiche Dusche und ein komplett neues Familienbad erfordern unterschiedlich viel Planung. Eine Auswahl zum Umfang und ein optionaler Grundriss helfen, den ersten Termin vorzubereiten.']
      ]
    },
    {
      style: 'steps',
      heading: 'So entsteht ein Formular, das Kunden auch ausfüllen',
      intro: 'Ein Interessent steht mit dem Handy im Heizungskeller. Wie weit kommt er, wenn er gerade keine Unterlagen zur Hand hat? Das probieren wir am Entwurf aus.',
      items: [
        ['Anliegen wählen', 'Die erste Auswahl bestimmt, welche Fragen folgen. Wer einen Wartungstermin sucht, überspringt alle Fragen zur Modernisierung.'],
        ['Pflichtfelder kürzen', 'Für jedes Feld prüfen wir, ob dein Team ohne die Antwort weiterarbeiten kann. Technische Details, die ohnehin ein Monteur prüfen muss, lassen wir weg.'],
        ['Rückmeldung erklären', 'Vor dem Absenden steht, wie es weitergeht. Wenn dein Büro Termine telefonisch bestätigt, erkennen Kunden, dass sie zunächst einen Terminwunsch übermitteln.']
      ]
    },
    {
      style: 'split',
      heading: 'Was heißt bei dir „Bad aus einer Hand“?',
      intro: 'Wer diesen Begriff zusammen mit dem eigenen Wohnort sucht, möchte wissen, wer sich um Fliesen, Elektrik und Sanitärarbeiten kümmert. Das ist eine weitere Frage, die deine SHK-Website schon vor dem ersten Anruf beantworten kann.',
      outro: 'Dafür gehen wir eine Badsanierung aus deiner Region durch. Welche Arbeiten hat dein Team ausgeführt, welche der Partnerbetrieb? Wer hat die Termine koordiniert? Die Antworten gehören direkt zu den Bildern des fertigen Bads.'
    }
  ],
  faq: [
    ['Können wir mit einer einfachen SHK-Homepage starten?', 'Ja. Wir können zuerst die Leistungen, das Einsatzgebiet und die Kontaktwege abbilden. Wenn du später eine Wartungsanfrage mit eigenen Feldern ergänzen möchtest, klären wir, welche Erweiterung zum Business-Paket passt.'],
    ['Was machen wir mit Störungen außerhalb der Bürozeiten?', 'Wenn du einen Bereitschaftsdienst anbietest, platziere ich Nummer, Zeiten und Zuständigkeit direkt beim Kundendienst. Für gewöhnliche Wartungswünsche bleibt das Formular erreichbar.'],
    ['Können Anfragen direkt in unsere Handwerkersoftware gelangen?', 'Für das Paket Individuell prüfe ich mit dir, welche Schnittstelle deine Software bietet und wie sich neue Anfragen bestehenden Kunden zuordnen lassen. Dafür brauche ich zunächst den Programmnamen und die eingesetzte Version.']
  ],
  closing: 'Welche Rückfrage stellt dein Büro jeden Tag?'
} satisfies Branch;
