import { hub, servicePages } from './topics';

export const siteBase = import.meta.env.BASE_URL.replace(/\/$/, '');
export const automationPath = siteBase + '/Automatisierung';
export const imprintPath = siteBase + '/impressum/';
export const privacyPath = siteBase + '/datenschutz/';
export const branchesPath = siteBase + '/branchen/';
export const branchPath = (slug: string) => branchesPath + slug + '/';

// The Pages workflow passes --site and --base. Standalone previews use the
// project's public URLs as canonical targets instead of localhost.
export function publicURL(path: string, site?: URL) {
  const normalized = path.replace(/\/?$/, '/');
  if (site) return new URL(normalized, site).href;
  const projectPath = normalized.slice(siteBase.length).replace(/^\//, '');
  return new URL(projectPath, 'https://nabilitdev-dev.github.io/Tech-Studio/').href;
}

export function topicPath(id: string) {
  if (id === hub) return automationPath + '/';
  const section = servicePages.some(slug => slug === id) ? siteBase + '/leistungen' : automationPath;
  return section + '/' + id + '/';
}
