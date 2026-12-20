import type { Branch } from './types';
import { packages } from '../packages';

export default {
  title: 'Webdesign für Elektriker und Elektrobetriebe',
  description: 'Lass deine Elektriker-Website erstellen. Zeig, welche Sanierungen, PV-Projekte und Wallboxen du übernimmst und wie Kunden sie bei dir anfragen können.',
  heading: ['Webdesign für', 'Elektriker'],
  lead: 'Du willst mehr Altbauten sanieren oder Ladepunkte für Firmen einrichten? Ich richte die Website deines Elektrobetriebs auf die Aufträge aus, die du suchst.',
  sections: [
    {
      style: 'split',
      heading: 'Welchen Auftrag würdest du morgen wieder annehmen?',
      intro: 'Erzähl mir von einer Baustelle, auf der für dich alles gepasst hat. Vielleicht war es ein Zweifamilienhaus aus den Sechzigern. Die Eigentümer wollten beide Wohnungen modernisieren und hatten dich schon vor dem ersten Wanddurchbruch zur Planung geholt.',
      outro: 'Genau an diesem Punkt setzt deine Homepage an. Wer ein ähnliches Haus gekauft hat, erfährt gleich, wann sich der erste Anruf bei dir lohnt. Ein Foto vom fertigen Zählerschrank allein würde diese Frage offenlassen.'
    },
    {
      style: 'compare',
      heading: 'Welche Elektroarbeiten bietest du an?',
      intro: 'Unter „Elektroinstallation“ kann sich jeder etwas anderes vorstellen. Für deine wichtigsten Leistungen arbeite ich heraus, welche Entscheidung deine Kunden gerade treffen.',
      items: [
        ['Elektrosanierung', 'Kann die Familie während der Arbeiten im Haus bleiben? An einem abgeschlossenen Projekt zeigst du, wie ihr die Bauabschnitte mit den Bewohnern abgestimmt habt.'],
        ['Photovoltaik', 'Wer schon ein Angebot für die Module hat, sucht vielleicht noch jemanden für den elektrischen Anschluss. Auf deiner PV-Seite steht, ob du diesen Teil separat übernimmst.'],
        ['Wallboxen', 'Vom einzelnen Stellplatz bis zum Firmenparkplatz reicht die Spanne. Zeig die Größenordnung, für die dein Team ausgerüstet ist, direkt beim passenden Projekt.']
      ]
    },
    {
      style: 'example',
      heading: 'Worum geht es bei der Wallbox-Anfrage?',
      intro: '„Was kostet eine Wallbox?“ Für deinen Rückruf macht es einen Unterschied, ob es um eine private Garage oder einen Fuhrpark geht. Ein kurzes Formular könnte dir diese Angaben liefern.',
      items: [
        ['Standort', 'Firmenparkplatz in Augsburg'],
        ['Bedarf', 'Vier Ladepunkte, später acht'],
        ['Zeitplan', 'Erste Fahrzeuge ab Oktober']
      ],
      outro: 'Jetzt kannst du beim Rückruf gleich klären, wer den Parkplatz verwaltet und wann eine Besichtigung möglich ist.'
    },
    {
      style: 'list',
      heading: 'Vom Suchbegriff zur Baustelle vor Ort',
      intro: 'Wer „Elektriker für Altbau“ zusammen mit einem Ortsnamen sucht, möchte oft wissen, ob du schon einmal ein ähnliches Haus modernisiert hast. Dafür plane ich drei Dinge auf deiner Website ein.',
      items: [
        ['Seitentitel', 'Bereits im Titel deiner Leistungsseite greifen wir die Elektrosanierung und dein Einsatzgebiet auf.'],
        ['Projektbericht', 'An einer freigegebenen Arbeit beschreiben wir Gebäudetyp, Aufgabe und Lösung. Der Ort genügt, die genaue Adresse bleibt privat.'],
        ['Kontakt', 'Direkt beim Projekt können Eigentümer ihre eigene Sanierung anfragen. Wenn du gern erste Pläne mit ihnen durchsprichst, nennen wir die besten Zeiten für einen Anruf.']
      ]
    }
  ],
  faq: [
    ['Was kostet eine Website für meinen Elektrobetrieb?', `Das Abo bei Amin Studio startet mit Basic für ${packages[0].price} € im Monat inklusive Hosting, Wartung und Mobiloptimierung. Für ein Formular mit unterschiedlichen Fragen je Projektart besprechen wir vorab den Umfang und das passende Paket.`],
    ['Brauche ich für PV und Wallboxen eigene Unterseiten?', 'Wenn du beide Leistungen einzeln anbietest und jeweils eigene Projekte zeigen kannst, lohnt sich die Trennung. Montierst du Wallboxen ausschließlich im Rahmen einer neuen PV-Anlage, passt beides gut auf eine gemeinsame Seite.'],
    ['Wie bleiben wir für Bestandskunden erreichbar?', 'Für laufende Aufträge kann ich einen deutlich beschrifteten Servicekontakt vorsehen. So finden Bestandskunden die richtige Nummer auch dann, wenn du gerade keine neuen Reparaturaufträge annimmst.']
  ],
  closing: 'Zeig mir eine Baustelle, die für deinen Betrieb steht.'
} satisfies Branch;
