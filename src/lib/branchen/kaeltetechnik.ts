import type { Branch } from './types';

export default {
  title: 'Webdesign für Kälte- und Klimatechnik',
  description: 'Eine Website für deinen Klima- und Kältefachbetrieb. Zeig Privatkunden und Gewerbekunden, welche Anlagen du planst, installierst und betreust.',
  heading: ['Webdesign für', 'Kälte- und Klimatechnik'],
  lead: 'Ein Schlafzimmer unterm Dach und die Kühltheke einer Bäckerei stellen ganz unterschiedliche Anforderungen. Auf deiner Website finden beide Kunden ihr Projekt wieder.',
  sections: [
    {
      style: 'compare',
      heading: 'Raumklima für zu Hause oder Kühlung für den Betrieb?',
      intro: 'Wenn dein Betrieb Klimaanlagen für Wohnräume installiert und Gewerbekälte betreut, entwerfe ich zwei Einstiege. Schon auf der Startseite erkennen Besucher an Bild und Wortwahl, wo es für sie weitergeht.',
      items: [
        ['Privatkunden', 'Eine Eigentümerin möchte im Dachgeschoss auch im Sommer gut schlafen. Sie fragt sich, wie das Innengerät im Zimmer aussieht, wo das Außengerät Platz findet und wie die Montage abläuft. Ein Foto aus einem vergleichbaren Raum hilft ihr beim Einstieg.'],
        ['Gewerbekunden', 'Ein Bäcker plant eine zweite Filiale. Ihn interessiert, ob du Kühltheke und Kühlraum aus einer Hand betreust, die Montage mit dem Ladenbauer abstimmst und nach der Eröffnung für den Service erreichbar bist.']
      ]
    },
    {
      style: 'split',
      heading: 'Wie lange musste der Laden schließen?',
      intro: 'Ein Foto der neuen Auslage lässt für andere Ladeninhaber eine entscheidende Frage offen. Konnte das Team die Kühlung zwischen Ladenschluss am Samstag und Öffnung am Montag erneuern oder musste die Filiale mehrere Tage schließen?',
      outro: 'Wenn du solche Umbauten übernimmst, frage ich nach dem Zeitfenster, den beteiligten Gewerken und deiner konkreten Aufgabe. Daraus entsteht eine Referenz für deine Kältetechnik-Website, an der ein Ladeninhaber einschätzen kann, ob du zu seinem Vorhaben passt.'
    },
    {
      style: 'list',
      heading: 'Welcher Kontakt passt zur Anlage?',
      intro: 'Der erste Besuch deiner Website kann Jahre vor dem ersten Wartungstermin liegen. Deshalb plane ich auch für Kunden, die später mit einem ganz anderen Anliegen wiederkommen.',
      items: [
        ['Installation', 'Wer eine Klimaanlage plant, kann die Anzahl und Nutzung der Räume nennen. Für ein Ladenlokal ist oft der geplante Eröffnungstermin wichtig.'],
        ['Wartung', 'Bestandskunden finden den Wartungskontakt direkt bei der jeweiligen Anlagenart. Betreust du auch Fremdanlagen, erklären wir, welche Herstellerangaben dir vorab helfen.'],
        ['Störung', 'Am Smartphone steht die Servicenummer mit den tatsächlichen Erreichbarkeitszeiten und dem betreuten Gebiet im Vordergrund. Einen Bereitschaftsdienst führen wir nur auf, wenn du ihn anbietest.']
      ]
    },
    {
      style: 'example',
      heading: 'Wenn ein Betrieb mehrere Filialen hat',
      intro: 'Ein Anruf aus der Zentrale lässt oft offen, an welchem Standort der Techniker gebraucht wird. Eine Wartungsanfrage über die Website könnte den Einsatzort schon vor dem Rückruf klären.',
      items: [
        ['Standort', 'Filiale am Markt'],
        ['Anlage', 'Kühltheke im Verkaufsraum'],
        ['Zugang', 'Über den Lieferhof vor Ladenöffnung']
      ],
      outro: 'Bei vielen Standorten können wir zusätzlich prüfen, ob sich die Filialdaten aus deinem bestehenden System übernehmen lassen.'
    }
  ],
  faq: [
    ['Ich arbeite ausschließlich für Gewerbekunden. Wie bauen wir die Website auf?', 'Wir ordnen die Projekte nach deinen wichtigsten Kundengruppen, etwa Gastronomie, Lebensmittelhandel oder Produktion. Jede Gruppe sieht eine für sie typische Anwendung und die Leistungen, die dein Team dafür anbietet.'],
    ['Wie finden mich Kunden für Klimaanlagen in meiner Region?', 'Für die lokale Suche verbinde ich konkrete Leistungen mit deinem Einzugsgebiet. Ein freigegebenes Montagebeispiel aus dem Ort zeigt, wo du bereits gearbeitet hast und welche Räume du klimatisierst.'],
    ['Kann ich Kundenprojekte ohne Firmennamen zeigen?', 'Ja. Wenn dein Auftraggeber der Veröffentlichung zustimmt, können wir uns auf Anlagenart, Aufgabenstellung und Ablauf beschränken. Wir wählen gemeinsam aus, welche Bilder und Details dafür geeignet sind.']
  ],
  closing: 'Welche Anlagen soll deine Website zuerst zeigen?'
} satisfies Branch;
