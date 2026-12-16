export const features = [
  'Professionelle Website',
  'Hosting und Wartung',
  'Mobiloptimierung',
  'Erweiterte Funktionen',
  'Individuelles Backend',
  'Prozessautomatisierung',
  'KI-Integrationen'
] as const;

export const packages = [
  { id: 'basic', name: 'Basic', price: 50, startingAt: false, included: 3, description: 'Für deinen professionellen Start im Web.' },
  { id: 'business', name: 'Business', price: 80, startingAt: false, included: 4, description: 'Für Betriebe mit mehr Funktionen.' },
  { id: 'individuell', name: 'Individuell', price: 200, startingAt: true, included: 7, description: 'Für digitale Lösungen nach Maß.' }
] as const;

export function isPackage(value: string) {
  return packages.some((item) => item.id === value);
}
