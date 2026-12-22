import designs from './designs.json';
import { siteBase } from './site-paths';

export { designs };
export type Design = typeof designs[number];
export const designsPath = siteBase + '/designs/';
export const designPath = (id: string) => designsPath + id + '/';
export const designPreview = (id: string) => siteBase + '/designs-media/' + id + '.webp';
export const designInquiry = (id: string, branch = '') =>
  siteBase + (id ? '/?design=' + encodeURIComponent(id) + (branch ? '&branche=' + encodeURIComponent(branch) : '') : '/') + '#kontakt';
export const featuredDesigns = ['voltwerk', 'pigment', 'firstwerk'].map(id => designs.find(d => d.id === id)!);
export const designForBranch = (branch: string) => designs.find(d => d.branch === branch);
