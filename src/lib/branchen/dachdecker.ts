import type { Branch } from './types';
import { packages } from '../packages';

export default {
  title: 'Website für Dachdecker erstellen lassen',
  description: 'Eine Dachdecker-Website für Reparaturen, Dämmung und Dachsanierung. Zeig deine Referenzdächer und gib Kunden den passenden Kontakt für ihr Vorhaben.',
  heading: ['Eine Website für', 'deine Dachdeckerei'],
  lead: 'Ein Wasserfleck an der Decke. Oder ein Dach, das vor dem Ausbau gedämmt werden soll. Ich gebe beiden Anliegen auf deiner Website einen eigenen Weg zu dir.',
  sections: [
    {
      style: 'compare',
      heading: 'Wie viel Zeit hat dein Kunde?',
      intro: 'Beim Webdesign für Dachdecker plane ich zwei Einstiege direkt nebeneinander. Der eine führt zur Schadensmeldung, der andere zu abgeschlossenen Sanierungen.',
      items: [
        ['„Ich brauche eine Reparatur.“', 'Wer gerade einen Schaden entdeckt hat, sucht auf dem Handy deine Nummer. Direkt daneben steht, wann dein Büro erreichbar ist und welche Orte du für Reparaturen anfährst. Wenn du keinen Notdienst anbietest, wissen deine Kunden das vor dem Anruf.'],
        ['„Ich plane eine Sanierung.“', 'Ein Hausbesitzer mit einem älteren Satteldach möchte erst sehen, wie du vergleichbare Häuser modernisiert hast. Er findet ein Referenzdach aus der Region, liest nach, wie lange die Arbeiten gedauert haben, und fragt eine Besichtigung an.']
      ]
    },
    {
      style: 'steps',
      heading: 'Was unter den neuen Ziegeln steckt',
      intro: 'Ein fertiges Dach ist ein gutes Titelbild. Wie du arbeitest, lässt sich an den Aufnahmen zeigen, die während der Sanierung entstehen. Für deinen Projektbericht suche ich mit dir drei aussagekräftige Momente aus.',
      items: [
        ['Das Haus vor dem Umbau', 'Ein Foto vom Bestand und zwei Sätze zum Vorhaben reichen oft. Soll der bisher ungenutzte Dachboden zum Kinderzimmer werden? Damit können sich andere Eigentümer identifizieren.'],
        ['Ein Detail der Dämmung', 'Auf einer Aufnahme vom geöffneten Dach markiere ich die Stelle, die du im Kundengespräch erklären würdest. Du beschreibst, warum du dich bei diesem Haus für genau diesen Aufbau entschieden hast.'],
        ['Der neue Raum', 'Die Außenansicht zeigt die Eindeckung. Ein Blick aus dem ausgebauten Dachgeschoss macht deutlich, was das neue Dachfenster für die Familie verändert hat.']
      ],
      outro: 'Wenn ein Interessent über dieses Projekt Kontakt aufnimmt, kann die Anfrage gleich den Namen des Referenzdachs enthalten. Beim Rückruf weißt du, was ihm gefallen hat.'
    },
    {
      style: 'split',
      heading: 'Welche Dächer möchtest du in deiner Region öfter sehen?',
      intro: 'Deine Kolonne ist auf Steildächer spezialisiert, während du am Flachdach nur einzelne Reparaturen übernimmst? Dann braucht die Dachsanierung auf deiner Homepage mehr Platz. Für die lokale Suche benenne ich Dachform, ausgeführte Arbeiten und Ort dort, wo sie zum Projekt gehören.',
      outro: 'Gemeinsam legen wir fest, welche Projekte du auch außerhalb deines üblichen Radius annimmst. Das hilft etwa einer Hausverwaltung einzuschätzen, ob sich die Anfrage für eine ganze Wohnanlage lohnt.'
    }
  ],
  faq: [
    ['Kann ich ohne Drohnenaufnahmen starten?', 'Ja. Eine Gesamtansicht vom Boden und vorhandene Detailbilder aus dem Bauablauf erzählen oft mehr über deine Arbeit. Du entscheidest, welche zur Veröffentlichung freigegebenen Aufnahmen ich nutzen darf.'],
    ['Wie funktioniert die Schadensmeldung außerhalb der Bürozeiten?', 'Als Ergänzung kann ein Formular Dachart, Ort und eine kurze Beschreibung aufnehmen. Darin steht, wann dein Team Meldungen liest. Falls du einen Notdienst betreibst, platzieren wir seine Rufnummer direkt über dem Formular.'],
    ['Was kostet die Website für meine Dachdeckerei?', `Basic kostet bei Amin Studio ${packages[0].price} € im Monat inklusive Hosting, Wartung und Mobiloptimierung. Wenn du eine eigene Schadensmeldung mit Bildanhang brauchst, klären wir den zusätzlichen Umfang vor der Beauftragung.`],
    ['Was passiert mit den Links zu meinen bisherigen Projekten?', 'Bei einem Relaunch prüfe ich die bisherigen Projektadressen mit dir. Bleibt ein Referenzdach Teil der neuen Website, können wir seine Adresse übernehmen oder eine Weiterleitung einplanen.']
  ],
  closing: 'Welches Dach zeigst du beim ersten Kundengespräch?'
} satisfies Branch;
