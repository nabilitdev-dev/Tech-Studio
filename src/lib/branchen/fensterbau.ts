import type { Branch } from './types';

export default {
  title: 'Website für Fensterbauer und Türenbauer',
  description: 'Eine Website für deinen Fensterbaubetrieb. Zeig deine Fenster und Haustüren und erleichtere Kunden die Entscheidung zwischen Beratung und Aufmaß.',
  heading: ['Webdesign für', 'Fenster- und Türenbauer'],
  lead: 'Manche Kunden möchten zuerst Holz und Kunststoff vergleichen. Andere haben schon alle Fenster gezählt. Deine Website bringt beide zum passenden Termin.',
  sections: [
    {
      style: 'compare',
      heading: 'Beratung in der Ausstellung oder Aufmaß vor Ort?',
      intro: 'Wer auf deiner Website einen Termin anfragt, soll wissen, was dabei passiert. Ich zeige schon bei der Produktauswahl, für wen sich welcher Schritt lohnt.',
      items: [
        ['Erst einmal ausprobieren', 'Wie schwer läuft die große Schiebetür? Welche Griffe liegen gut in der Hand? Fotos deiner Ausstellung und eine Auswahl der Modelle vor Ort helfen Kunden, ihren Besuch zu planen.'],
        ['Das Vorhaben steht fest', 'In einem Reihenhaus sollen acht Fenster getauscht werden. Hier können die Eigentümer direkt den Einbauort, die Zahl der Elemente und einen Terminwunsch für das Aufmaß angeben.']
      ],
      outro: 'Wenn dein Betrieb immer mit einem Beratungsgespräch beginnt, richte ich beide Wege darauf aus. Dein Team erfährt bei der Anfrage, wie weit die Entscheidung schon ist.'
    },
    {
      style: 'list',
      heading: 'So wird dein Sortiment verständlich',
      intro: 'Für eine Fensterbau-Website gehe ich mit dir die Fragen durch, die Kunden bei euch am Musterelement stellen. Daraus entwickeln wir die Texte und wählen passende Detailfotos aus.',
      items: [
        ['Rahmen und Oberflächen', 'Bei Holz, Kunststoff oder Aluminium zeigen Nahaufnahmen, wie die Profile innen und außen wirken. Du erklärst, welche Farbkombinationen du tatsächlich anbietest.'],
        ['Fenster im Bestand', 'Ein Foto vom eingebauten Fenster zeigt, wie die Teilung zur Fassade passt. Bei einem regionalen Altbauprojekt können wir auch beschreiben, wie dein Team den Austausch in bewohnten Räumen organisiert hat.'],
        ['Haustüren mit Glaseinsatz', 'Wie viel sieht man vom Gehweg aus in den Flur? Eine Aufnahme von jeder Seite hilft, die verschiedenen Glasvarianten zu vergleichen.']
      ]
    },
    {
      style: 'split',
      heading: 'Wer bestätigt den Termin fürs Aufmaß?',
      intro: 'Vielleicht plant dein Büro die Aufmaße nach Fahrstrecke. Dann ist es sinnvoll, erst den Ort und zwei mögliche Zeitfenster zu erfragen. Eine kurze Nachricht nach dem Absenden erklärt, wer sich zur Bestätigung meldet.',
      outro: 'Vergibst du in der Ausstellung dagegen feste Beratungszeiten, prüfe ich die Anbindung deines Buchungssystems. So können beide Abläufe auf derselben Website Platz finden. Welche Erweiterungen dafür nötig sind, klären wir vor der Paketwahl.'
    }
  ],
  faq: [
    ['Müssen Interessenten die Fenster selbst ausmessen?', 'Das bestimmst du. Wenn für den ersten Anruf die Anzahl der Elemente und die Gebäudeart genügen, lassen wir Maßfelder weg. Grobe Abmessungen können wir als freiwillige Angabe kennzeichnen.'],
    ['Lassen sich Produktunterlagen meiner Hersteller einbinden?', 'Schick mir die verfügbaren Links oder freigegebenen Unterlagen. Wir ordnen sie den passenden Baureihen zu und vereinbaren, wer die Informationen bei einem Modellwechsel aktualisiert.'],
    ['Kann meine Ausstellung bei der regionalen Suche eine eigene Rolle spielen?', 'Ja. Auf der Website können wir den Standort mit Anfahrt, Öffnungszeiten und ausgestellten Produkten vorstellen. Daneben zeigen wir, in welchen Orten dein Montageteam Fenster und Türen einbaut.'],
    ['Brauche ich für meine neue Homepage einen Fensterkonfigurator?', 'Wenn Kunden ihre Auswahl meist erst am Muster treffen, kannst du mit einer übersichtlichen Modellauswahl und einer Beratungsanfrage starten. Gibt es bereits einen Konfigurator, prüfe ich, wie sich die Auswahl an dein Team übergeben lässt.']
  ],
  closing: 'Wie beginnt bei dir der Weg zum Aufmaß?'
} satisfies Branch;
