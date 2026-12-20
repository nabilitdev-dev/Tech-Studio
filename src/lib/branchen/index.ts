import elektriker from './elektriker';
import shk from './shk';
import dachdecker from './dachdecker';
import maler from './maler';
import fensterbau from './fensterbau';
import galabau from './galabau';
import kaeltetechnik from './kaeltetechnik';
import type { Branch } from './types';
export const industries = [
  { slug: 'elektriker', label: 'Elektriker', subject: 'meinen Elektrobetrieb', copy: elektriker,
    focus: 'Sanierung, Photovoltaik und Wallboxen', related: ['webdesign', 'kundenanfragen'] },
  { slug: 'shk', label: 'Heizung & Sanitär', subject: 'meinen SHK-Betrieb', copy: shk,
    focus: 'Heizungstausch, Wartung und Badplanung', related: ['erweiterte-funktionen', 'angebotserstellung'] },
  { slug: 'dachdecker', label: 'Dachdecker', subject: 'meine Dachdeckerei', copy: dachdecker,
    focus: 'Reparatur und komplette Dachsanierung', related: ['mobiloptimierung', 'bewertungsanfragen'] },
  { slug: 'maler', label: 'Maler & Lackierer', subject: 'meinen Malerbetrieb', copy: maler,
    focus: 'Vorher-Nachher-Bilder für Angebotsanfragen', related: ['webdesign', 'erweiterte-funktionen'] },
  { slug: 'fensterbau', label: 'Fenster- & Türenbau', subject: 'meinen Betrieb im Fenster- und Türenbau', copy: fensterbau,
    focus: 'Von der Auswahl bis zum Aufmaß', related: ['terminverwaltung', 'follow-ups'] },
  { slug: 'galabau', label: 'Garten- & Landschaftsbau', subject: 'meinen GaLaBau-Betrieb', copy: galabau,
    focus: 'Gartenprojekte mit Fotos anfragen', related: ['erweiterte-funktionen', 'mobiloptimierung'] },
  { slug: 'kaeltetechnik', label: 'Klima- & Kältetechnik', subject: 'meinen Klima- und Kältefachbetrieb', copy: kaeltetechnik,
    focus: 'Anlagen für Wohnräume und Gewerbe', related: ['kundenanfragen', 'terminverwaltung'] }
] as const satisfies readonly {
  slug: string; label: string; subject: string; copy: Branch; focus: string; related: [string, string]
}[];

export type Industry = typeof industries[number];
export type IndustrySlug = Industry['slug'];
