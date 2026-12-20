import type { Branch } from './types';
import { packages } from '../packages';

export default {
  title: 'Webdesign für Maler und Lackierer im Abo',
  description: 'Eine Website für deinen Malerbetrieb mit Vorher-Nachher-Bildern und passenden Angebotsanfragen. Amin Studio übernimmt Design, Hosting und Wartung.',
  heading: ['Websites für', 'Maler und Lackierer'],
  lead: 'Auf dem letzten Foto sieht man eine weiße Tür. Auf deiner Website zeige ich, wie viel Arbeit zwischen dem ersten Schliff und dem letzten Anstrich steckt.',
  sections: [
    {
      style: 'example',
      heading: 'Drei Aufnahmen von derselben Altbautür',
      intro: 'Eine Wohnungseigentümerin überlegt, ihre alten Kassettentüren lackieren zu lassen. Beim Blick auf deine Arbeiten entdeckt sie genau die Macken, die sie von zu Hause kennt.',
      items: [
        ['Vorher', 'Ein Foto im Streiflicht zeigt Kerben rund um den Griff und mehrere alte Lackschichten an den Profilen.'],
        ['Vor dem Lackieren', 'Auf der Nahaufnahme sieht man, wo du die Schadstellen ausgebessert und die Kanten der Kassetten wieder herausgearbeitet hast.'],
        ['Nachher', 'Die Tür aus dem ersten Blickwinkel, jetzt mit gleichmäßigem Seidenglanz. Im Bildtext steht, dass du auch die Zarge lackiert hast.']
      ],
      outro: 'Genau hier platziere ich die Möglichkeit, ähnliche Arbeiten anzufragen. Die Kundin kann sich beim ersten Kontakt auf die Tür beziehen und direkt dazuschreiben, wie viele Türen es bei ihr sind.'
    },
    {
      style: 'split',
      heading: 'Welche Arbeiten sollen deine Kunden zuerst sehen?',
      intro: 'Wenn du vor allem Fassaden sanierst, verdient die Wetterseite eines Hauses den ersten Platz auf deiner Homepage. Ein frisch gestrichenes Wohnzimmer passt besser zu den Innenarbeiten. Gemeinsam sortieren wir deine Bilder so, wie sich Kunden in deinem Angebot orientieren.',
      outro: 'Auch der Ort kann wichtig sein. Wer nach einem Maler für die Altbausanierung in deiner Stadt sucht, erfährt an einem Projekt aus der Gegend, welche Schäden du am Putz behoben hast und in welchen Orten dein Team arbeitet.'
    },
    {
      style: 'list',
      heading: 'Was du für ein erstes Angebot wissen willst',
      intro: 'Welche Frage stellst du am Telefon, wenn jemand „einmal alles weiß“ möchte? Daraus lässt sich ein kurzes Anfrageformular entwickeln. Je nach Auftrag helfen dir andere Angaben.',
      items: [
        ['Wohnung streichen', 'Wie viele Zimmer sind es? Soll die Decke mitgestrichen werden und steht die Wohnung zum Termin leer?'],
        ['Fassade erneuern', 'Wie viele Geschosse hat das Haus? Gibt es Stellen, an denen der Putz abblättert?'],
        ['Holz lackieren', 'Geht es um Türen, Rahmen oder ein Treppengeländer? Sind die Flächen schon lackiert?']
      ],
      outro: 'Ich bespreche mit dir, welche Antworten für den Rückruf reichen. Die genaue Beurteilung des Untergrunds kann dann beim Ortstermin stattfinden.'
    }
  ],
  faq: [
    ['Reichen Handyfotos für meine Maler-Website?', 'Ja, wenn die Details gut erkennbar sind. Für Vorher-Nachher-Bilder hilft es, zweimal am selben Platz zu stehen und bei ähnlichem Licht zu fotografieren. Schick mir die Originaldateien, damit ich auch Ausschnitte ausprobieren kann.'],
    ['Wie wirken die Farben auf unterschiedlichen Bildschirmen?', 'Je nach Display und Raumlicht kann derselbe Ton anders aussehen. Falls du Farbtöne vor Ort bemusterst, erkläre ich diesen Schritt gleich beim Projektbild. So wissen Interessenten, wann sie die Farbe verbindlich auswählen.'],
    ['Kann ich mit wenigen Referenzen starten?', 'Ein gut dokumentierter Auftrag reicht für den Einstieg. Wir wählen eine Arbeit aus, die du öfter übernehmen möchtest. Für spätere Projekte vereinbaren wir, wie du neue Bilder lieferst und wie oft ich die Auswahl aktualisiere.'],
    ['Was kostet eine Website mit filterbarer Galerie?', `Das Business-Paket kostet ${packages[1].price} € im Monat. Ob deine gewünschte Galerie und das Anfrageformular in diesem Rahmen umsetzbar sind, klären wir vorab anhand deiner Bilder und der gewünschten Auswahlmöglichkeiten.`]
  ],
  closing: 'Welches Projekt gehört auf deine Startseite?'
} satisfies Branch;
