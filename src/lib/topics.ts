import { packages } from './packages';
import { workflows } from './workflows';

// Match the feature order used in the existing package comparison.
export const services = [
  'webdesign', 'hosting-und-wartung', 'mobiloptimierung', 'erweiterte-funktionen',
  'individuelles-backend', 'prozessautomatisierung', 'ki-integrationen'
] as const;
export const extras = ['crm', 'rechnungen', 'dashboards', 'chatbots', 'software-integrationen', 'interne-freigaben'] as const;
export const hub = 'prozessautomatisierung';
export const servicePages = services.filter(id => id !== hub);
export const processPages = [...workflows.map(w => w.id), ...extras];

export function planFor(id: string) {
  if (['webdesign', 'hosting-und-wartung', 'mobiloptimierung'].includes(id)) return packages[0];
  if (['erweiterte-funktionen', 'prozessautomatisierung'].includes(id)) return packages[1];
  return packages[2];
}

type Pair = [string, string];
export type Topic = {
  label: string;
  title: string;
  headline: Pair;
  closing: Pair;
  lead: string;
  demo: {
    kind: 'website' | 'mobile' | 'calendar' | 'document' | 'inbox' | 'chart' | 'chat' | 'table' | 'system';
    name: string;
    rows: Pair[];
    result: Pair;
  };
  example: [string, string, string];
  points: [Pair, Pair, Pair];
  faq: [Pair, Pair];
  related: Pair;
};

export const topics: Record<string, Topic> = {
  webdesign: {
    label: 'Webdesign',
    title: 'Webdesign in München für lokale Betriebe',
    headline: ['Webdesign, das', 'zu dir passt.'],
    closing: ['Zeig mir,', 'was du machst.'],
    lead: 'Wer dich in München sucht, will wissen, was du anbietest, wie deine Arbeit aussieht und wie man dich erreicht. Genau darum bauen wir deine Website auf.',
    demo: { kind: 'website', name: 'Nordgrat', rows: [], result: ['Startseite', 'Entwurf zur Ansicht'] },
    example: ['Zwei Anliegen, eine Schreinerei.', 'Eine Schreinerei in Sendling baut Küchen und repariert Möbel. Auf der alten Startseite sieht man vor allem schöne Küchen. Wer ein Scharnier austauschen lassen will, klickt weiter.', 'Im Entwurf trennen wir die beiden Anliegen schon im ersten Bildschirm. Für den Küchenbau zeigen wir Referenzen und Materialien. Für die Reparatur führt der kurze Weg zur Anfrage mit einer Beschreibung des Schadens.'],
    points: [
      ['Inhalt vor Layout', 'Was fragen Anrufer als Erstes? Aus diesen Fragen entstehen die Reihenfolge der Inhalte und die wichtigsten Links.'],
      ['Ein eigener Auftritt', 'Schrift, Farben und Bildauswahl greifen den Charakter deines Betriebs auf. Am Entwurf prüfen wir gemeinsam, ob du dich darin wiedererkennst.'],
      ['Der Weg zur Anfrage', 'Am Smartphone und am großen Bildschirm spielen wir einen typischen Besuch bis zur Kontaktaufnahme durch.']
    ],
    faq: [
      ['Kann ich meine bisherige Website ablösen?', 'Ja. Schick mir die Adresse deiner bisherigen Seite. Wir prüfen, welche Inhalte bleiben sollen und welche alten Links beim Wechsel eine Weiterleitung brauchen.'],
      ['Was brauche ich für den ersten Entwurf?', 'Eine kurze Beschreibung deiner wichtigsten Leistung, dein Einzugsgebiet und ein paar typische Kundenfragen reichen für das erste Gespräch. Wenn du bereits Fotos oder ein Logo hast, bring sie gern mit.']
    ],
    related: ['mobiloptimierung', 'hosting-und-wartung']
  },
  'hosting-und-wartung': {
    label: 'Hosting und Wartung',
    title: 'Website-Hosting und Wartung in München',
    headline: ['Deine Website.', 'Laufend betreut.'],
    closing: ['Wer betreut', 'deine Website?'],
    lead: 'Ob du die Domain umziehen oder die Öffnungszeiten ändern möchtest, bei Amin Studio hast du für deine Website im Raum München einen persönlichen Ansprechpartner.',
    demo: { kind: 'system', name: 'Website-Status', rows: [['Startseite', 'Erreichbar'], ['Zertifikat', 'Gültig'], ['Kontaktformular', 'Test erfolgt']], result: ['Prüfung beendet', '3 von 3 geprüft'] },
    example: ['Montag öffnet der zweite Standort.', 'Eine Bäckerei aus dem Münchner Norden hat den neuen Laden schon auf der Startseite angekündigt. Im Kontaktbereich stehen noch die alten Öffnungszeiten und die Wegbeschreibung führt zur ersten Filiale.', 'Für die Änderung gehen wir alle betroffenen Stellen durch. Nach dem Veröffentlichen prüfen wir beide Adressen am Handy und testen, ob die Telefonnummern zum richtigen Laden führen.'],
    points: [
      ['Hosting', 'Der Webserver liefert Texte, Bilder und Schriften aus. Vor einem Wechsel klären wir, wo Domain und bestehende Postfächer verwaltet werden.'],
      ['Technische Pflege', 'Bei Änderungen an der Website gehören die betroffenen Funktionen auf den Prüfstand. Bei einem Formular zählt auch, ob die Testnachricht tatsächlich ankommt.'],
      ['Inhalte ändern', 'Schick die betroffene Adresse zusammen mit dem neuen Text oder Bild. Größere Umbauten besprechen wir getrennt von laufender Pflege.']
    ],
    faq: [
      ['Kann meine Domain beim bisherigen Anbieter bleiben?', 'Oft genügt eine Änderung der Einträge, die auf die Website zeigen. Vorher prüfen wir, welche Einstellungen für deine E-Mails erhalten bleiben müssen.'],
      ['Wie viele Änderungen sind im Monat enthalten?', 'Das hängt von der vereinbarten Betreuung ab. Nenne mir zwei oder drei typische Änderungen und wie oft sie vorkommen. Dann können wir den Umfang vorab festhalten.']
    ],
    related: ['webdesign', 'erweiterte-funktionen']
  },
  mobiloptimierung: {
    label: 'Mobiloptimierung',
    title: 'Mobile Website optimieren lassen in München',
    headline: ['Deine Website.', 'Für unterwegs.'],
    closing: ['Wie fühlt sich deine', 'Seite mobil an?'],
    lead: 'Zwischen zwei U-Bahn-Stationen in München kurz die Adresse nachsehen oder einen Termin anfragen. Auf dem Handy müssen die wichtigsten Handgriffe auch mit einer Hand gelingen.',
    demo: { kind: 'mobile', name: 'Mobile Ansicht', rows: [], result: ['Mobilansicht', '390 × 844 px'] },
    example: ['Die Adresse steckt im Kleingedruckten.', 'Eine Kundin sucht auf dem Weg zum Laden den richtigen Eingang. Auf dem Desktop stehen Anfahrt und Öffnungszeiten nebeneinander. Auf ihrem Handy muss sie erst durch eine lange Bildergalerie scrollen.', 'Für den kleinen Bildschirm rückt die Anfahrt direkt unter den Standortnamen. Ein Antippen öffnet die Route. Die Galerie bleibt weiter unten für alle, die sich vorher umsehen wollen.'],
    points: [
      ['Lesen', 'Zeilenlänge und Schriftgröße passen zum Bildschirm. Auch lange Leistungsnamen dürfen weder abgeschnitten werden noch den Inhalt seitlich verschieben.'],
      ['Tippen', 'Das Menü und häufig genutzte Aktionen bekommen genügend Platz. Beim Ausfüllen eines Formulars soll die Tastatur zum jeweiligen Feld passen.'],
      ['Laden', 'Ein kleines Display braucht meist weniger Bilddaten. Bilder in passenden Größen halten die Seite auch unterwegs nutzbar.']
    ],
    faq: [
      ['Brauche ich eine zweite Adresse fürs Handy?', 'Nein. Die gleiche Adresse zeigt ein Layout, das sich an die verfügbare Breite anpasst. Du pflegst die Inhalte an einer Stelle.'],
      ['Was lässt sich an meiner aktuellen Seite prüfen?', 'Schick den Link und beschreibe den Schritt, an dem Kunden hängen bleiben. Besonders aufschlussreich sind Menü, Preisübersicht und der letzte Schritt vor dem Absenden.']
    ],
    related: ['webdesign', 'erweiterte-funktionen']
  },
  'erweiterte-funktionen': {
    label: 'Erweiterte Funktionen',
    title: 'Website erweitern in München – Funktionen nach Bedarf',
    headline: ['Was soll deine', 'Website können?'],
    closing: ['Was fehlt', 'deiner Website?'],
    lead: 'Vielleicht fehlen bei jeder Anfrage dieselben Angaben. Vielleicht wollen deine Kunden Arbeiten nach Material auswählen. Wir prüfen, welche Erweiterung deinem Münchner Betrieb konkret hilft.',
    demo: { kind: 'table', name: 'Projektanfrage', rows: [['Vorhaben', 'Boden verlegen'], ['Fläche', '48 m²'], ['Zeitraum', 'September']], result: ['Angaben vollständig', 'Bereit zur Anfrage'] },
    example: ['Ein Formular für Bodenarbeiten.', '„Was kostet ein neuer Boden?“ Darauf kann ein Betrieb in Moosach kaum antworten. Wie viele Quadratmeter sind es? Liegt noch ein alter Belag im Zimmer?', 'Eine mögliche Erweiterung fragt zuerst nach dem Vorhaben. Nur wer einen vorhandenen Boden ersetzen möchte, sieht die Frage zum Altbelag. Die Angaben gehen zusammen an den Betrieb.'],
    points: [
      ['Gezielte Fragen', 'Ein Formular kann unterschiedliche Felder einblenden. Welche Angaben wirklich nötig sind, ergibt sich aus der ersten Rückfrage deines Teams.'],
      ['Passende Arbeiten finden', 'Bei vielen Referenzen kann eine nach Material oder Einsatzbereich filterbare Galerie den Weg zum passenden Beispiel verkürzen.'],
      ['Bestehendes einbinden', 'Falls du schon ein Buchungssystem hast, prüfen wir, ob sich die Buchung verlinken oder direkt in die Seite einbetten lässt.']
    ],
    faq: [
      ['Sind alle Beispiele im Business-Paket enthalten?', 'Die Beispiele zeigen mögliche Erweiterungen. Vorab vereinbaren wir, welche Funktion zum Business-Paket passt und welche Kosten für externe Dienste anfallen können.'],
      ['Wann brauche ich eine individuelle Lösung?', 'Sobald Mitarbeitende eigene Zugänge brauchen, Vorgänge dauerhaft speichern oder Daten zwischen Systemen austauschen, prüfen wir gemeinsam den Tarif Individuell.']
    ],
    related: ['individuelles-backend', 'terminverwaltung']
  },
  'individuelles-backend': {
    label: 'Individuelles Backend',
    title: 'Individuelles Backend entwickeln lassen in München',
    headline: ['Ein Backend für', 'deinen Betrieb.'],
    closing: ['Zeig mir den Ablauf', 'in deinem Team.'],
    lead: 'Wer darf einen Auftrag anlegen, bearbeiten oder abschließen? Für Teams in München entwickle ich interne Oberflächen rund um die Entscheidungen, die täglich anstehen.',
    demo: { kind: 'table', name: 'Auftragsverwaltung', rows: [['A-108  ·  Aufmaß', 'Offen'], ['A-109  ·  Montage', 'In Arbeit'], ['A-110  ·  Abnahme', 'Geprüft']], result: ['Auftrag A-110', 'Änderung gespeichert'] },
    example: ['Schlüsselübergabe mit Protokoll.', 'Eine Hausverwaltung betreut mehrere Gebäude in Schwabing. Das Büro vergibt Termine, der Hausmeister erfasst den Zählerstand vor Ort und die Verwaltung schließt den Vorgang nach der Übergabe ab.', 'Im Backend erhält jede Wohnung einen eigenen Vorgang. Fehlt der Zählerstand, bleibt die Übergabe offen. Die Verwaltung sieht, was noch fehlt und wer zuletzt etwas geändert hat.'],
    points: [
      ['Datenmodell', 'Wir zeichnen auf, wie Kunden, Objekte und Aufträge zusammengehören. Eine Änderung an der Objektadresse soll nur an einer Stelle nötig sein.'],
      ['Zugriffsrechte', 'Die Aufgaben im Team bestimmen, wer welche Einträge lesen oder ändern darf. Der Server prüft diese Rechte bei jedem Zugriff.'],
      ['Ausnahmen', 'Ein Termin fällt aus oder ein Vorgang wurde doppelt angelegt. Auch solche Wege testen wir vor der Übergabe.']
    ],
    faq: [
      ['Kann ich vorhandene Tabellen weiterverwenden?', 'Eine anonymisierte Beispieltabelle zeigt, welche Spalten sich übernehmen lassen. Vor einem Import klären wir fehlende Werte und doppelte Einträge.'],
      ['Reicht dafür ein vorhandenes CRM?', 'Wenn es vor allem um Kontakte und Verkaufschancen geht, kann ein CRM genügen. Eigene Datenstrukturen und ungewöhnliche Freigabewege sprechen eher für ein individuelles Backend.']
    ],
    related: ['crm', 'interne-freigaben']
  },
  'ki-integrationen': {
    label: 'KI-Integrationen',
    title: 'KI-Integration für Unternehmen in München',
    headline: ['KI in den Tools,', 'die du nutzt.'],
    closing: ['Wobei könnte', 'KI dir helfen?'],
    lead: 'Ein Textentwurf im Postfach, eine sortierte Anfrage im CRM oder eine erkannte Belegnummer. Wir binden KI dort ein, wo dein Team in München das Ergebnis direkt prüfen kann.',
    demo: { kind: 'inbox', name: 'Texterkennung', rows: [['Betreff', 'Störung am Garagentor'], ['Kategorie', 'Reparatur'], ['Noch offen', 'Modellnummer']], result: ['Vorschlag erstellt', 'Zur Prüfung im Büro'] },
    example: ['Was meint der Kunde mit „klemmt“?', 'Ein Montageservice bekommt die Nachricht „Das Tor klemmt schon wieder“. Für die Einsatzplanung fehlen Adresse, Modell und eine Beschreibung der Störung.', 'Die KI kann die Nachricht der Kategorie Reparatur zuordnen und eine Rückfrage vorbereiten. Ob ein Einsatz dringend ist, entscheidet der Betrieb. Die Rückfrage bleibt bis zur Prüfung als Entwurf im Postfach.'],
    points: [
      ['Quellen auswählen', 'Wir legen fest, welche Postfächer, Dokumente oder Produktinformationen für die Aufgabe infrage kommen und welche Daten außen vor bleiben.'],
      ['Antworten vergleichen', 'An typischen und absichtlich schwierigen Beispielen vergleichen wir den Vorschlag mit der Entscheidung deines Teams.'],
      ['Grenzen festlegen', 'Wenn Angaben fehlen oder sich widersprechen, erhält eine zuständige Person den Fall mit dem ursprünglichen Text.']
    ],
    faq: [
      ['Ist für jede Automatisierung KI nötig?', 'Ein fester Termin oder eine klare Preisregel lässt sich direkt abbilden. KI kommt vor allem bei unstrukturierten Texten, unterschiedlichen Dokumenten oder freien Formulierungen infrage.'],
      ['Kann ich mit einem einzigen Postfach starten?', 'Ja, sofern der verwendete Dienst den nötigen Zugriff unterstützt. Wir können den ersten Test auf einen freigegebenen Ordner mit ausgewählten Nachrichten begrenzen.']
    ],
    related: ['e-mail-assistent', 'dokumentenverarbeitung']
  },
  kundenanfragen: {
    label: 'Kundenanfragen',
    title: 'Kundenanfragen automatisch zuordnen in München',
    headline: ['Jede Anfrage', 'am richtigen Ort.'],
    closing: ['Wo landen deine', 'Anfragen heute?'],
    lead: 'Ein Kontaktformular, drei Zuständigkeiten. Neue Anfragen aus München lassen sich beim Eingang erfassen, nach Thema ordnen und direkt an die passende Person übergeben.',
    demo: { kind: 'inbox', name: 'Neue Anfrage', rows: [['Anliegen', 'Terrassentür klemmt'], ['Einsatzort', 'München · Westend'], ['Zuständig', 'Reparaturteam']], result: ['Anfrage zugeordnet', 'Service · West'] },
    example: ['Reparatur oder neues Fenster?', 'Ein Fensterbauer erhält über dasselbe Formular Reklamationen, Reparaturwünsche und Anfragen für neue Fenster. Bislang liest morgens eine Person alles und verteilt die Nachrichten per E-Mail.', 'Mit einer Auswahl im Formular können Reparaturen direkt zum Service gehen. Eine Nachricht mit zwei Anliegen bleibt zur Klärung sichtbar. Das Team sieht die Originalanfrage und kann die Zuordnung korrigieren.'],
    points: [
      ['Eingang', 'Welche Angaben braucht ihr für den ersten Anruf? Wir legen Kontaktweg, Anliegen und die wenigen nötigen Pflichtfelder fest.'],
      ['Verteilung', 'Eine einfache Regel kann nach Postleitzahl oder Leistung entscheiden. Für Grenzfälle gibt es eine gemeinsame Liste.'],
      ['Übergabe', 'Die zuständige Person bekommt einen Hinweis mit Link zum Vorgang. So muss niemand Kopien derselben E-Mail abgleichen.']
    ],
    faq: [
      ['Lässt sich mein jetziges Formular anbinden?', 'Das hängt davon ab, wie es Eingaben weitergibt. Eine direkte Schnittstelle, ein Formularversand oder eine strukturierte Benachrichtigung kann als Ausgangspunkt dienen.'],
      ['Was passiert bei zwei Anfragen derselben Person?', 'Wir unterscheiden Kontakt und Anliegen. Eine bekannte E-Mail-Adresse kann zum gleichen Kontakt gehören, während ein zweiter Auftrag einen eigenen Vorgang braucht.']
    ],
    related: ['crm', 'automatische-antworten']
  },
  'automatische-antworten': {
    label: 'Automatische Antworten',
    title: 'Automatische Kundenantworten für Münchner Betriebe',
    headline: ['Kurze Frage.', 'Direkte Antwort.'],
    closing: ['Welche Frage hörst', 'du jeden Tag?'],
    lead: 'Wann ist Abholung möglich? Wo liegt der Eingang? Für wiederkehrende Fragen nutzt der Ablauf die Informationen, die dein Betrieb in München freigegeben hat.',
    demo: { kind: 'chat', name: 'Kundenservice', rows: [['Anfrage', 'Wo kann ich die Ware abholen?'], ['Antwort', 'Am Hoftor links. Bitte bring den Abholschein mit.']], result: ['Standardfrage', 'Abholung erkannt'] },
    example: ['Zwei Fragen in einer Nachricht.', 'Ein Kunde fragt eine Druckerei in Haidhausen, wo er sein Paket abholen kann und ob er einen Preisnachlass bekommt. Zur Abholung existiert ein geprüfter Text. Über Rabatte entscheidet das Team.', 'Für solche Mischfälle lässt sich die komplette Nachricht zur Prüfung vorlegen. So bekommt der Kunde eine zusammenhängende Antwort und muss seine zweite Frage nicht erneut stellen.'],
    points: [
      ['Antworten sammeln', 'Welche Auskünfte bleiben über Wochen gleich? Wir starten mit einer kleinen Auswahl geprüfter Antworten und halten fest, wer Änderungen einpflegt.'],
      ['Versandregeln', 'Du entscheidest pro Thema, ob die Antwort direkt rausgeht oder zunächst einem Mitarbeiter vorgelegt wird.'],
      ['Rückfragen erkennen', 'Eine Nachricht im laufenden Gespräch braucht Kontext. Sie kann direkt wieder bei der zuständigen Person landen.']
    ],
    faq: [
      ['Kann ich den automatischen Versand erst später aktivieren?', 'Ja. Eine Testphase mit Entwürfen zeigt, welche Kategorien zuverlässig passen und bei welchen Fragen die Regeln noch zu grob sind.'],
      ['Wie bleiben Öffnungszeiten an Feiertagen aktuell?', 'Wir bestimmen eine verbindliche Quelle. Fehlt für ein Datum eine verlässliche Angabe, kann der Ablauf die Frage an dein Team weiterreichen.']
    ],
    related: ['chatbots', 'e-mail-assistent']
  },
  angebotserstellung: {
    label: 'Angebotserstellung',
    title: 'Angebotserstellung automatisieren in München',
    headline: ['Vom Aufmaß', 'zum Angebot.'],
    closing: ['Wie kalkulierst', 'du heute?'],
    lead: 'Mengen, Preise und Positionen einmal erfassen. Daraus entsteht ein PDF-Entwurf nach deiner Vorlage. Ob das Angebot an deinen Kunden in München geht, entscheidest du.',
    demo: { kind: 'document', name: 'Angebot · A-204', rows: [['Parkett  ·  36 m²', '1.800,00 €'], ['Sockelleisten', '240,00 €'], ['Summe netto', '2.040,00 €']], result: ['PDF vorbereitet', 'Freigabe ausstehend'] },
    example: ['36 Quadratmeter Parkett.', 'Ein Bodenleger in Pasing hat die Räume vermessen. Für das Parkett steht der Quadratmeterpreis fest, für die Leisten gibt es einen eigenen Satz. Nur der Zustand des Untergrunds ist noch unklar.', 'Der Entwurf enthält die berechenbaren Positionen. Die Untergrundarbeiten bleiben zur Klärung markiert. Nach der Besichtigung ergänzt der Betrieb die fehlende Position und gibt genau diese Version frei.'],
    points: [
      ['Kalkulation', 'Die Preisliste gibt Einheiten, Staffelpreise und Zuschläge vor. An einem bekannten Angebot prüfen wir die Rechenregeln.'],
      ['Vorlage', 'Adressfeld, Leistungsbeschreibung und Positionsnummern landen an den vorgesehenen Stellen. Lange Texte prüfen wir auch über einen Seitenumbruch hinweg.'],
      ['Versand', 'Bei einer nachträglichen Änderung kann eine neue Freigabe nötig sein. Am Vorgang steht, welche Fassung der Kunde erhalten hat.']
    ],
    faq: [
      ['Kann ich einzelne Preise noch anpassen?', 'Ja. Wir legen fest, wer vor der Freigabe einen Betrag ändern darf und ob eine Abweichung vom Listenpreis eine Begründung braucht.'],
      ['Was ist ein guter Ausgangspunkt für die Umsetzung?', 'Ein anonymisiertes Angebot, die dazugehörigen Mengen und ein Auszug aus deiner Preisliste zeigen, wie sich das Dokument zusammensetzt.']
    ],
    related: ['follow-ups', 'interne-freigaben']
  },
  'follow-ups': {
    label: 'Follow-ups',
    title: 'Offene Angebote nachfassen in München',
    headline: ['Nachfassen,', 'wenn es passt.'],
    closing: ['Wann fragst', 'du wieder nach?'],
    lead: 'Bei zehn offenen Angeboten ist die wichtigste Frage oft, wer schon geantwortet hat. Der Ablauf prüft den aktuellen Stand, bevor er dein Team ans Nachfassen erinnert.',
    demo: { kind: 'table', name: 'Wiedervorlage', rows: [['A-201 · Küche', 'Zugesagt'], ['A-202 · Ausbau', 'Antwort da'], ['A-203 · Regale', 'Heute fällig']], result: ['Eine Rückfrage', 'Für heute vorgemerkt'] },
    example: ['Die Zusage kam am Telefon.', 'Am Montag verschickt ein Küchenstudio in Laim ein Angebot. Für die nächste Woche ist eine Nachfrage geplant. Am Freitag sagt die Kundin telefonisch zu.', 'Entscheidend ist jetzt, wo das Gespräch vermerkt wird. Ist der Auftrag im CRM bestätigt, entfällt die Erinnerung. Fehlt eine verlässliche Rückmeldung, kann zuerst eine interne Aufgabe entstehen.'],
    points: [
      ['Frist wählen', 'Für ein kleines Ersatzteil passt oft ein anderer Abstand als für einen Umbau. Die Wiedervorlage richtet sich nach dem Angebotstyp.'],
      ['Letzten Kontakt prüfen', 'Eine Antwort, Absage oder bereits bearbeitete Erinnerung kann den geplanten Kontakt stoppen.'],
      ['Nächste Aktion', 'Dein Team entscheidet, ob ein Anruf ansteht oder ein Entwurf zur Prüfung bereitliegen soll.']
    ],
    faq: [
      ['Kann ich einzelne Angebote ausnehmen?', 'Ein pausierter Vorgang bleibt bis zum gewählten Datum aus der Wiedervorlage. Das ist zum Beispiel sinnvoll, wenn der Kunde noch auf eine Genehmigung wartet.'],
      ['Wie vermeiden wir doppelte Erinnerungen?', 'Vor jedem Durchlauf werden Angebotsnummer, Status und letzter Kontakt abgeglichen. Die Erinnerung wird am Vorgang vermerkt.']
    ],
    related: ['angebotserstellung', 'crm']
  },
  terminverwaltung: {
    label: 'Terminverwaltung',
    title: 'Terminverwaltung automatisieren in München',
    headline: ['Ein Termin.', 'Ein Kalender.'],
    closing: ['Wie vergibst', 'du Termine?'],
    lead: 'Bei einer Terminänderung müssen Kalender, Bestätigung und Erinnerung zusammenpassen. Dafür verbinden wir die Onlinebuchung mit dem Kalender deines Teams.',
    demo: { kind: 'calendar', name: 'Terminplanung', rows: [['09:00', 'Beratung'], ['10:30', 'Aufmaß · Giesing'], ['13:00', 'Frei']], result: ['Termin bestätigt', 'Mittwoch · 10:30 Uhr'] },
    example: ['Ein Aufmaß zieht um.', 'Der Termin in Giesing verschiebt sich von Dienstag auf Mittwoch. Für Dienstag ist aber schon eine Erinnerung vorbereitet. Eine zweite Buchung allein würde das Problem verschärfen.', 'Über die Buchungsnummer lässt sich der ursprüngliche Termin finden. Der alte Kalendereintrag wird verschoben, die Erinnerung neu geplant und die neue Uhrzeit bestätigt.'],
    points: [
      ['Verfügbarkeit', 'Für einen Vor-Ort-Termin brauchen deine Mitarbeitenden auch Zeit für die Anfahrt. Pufferzeiten lassen sich je nach Terminart einplanen.'],
      ['Buchung', 'Unmittelbar vor dem Eintrag prüft der Ablauf den gewählten Zeitraum erneut. Ist er belegt, braucht der Kunde eine Alternative.'],
      ['Änderungen', 'Absage und Umbuchung müssen auch die geplanten Nachrichten erreichen. Dafür bleibt die Buchungsnummer über alle Schritte erhalten.']
    ],
    faq: [
      ['Kann ich weiterhin am Telefon Termine vergeben?', 'Ja, wenn die telefonisch vergebenen Termine im Kalender stehen, der für die Verfügbarkeit maßgeblich ist.'],
      ['Funktioniert das mit mehreren Mitarbeitenden?', 'Wir können Terminarten bestimmten Kalendern zuordnen. Muss zusätzlich ein Raum oder Fahrzeug frei sein, berücksichtigen wir das bei der Auswahl des Buchungssystems.']
    ],
    related: ['erweiterte-funktionen', 'software-integrationen']
  },
  'e-mail-assistent': {
    label: 'E-Mail-Assistent',
    title: 'KI-E-Mail-Assistent für Unternehmen in München',
    headline: ['Post sortiert.', 'Antwort entworfen.'],
    closing: ['Was kostet dich', 'im Postfach Zeit?'],
    lead: 'Der KI-Assistent ordnet Nachrichten in deinem Postfach und bereitet Antworten vor. Du liest den Entwurf, änderst ihn bei Bedarf und entscheidest, wann er rausgeht.',
    demo: { kind: 'inbox', name: 'Posteingang', rows: [['Liefertermin', 'Rückfrage zur Lieferung'], ['Angebot', 'Änderung der Stückzahl'], ['Service', 'Bitte um Rückruf']], result: ['Antwortentwurf', 'Im Postfach gespeichert'] },
    example: ['Die E-Mail mit dem fehlenden Datum.', '„Geht es auch eine Woche später?“ Im Postfach eines Möbelhauses in München landen Anfragen zu Lieferungen und Montageterminen. Ohne den bisherigen Verlauf lässt sich die Frage kaum beantworten.', 'Kann der Assistent die Nachricht keinem Vorgang sicher zuordnen, markiert er sie. Als Entwurf bietet sich eine Rückfrage zur Auftragsnummer an. Den neuen Liefertermin bestätigt das Team erst nach dem Abgleich.'],
    points: [
      ['Ordner auswählen', 'Der Assistent verarbeitet die freigegebenen Bereiche. Persönliche Nachrichten oder vertrauliche Ordner können außerhalb des Ablaufs bleiben.'],
      ['Post vorsortieren', 'Du bestimmst die Kategorien. Wir probieren sie an echten, zuvor anonymisierten Formulierungen aus dem Arbeitsalltag aus.'],
      ['Entwürfe prüfen', 'Eine Antwort erscheint dort, wo du ohnehin arbeitest. Vor dem Senden kannst du Angaben ergänzen und den Ton anpassen.']
    ],
    faq: [
      ['Verschickt der Assistent E-Mails in meinem Namen?', 'In diesem Ablauf endet die Arbeit beim Entwurf. Für den direkten Versand wiederkehrender Auskünfte gibt es einen eigenen Ablauf mit separaten Regeln.'],
      ['Was passiert mit schwer einzuordnenden Nachrichten?', 'Sie bleiben zur Sichtung markiert. Anhand der Korrekturen lässt sich später entscheiden, ob eine weitere Kategorie sinnvoll wäre.']
    ],
    related: ['automatische-antworten', 'ki-integrationen']
  },
  bewertungsanfragen: {
    label: 'Bewertungsanfragen',
    title: 'Bewertungsanfragen vorbereiten in München',
    headline: ['Auftrag erledigt.', 'Zeit für Feedback.'],
    closing: ['Wann ist der Auftrag', 'für dich erledigt?'],
    lead: 'Nach dem letzten Einsatz geht die Bitte um eine Bewertung leicht unter. Ein klarer Abschluss im Auftragssystem erinnert dein Münchner Team an den passenden Zeitpunkt.',
    demo: { kind: 'system', name: 'Auftragsabschluss', rows: [['Montage', 'Erledigt'], ['Übergabe', 'Bestätigt'], ['Bisherige Anfragen', 'Keine']], result: ['Feedback-Anfrage', 'Zur Freigabe bereit'] },
    example: ['Erst nach der letzten Montage.', 'Die Rechnung ist geschrieben, doch an der Küchentür fehlt noch ein Griff. Eine Bewertungsanfrage direkt nach der Rechnungsstellung käme zu früh.', 'Ein möglicher Auslöser ist deshalb die bestätigte Übergabe. Das Büro sieht, ob noch ein Termin aussteht und ob der Kontakt schon angesprochen wurde. Erst nach der Prüfung wird die Nachricht freigegeben.'],
    points: [
      ['Abschluss definieren', 'Gemeinsam wählen wir den Status, der einen tatsächlich abgeschlossenen Auftrag kennzeichnet.'],
      ['Kontakt prüfen', 'Versandvoraussetzungen, bevorzugter Kanal und frühere Anfragen gehen in die Entscheidung ein. Eine Sperre hat Vorrang.'],
      ['Um Feedback bitten', 'Eine kurze, offene Bitte und der richtige Profillink reichen aus. Zeitpunkt und Versand werden beim Auftrag vermerkt.']
    ],
    faq: [
      ['Was passiert bei mehreren Aufträgen für denselben Kunden?', 'Wir können die Versandhistorie auf Kontaktebene prüfen und eine Pause vereinbaren. So löst eine Serie kleiner Aufträge keine Serie von Nachrichten aus.'],
      ['Kann ich die Bitte persönlich verschicken?', 'Ja. Der Ablauf kann mit einer internen Wiedervorlage samt Textentwurf enden. Dein Team entscheidet, ob und wie es nachfragt.']
    ],
    related: ['follow-ups', 'interne-freigaben']
  },
  dokumentenverarbeitung: {
    label: 'Dokumentenverarbeitung',
    title: 'Dokumente automatisch auslesen in München',
    headline: ['Vom Scan', 'zum Vorgang.'],
    closing: ['Welchen Beleg', 'tippst du noch ab?'],
    lead: 'Ein Lieferschein kommt als Scan, der nächste als PDF. Für Betriebe im Raum München lesen wir gezielt Felder aus und ordnen die Unterlagen dem passenden Auftrag zu.',
    demo: { kind: 'document', name: 'Lieferschein · OCR', rows: [['Belegnummer', 'LS-4821'], ['Bestellung', 'M-217'], ['Liefermenge', 'Prüfen']], result: ['2 Felder erkannt', 'Menge abgleichen'] },
    example: ['Eine Ziffer unter dem Stempel.', 'Auf einem Lieferschein verdeckt der Eingangsstempel einen Teil der Stückzahl. Die Bestellnummer ist gut lesbar, doch die Texterkennung kann sechs und acht Stück kaum unterscheiden.', 'Die Bestellung lässt sich bereits zuordnen. Für die Menge sieht eine Person im Wareneingang das Original und trägt den geprüften Wert ein. Erst dann geht der Beleg in die Ablage.'],
    points: [
      ['Dokumenttyp', 'Wir starten mit einer Sorte Beleg und einigen unterschiedlichen Vorlagen. Das zeigt, wo die benötigten Informationen tatsächlich stehen.'],
      ['Felder auslesen', 'Bei Scans kommt Texterkennung zum Einsatz. Bei digitalen PDFs kann der Text oft direkt verarbeitet werden.'],
      ['Ablage', 'Belegnummer, Datum und Auftragsbezug bestimmen den Speicherort. Fehlt ein Pflichtfeld, bleibt der Vorgang zur Prüfung offen.']
    ],
    faq: [
      ['Können wir auch Fotos von Belegen nutzen?', 'Bei gutem Licht und vollständig sichtbaren Rändern kann das funktionieren. Wir testen typische Handyfotos, bevor wir den Ablauf dafür freigeben.'],
      ['Wie finden wir einen Beleg später wieder?', 'Wir legen einen eindeutigen Dateinamen und Suchfelder fest. Vom Auftrag aus kann ein Verweis direkt zum abgelegten Original führen.']
    ],
    related: ['rechnungen', 'ki-integrationen']
  },
  crm: {
    label: 'CRM-Automatisierung',
    title: 'CRM-Automatisierung für Unternehmen in München',
    headline: ['Ein Kontakt.', 'Alle Vorgänge.'],
    closing: ['Wo pflegst du', 'deine Kontakte?'],
    lead: 'Wenn ein Stammkunde erneut anfragt, soll die Vorgeschichte gleich zur Hand sein. Wir verbinden Formulare und Postfächer mit dem CRM deines Münchner Betriebs.',
    demo: { kind: 'table', name: 'Kontaktverlauf', rows: [['12. April', 'Erstgespräch'], ['18. April', 'Angebot versandt'], ['24. April', 'Neues Projekt']], result: ['Kontakt gefunden', '2 verknüpfte Vorgänge'] },
    example: ['Dieselbe Hausverwaltung, ein neues Objekt.', 'Eine Hausverwaltung fragt zum zweiten Mal an. Die E-Mail-Adresse ist bekannt, das Gebäude in der Maxvorstadt steht aber noch nicht im System. Ein neuer Kontakt wäre doppelt. Das vorige Angebot zu überschreiben wäre ebenso falsch.', 'Im CRM kann unter dem vorhandenen Kontakt eine neue Verkaufschance entstehen. Der zuständige Mitarbeiter sieht die bisherige Zusammenarbeit und hält die Unterlagen der beiden Häuser getrennt.'],
    points: [
      ['Felder abgleichen', 'Welche Angabe bezeichnet die Firma, welche den Ansprechpartner? Die Zuordnung entscheidet darüber, ob spätere Änderungen am richtigen Datensatz landen.'],
      ['Dubletten erkennen', 'Eine Kundennummer ist meist eindeutiger als ein Firmenname. Bei mehreren Treffern wird die Auswahl vorgelegt.'],
      ['Zuständigkeit klären', 'Ein neuer Vorgang kann zur bisherigen Ansprechperson zurückkehren oder je nach Leistung an ein anderes Team gehen.']
    ],
    faq: [
      ['Müssen wir unser CRM wechseln?', 'Zuerst prüfen wir die vorhandenen Schnittstellen und die Rechte eures Tarifs. Häufig reicht eine Anbindung an das bestehende System.'],
      ['Was passiert mit alten Kontakten in Tabellen?', 'Für die Übernahme vergleichen wir Pflichtfelder und vorhandene Kundennummern. Ein kleiner Testimport macht Konflikte sichtbar, bevor der übrige Bestand folgt.']
    ],
    related: ['kundenanfragen', 'software-integrationen']
  },
  rechnungen: {
    label: 'Rechnungsautomatisierung',
    title: 'Rechnungsabläufe automatisieren in München',
    headline: ['Vom Auftrag', 'zur Rechnung.'],
    closing: ['Wie entsteht', 'deine Rechnung?'],
    lead: 'Bestätigte Leistungen und Mengen liegen im Auftrag schon vor. Wir nutzen sie für einen Rechnungsentwurf in deiner Software und klären, wie dein Münchner Büro Zahlungen abgleicht.',
    demo: { kind: 'document', name: 'Rechnungsentwurf', rows: [['Anfahrt', '40,00 €'], ['Montage · 3 Std.', '210,00 €'], ['Summe netto', '250,00 €']], result: ['Entwurf angelegt', 'Auftrag M-128'] },
    example: ['Aus vier geplanten Stunden werden drei.', 'Für einen Einsatz in Trudering waren vier Stunden angesetzt. Auf dem bestätigten Arbeitszettel stehen drei. Wer einfach das Angebot kopiert, nimmt den falschen Wert mit.', 'In diesem Beispiel ist der bestätigte Arbeitszettel die Grundlage. Die Abweichung erscheint beim Entwurf, damit das Büro sie vor der Freigabe mit dem Auftrag abgleichen kann.'],
    points: [
      ['Datenquelle', 'Wir legen je Position fest, ob eine Pauschale, die tatsächliche Menge oder die erfasste Arbeitszeit herangezogen wird.'],
      ['Entwurf', 'Kundendaten und Positionen gehen an das Rechnungssystem. Dort kann dein Büro den Entwurf kontrollieren und abschließen.'],
      ['Zahlungsstatus', 'Wenn die Software den Status bereitstellt, lässt er sich zum Auftrag zurückgeben. Eine Teilzahlung braucht dabei einen eigenen Zustand.']
    ],
    faq: [
      ['Ersetzt der Ablauf mein Rechnungsprogramm?', 'Deine Rechnungssoftware bleibt für die fertige Rechnung zuständig. Wir prüfen, wie sich Entwürfe anlegen und Statusänderungen abrufen lassen.'],
      ['Was passiert mit nachträglichen Änderungen?', 'Ein offener Entwurf darf andere Änderungen zulassen als ein abgeschlossener Vorgang. Für Korrekturen orientieren wir uns am vorgesehenen Weg deiner Software.']
    ],
    related: ['angebotserstellung', 'dokumentenverarbeitung']
  },
  dashboards: {
    label: 'Dashboards',
    title: 'Individuelle Dashboards für Betriebe in München',
    headline: ['Was ist heute', 'noch offen?'],
    closing: ['Welche Zahl fehlt', 'dir morgens?'],
    lead: 'Für die Morgenrunde braucht dein Team in München wenige verlässliche Zahlen. Ein Dashboard bringt offene Aufträge, Rückfragen und Fälligkeiten aus den genutzten Tools zusammen.',
    demo: { kind: 'chart', name: 'Wochenübersicht', rows: [['Mo', '8'], ['Di', '12'], ['Mi', '9'], ['Do', '16'], ['Fr', '11']], result: ['11 offene Aufträge', 'Stand · Freitag 08:00'] },
    example: ['Zählen wir Aufträge oder Einsätze?', 'Ein Gebäudeservice sieht im Kalender 16 geplante Termine. Im Auftragssystem sind nur elf Vorgänge offen. Beides kann stimmen, weil ein Auftrag mehrere Einsätze umfasst.', 'Für die Einsatzplanung zählt das Team die Termine. Für die Abrechnung braucht das Büro die offenen Aufträge. Im Dashboard bekommt jede Zahl ihren eigenen Namen, eine Quelle und den Zeitpunkt der letzten Aktualisierung.'],
    points: [
      ['Frage auswählen', 'Welche Entscheidung fällt nach dem Blick auf die Zahl? Nur Kennzahlen mit einer konkreten Aufgabe kommen in die erste Ansicht.'],
      ['Quelle prüfen', 'Eine stornierte Buchung soll die Auslastung nicht erhöhen. Wir prüfen die Zählweise an einem Zeitraum, den dein Team kennt.'],
      ['Ins Detail gehen', 'Wer die Berechtigung hat, kann von der Summe zur Liste der betroffenen Aufträge wechseln und direkt nachsehen.']
    ],
    faq: [
      ['Müssen die Daten in Echtzeit vorliegen?', 'Für eine Morgenrunde reicht häufig ein täglicher Abgleich. Bei der Disposition kann ein kürzeres Intervall sinnvoll sein. Die Schnittstellen bestimmen mit, was möglich ist.'],
      ['Wie erkenne ich einen fehlgeschlagenen Abruf?', 'Die Anzeige kann den letzten erfolgreichen Datenstand nennen und eine veraltete Quelle kennzeichnen. Ein fehlender Wert bleibt so von einer echten Null unterscheidbar.']
    ],
    related: ['software-integrationen', 'individuelles-backend']
  },
  chatbots: {
    label: 'Chatbots',
    title: 'Website-Chatbot erstellen lassen in München',
    headline: ['Ein Chatbot,', 'der nachfragt.'],
    closing: ['Was fragen deine', 'Besucher zuerst?'],
    lead: 'Auf deiner Website kann ein Chatbot erste Fragen klären und fehlende Angaben einsammeln. Bei Sonderfällen bekommt dein Team in München den bisherigen Gesprächsverlauf.',
    demo: { kind: 'chat', name: 'Website-Chat', rows: [['Besucher', 'Kann ich mein Rad vorbeibringen?'], ['Assistent', 'Geht es um eine Inspektion oder eine Reparatur?']], result: ['Gespräch läuft', 'Rückfrage gestellt'] },
    example: ['„Repariert ihr auch E-Bikes?“', 'Eine Radwerkstatt in Neuhausen wartet bestimmte Antriebssysteme selbst. Andere muss sie an einen Partner verweisen. Ein pauschales Ja hilft hier wenig.', 'Der Chatbot fragt nach dem Antrieb und gleicht ihn mit der freigegebenen Liste ab. Kennt der Kunde das Modell nicht, bietet der Chat einen Kontakt zur Werkstatt an. Die erste Frage bleibt im Verlauf erhalten.'],
    points: [
      ['Wissensbasis', 'Öffnungszeiten, Leistungsgrenzen und häufige Fragen bilden den Ausgangspunkt. Eine verantwortliche Person hält die Angaben auf dem aktuellen Stand.'],
      ['Gesprächsführung', 'Der Chat fragt nur nach Informationen, die für den nächsten Schritt nötig sind. Besucher können direkt zum Kontakt wechseln.'],
      ['Übergabe', 'Eine kurze Zusammenfassung mit den offenen Punkten hilft am Telefon oder im Postfach, an der richtigen Stelle weiterzumachen.']
    ],
    faq: [
      ['Darf der Chatbot Preise nennen?', 'Wir können die Auskunft auf geprüfte Festpreise beschränken. Für ein individuelles Angebot fragt der Chat nach dem Anliegen und reicht es weiter.'],
      ['Was passiert außerhalb der Öffnungszeiten?', 'Der Chat kann auf verfügbare Informationen zugreifen und eine Rückmeldung vorbereiten. Eine persönliche Antwort setzt voraus, dass wieder jemand im Team erreichbar ist.']
    ],
    related: ['automatische-antworten', 'ki-integrationen']
  },
  'software-integrationen': {
    label: 'Software-Integrationen',
    title: 'Software und Schnittstellen verbinden in München',
    headline: ['Deine Systeme', 'im Austausch.'],
    closing: ['Welche Tools willst', 'du verbinden?'],
    lead: 'Das Büro ändert die Lieferadresse, aber das Montageteam fährt noch zur alten. Für Unternehmen in München verbinden wir Anwendungen und regeln, wo welche Daten gepflegt werden.',
    demo: { kind: 'system', name: 'Datenabgleich', rows: [['CRM', 'Adresse geändert'], ['Schnittstelle', 'Auftrag gefunden'], ['Einsatzplan', 'Aktualisiert']], result: ['Abgleich fertig', 'Vorgang M-248'] },
    example: ['Ein Umzug mit zwei Adressen.', 'Ein Kunde hat eine neue Firmenanschrift, die Warenannahme bleibt jedoch am bisherigen Standort. Ein ungeprüfter Abgleich würde beim nächsten Auftrag auch das Lieferziel ändern.', 'Vor der Anbindung trennen wir Rechnungs- und Lieferadresse. Das CRM liefert die Stammdaten, der einzelne Auftrag kann einen abweichenden Lieferort behalten. Ein Testfall mit beiden Adressen prüft die Richtung des Abgleichs.'],
    points: [
      ['Verbindung', 'Eine Schnittstelle kann Änderungen direkt melden. Bei älteren Anwendungen kommt unter Umständen ein regelmäßiger Dateiaustausch infrage.'],
      ['Zuordnung', 'Gemeinsame Kennungen, Feldnamen und Regeln für leere Werte verhindern, dass eine Änderung beim falschen Vorgang landet.'],
      ['Fehlerfall', 'Wenn ein Dienst ausfällt, braucht der Betrieb einen sichtbaren Hinweis. Ein erneuter Versuch soll den bestehenden Vorgang finden.']
    ],
    faq: [
      ['Was braucht ihr für eine erste Einschätzung?', 'Die Namen und Tarife beider Programme, ein Beispiel für die zu übertragenden Felder und die gewünschte Richtung genügen. Bitte schick keine Zugangsdaten über das Formular.'],
      ['Ist ein Abgleich in beide Richtungen sinnvoll?', 'Das hängt davon ab, wo Änderungen entstehen. Sind beide Systeme beschreibbar, klären wir vorab, welche Änderung bei einem Konflikt gelten soll.']
    ],
    related: ['crm', 'dashboards']
  },
  'interne-freigaben': {
    label: 'Interne Freigaben',
    title: 'Interne Freigaben digitalisieren in München',
    headline: ['Wer gibt was', 'als Nächstes frei?'],
    closing: ['Wo wartet dein', 'Team auf ein Ja?'],
    lead: 'Ein Entwurf wartet seit Tagen im falschen Postfach. Mit einem digitalen Freigabeweg sieht dein Münchner Team, bei wem der Vorgang liegt und welche Fassung geprüft wird.',
    demo: { kind: 'table', name: 'Freigabe · Version 3', rows: [['Einkauf', 'Geprüft'], ['Projektleitung', 'In Prüfung'], ['Bestellung', 'Wartet']], result: ['Nächster Schritt', 'Projektleitung'] },
    example: ['Das Angebot ändert sich nach der Freigabe.', 'Eine Projektleiterin hat eine Bestellung bestätigt. Kurz darauf erhöht sich die Menge und der Gesamtbetrag überschreitet die intern vereinbarte Grenze.', 'Die geänderte Fassung erhält eine neue Versionsnummer. Der Betrieb legt fest, wer den neuen Betrag prüfen muss. Bis dahin bleibt die Bestellung offen, die frühere Entscheidung bleibt bei der alten Fassung.'],
    points: [
      ['Regeln', 'Betrag, Abteilung oder Projekt bestimmen den Weg. Für Sonderfälle wird eine zuständige Person benannt.'],
      ['Entscheidung', 'Freigeben, ablehnen oder mit einer Rückfrage zurückgeben sind verschiedene Ergebnisse. Jede Entscheidung braucht einen klaren nächsten Schritt.'],
      ['Vertretung', 'Wenn jemand abwesend ist, kann eine hinterlegte Vertretung übernehmen. Datum und Entscheidung bleiben am Vorgang nachvollziehbar.']
    ],
    faq: [
      ['Lassen sich mehrere Freigaben kombinieren?', 'Ja. Wir unterscheiden unabhängige Prüfungen, die parallel laufen können, und Entscheidungen, die auf dem Ergebnis der vorherigen Prüfung aufbauen.'],
      ['Kann eine Freigabe direkt aus einer E-Mail erfolgen?', 'Die Nachricht kann zum passenden Vorgang führen. Dort lässt sich vor der Entscheidung prüfen, wer angemeldet ist und welche Fassung gerade vorliegt.']
    ],
    related: ['individuelles-backend', 'angebotserstellung']
  }
};
