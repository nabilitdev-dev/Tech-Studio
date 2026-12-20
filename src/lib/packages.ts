export const packages = [
  {
    id: 'basic', name: 'Basic', price: 50, goal: 'Website betreiben',
    description: 'Für eine zuverlässige Website mit kleinen SEO-Maßnahmen.',
    action: 'Basic wählen', summary: ['Hosting & Wartung', 'SEO-Optimierung · Basis', 'Kein Ranking-Tracking', 'Keine Automatisierungen']
  },
  {
    id: 'business', name: 'Business', price: 120, goal: 'Online wachsen',
    description: 'Für mehr Sichtbarkeit und weniger Aufwand im Alltag.',
    action: 'Business wählen', summary: ['Hosting & Wartung', 'SEO-Optimierung · Erweitert', 'Ranking-Tracking', '1–2 einfache Automatisierungen']
  },
  {
    id: 'enterprise', name: 'Enterprise', price: null, goal: 'Prozesse automatisieren',
    description: 'Für individuelle KI-Lösungen und automatisierte Geschäftsprozesse.',
    action: 'Beratung anfragen', summary: ['Hosting & Wartung', 'SEO-Optimierung · Individuell', 'Ranking-Tracking', 'Individuelle Automatisierungen']
  }
] as const;

export const comparison = [
  ['Hosting & Backups', '✓', '✓', '✓'],
  ['Wartung', '✓', '✓', '✓'],
  ['Sicherheitsüberwachung', 'Basis', 'Erweitert', 'Individuell'],
  ['Ladezeit-Optimierung', 'Basis', 'Erweitert', 'Individuell'],
  ['SEO-Optimierung', 'Basis', 'Erweitert', 'Individuell'],
  ['Ranking-Tracking', '–', '✓', '✓'],
  ['Monatsreport', '–', '✓', 'Individuell'],
  ['Einfache Automatisierungen', '–', '1–2', 'Individuell'],
  ['KI-Chatbot', '–', 'Optional', 'Individuell'],
  ['CRM-Anbindung', '–', '–', 'Individuell'],
  ['Individuelle KI-Workflows', '–', '–', '✓']
] as const;

export function isPackage(value: string) {
  return packages.some(item => item.id === value);
}
