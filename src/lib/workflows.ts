type WorkflowIcon = 'form' | 'database' | 'tag' | 'send' | 'message' | 'brain' | 'pen' | 'calculator'
  | 'file' | 'approval' | 'search' | 'bell' | 'calendar' | 'mail' | 'star';

export interface WorkflowStep {
  label: string;
  icon: WorkflowIcon;
  detail: string;
}

export interface Workflow {
  id: string;
  title: string;
  description: string;
  benefits: string[];
  steps: WorkflowStep[];
  integrations: string[];
  technical: string;
}

export const workflows: Workflow[] = [
  {
    id: 'kundenanfragen',
    title: 'Kundenanfragen',
    description: 'Neue Anfragen landen mit allen wichtigen Angaben direkt bei der richtigen Person.',
    benefits: ['Weniger manuelle Dateneingabe', 'Anfragen schneller zuordnen', 'Kontaktdaten zentral erfassen'],
    steps: [
      { label: 'Formular', icon: 'form', detail: 'Ein Interessent füllt dein Kontaktformular aus. Du legst fest, welche Angaben du für eine erste Einschätzung brauchst.' },
      { label: 'Datenerfassung', icon: 'database', detail: 'Der Ablauf prüft die Pflichtfelder und erfasst die Angaben als neuen Vorgang.' },
      { label: 'Kategorisierung', icon: 'tag', detail: 'Regeln ordnen die Anfrage einem Thema oder einer Leistung zu. Unklare Anfragen landen in einer Sammelliste zur Sichtung.' },
      { label: 'Weiterleitung', icon: 'send', detail: 'Die zuständige Person erhält eine Nachricht mit den Angaben und einem Verweis auf den Vorgang.' }
    ],
    integrations: ['Website-Formular', 'CRM oder Tabelle', 'E-Mail oder Team-Chat'],
    technical: 'Ein Formulareingang startet den Ablauf. Pflichtfelder und Zuordnungsregeln werden vor der Übergabe geprüft.'
  },
  {
    id: 'automatische-antworten',
    title: 'Automatische Antworten',
    description: 'Wiederkehrende Fragen lassen sich anhand deiner Vorlagen beantworten. Unklare Fälle landen bei deinem Team.',
    benefits: ['Kürzere Antwortzeiten', 'Einheitliche Informationen', 'Mehr Zeit für individuelle Anliegen'],
    steps: [
      { label: 'Anfrage', icon: 'message', detail: 'Eine Anfrage aus einem vorgesehenen Kanal startet den Ablauf.' },
      { label: 'KI-Auswertung', icon: 'brain', detail: 'Die KI ordnet das Anliegen ein. Bei unklaren oder sensiblen Anfragen bekommt dein Team den Vorgang zur Prüfung.' },
      { label: 'Antwort', icon: 'pen', detail: 'Aus freigegebenen Informationen und Textbausteinen entsteht eine passende Antwort.' },
      { label: 'Versand', icon: 'send', detail: 'Eindeutige Standardfälle werden nach deinen Versandregeln beantwortet. Für andere Fälle lässt sich eine Freigabe vorsehen.' }
    ],
    integrations: ['Formular oder Postfach', 'KI-Dienst', 'E-Mail-Dienst'],
    technical: 'Antwortkategorien, Wissensquellen und Freigaberegeln bestimmen, wann der Ablauf automatisch senden darf.'
  },
  {
    id: 'angebotserstellung',
    title: 'Angebotserstellung',
    description: 'Aus einer Anfrage entsteht ein PDF-Angebot, das du vor dem Versand prüfst und freigibst.',
    benefits: ['Angebote schneller vorbereiten', 'Einheitliche Preislogik', 'Versand erst nach Freigabe'],
    steps: [
      { label: 'Anfrage', icon: 'message', detail: 'Die benötigten Leistungen, Mengen und Kundendaten werden erfasst.' },
      { label: 'Kalkulation', icon: 'calculator', detail: 'Der Ablauf berechnet die Positionen nach deiner Preisliste und deinen Kalkulationsregeln.' },
      { label: 'PDF', icon: 'file', detail: 'Die berechneten Positionen und Kundendaten werden in deine Angebotsvorlage übernommen.' },
      { label: 'Freigabe', icon: 'approval', detail: 'Du prüfst Preise, Leistungsumfang und Sonderfälle und gibst die sendefertige Version frei.' },
      { label: 'Versand', icon: 'send', detail: 'Das freigegebene Angebot wird an die hinterlegte Adresse gesendet. Der Versandstatus wird am Vorgang erfasst.' }
    ],
    integrations: ['CRM oder Anfrageformular', 'Preisliste und PDF-Vorlage', 'E-Mail-Dienst'],
    technical: 'Eine Angebotsversion erhält ihren Versandstatus erst nach einer dokumentierten Freigabe.'
  },
  {
    id: 'follow-ups',
    title: 'Follow-ups',
    description: 'Offene Angebote werden nach deinen Fristen geprüft. So kannst du rechtzeitig nachfassen.',
    benefits: ['Offene Angebote im Blick', 'Gleichmäßige Nachfassintervalle', 'Weniger manuelle Wiedervorlagen'],
    steps: [
      { label: 'Offene Angebote', icon: 'file', detail: 'Der Ablauf ruft Angebote auf, die seit einer zuvor definierten Frist offen sind.' },
      { label: 'Statusprüfung', icon: 'search', detail: 'Bereits angenommene, abgelehnte oder inzwischen beantwortete Angebote werden aussortiert.' },
      { label: 'Erinnerung', icon: 'bell', detail: 'Je nach Regel entsteht eine interne Aufgabe oder eine Nachricht an den Kunden. Versandbedingungen werden dabei berücksichtigt.' }
    ],
    integrations: ['CRM oder Angebotsliste', 'Zeitplan', 'Aufgabenliste oder E-Mail'],
    technical: 'Bei jeder Ausführung werden Status und letztes Erinnerungsdatum geprüft, damit keine Wiedervorlage doppelt ausgelöst wird.'
  },
  {
    id: 'terminverwaltung',
    title: 'Terminverwaltung',
    description: 'Neue Buchungen werden im Kalender erfasst. Kundinnen und Kunden erhalten die passenden Termininformationen.',
    benefits: ['Weniger Terminabsprachen', 'Termine zentral im Kalender', 'Rechtzeitige Erinnerungen'],
    steps: [
      { label: 'Buchung', icon: 'form', detail: 'Eine Person wählt einen verfügbaren Termin und gibt ihre Kontaktdaten ein.' },
      { label: 'Kalender', icon: 'calendar', detail: 'Nach der Verfügbarkeitsprüfung wird der Termin im passenden Kalender eingetragen.' },
      { label: 'Bestätigung', icon: 'approval', detail: 'Die Bestätigung enthält Uhrzeit, Ort oder Zugangslink und auf Wunsch einen Link zum Umbuchen.' },
      { label: 'Erinnerung', icon: 'bell', detail: 'Vor dem Termin wird eine Erinnerung ausgelöst. Abgesagte und verschobene Termine werden berücksichtigt.' }
    ],
    integrations: ['Buchungstool', 'Kalender', 'E-Mail-Dienst'],
    technical: 'Termin-ID und Zeitzone werden beim Eintrag übernommen. Änderungen aktualisieren den Eintrag und geplante Erinnerungen.'
  },
  {
    id: 'e-mail-assistent',
    title: 'E-Mail-Assistent',
    description: 'Der Assistent ordnet ausgewählte E-Mails nach Thema und bereitet Antwortentwürfe zur Prüfung vor.',
    benefits: ['Ein übersichtlicheres Postfach', 'Dringende Anliegen leichter finden', 'Antworten schneller vorbereiten'],
    steps: [
      { label: 'E-Mail', icon: 'mail', detail: 'Der Ablauf sieht nur die Postfächer oder Ordner ein, die du dafür freigegeben hast.' },
      { label: 'KI-Analyse', icon: 'brain', detail: 'Die KI erkennt Thema und mögliche Dringlichkeit anhand des Nachrichtentextes. Unklare Zuordnungen bleiben zur Sichtung offen.' },
      { label: 'Sortierung', icon: 'tag', detail: 'Kategorien, Markierungen oder Ordner machen die Nachrichten leichter auffindbar.' },
      { label: 'Antwortentwurf', icon: 'pen', detail: 'Ein Vorschlag landet als Entwurf im Postfach. Du kannst ihn bearbeiten und selbst versenden.' }
    ],
    integrations: ['Freigegebenes Postfach', 'KI-Dienst', 'Kategorien und Entwürfe'],
    technical: 'Für die Verarbeitung werden ausgewählte Ordner und die nötigen Rechte für Markierungen und Entwürfe eingerichtet.'
  },
  {
    id: 'bewertungsanfragen',
    title: 'Bewertungsanfragen',
    description: 'Nach einem abgeschlossenen Auftrag kannst du gezielt und nach Freigabe um eine Bewertung bitten.',
    benefits: ['Passende Zeitpunkte nutzen', 'Weniger manuelle Nacharbeit', 'Kontrolle über den Versand'],
    steps: [
      { label: 'Auftragsabschluss', icon: 'file', detail: 'Der Abschluss eines Auftrags gibt den Anstoß zur Vorbereitung einer Bewertungsanfrage.' },
      { label: 'Versandfreigabe', icon: 'approval', detail: 'Dein Team prüft die Versandvoraussetzungen und gibt den Kontakt frei. Bereits angefragte Kontakte lassen sich ausschließen.' },
      { label: 'Bewertungsanfrage', icon: 'star', detail: 'Der freigegebene Kontakt erhält eine kurze Bitte um Feedback mit dem Link zu deinem Bewertungsprofil.' }
    ],
    integrations: ['Auftragsverwaltung oder CRM', 'Freigabeaufgabe', 'E-Mail und Bewertungsprofil'],
    technical: 'Abschlussstatus, Versandfreigabe und Zeitpunkt werden am Auftrag erfasst. Eine Versandhistorie hilft, Duplikate zu vermeiden.'
  },
  {
    id: 'dokumentenverarbeitung',
    title: 'Dokumentenverarbeitung',
    description: 'Wichtige Angaben aus eingehenden Dokumenten werden erfasst und dem passenden Vorgang zugeordnet.',
    benefits: ['Weniger Abtippen', 'Dokumente leichter finden', 'Unklare Fälle gezielt prüfen'],
    steps: [
      { label: 'Dokument', icon: 'file', detail: 'Ein PDF oder Scan kommt über eine vorgesehene Ablage oder einen freigegebenen Posteingang an.' },
      { label: 'Datenauswertung', icon: 'search', detail: 'Die Texterkennung liest festgelegte Felder aus, etwa Datum oder Belegnummer. Unsichere Werte werden zur Prüfung markiert.' },
      { label: 'Speicherung', icon: 'database', detail: 'Das Dokument und die geprüften Angaben werden nach der vereinbarten Ablagestruktur gespeichert.' },
      { label: 'Weiterleitung', icon: 'send', detail: 'Die zuständige Stelle erhält einen Hinweis mit dem Verweis auf das Dokument oder den Vorgang.' }
    ],
    integrations: ['Upload oder Dokumentenordner', 'Texterkennung (OCR)', 'Dateiablage oder Fachsystem'],
    technical: 'Dateitypen, Pflichtfelder und Ablageziele werden je Dokumentklasse definiert. Unlesbare Dateien gehen in eine Prüfliste.'
  }
];
