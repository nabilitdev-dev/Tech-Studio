import type { APIRoute } from 'astro';
import { processPages, services } from '../lib/topics';
import { industries } from '../lib/branchen';
import { branchesPath, branchPath, publicURL, siteBase, topicPath } from '../lib/site-paths';
import { designs, designPath, designsPath } from '../lib/designs';

export const GET: APIRoute = ({ site }) => {
  const paths = [siteBase + '/', siteBase + '/leistungen-und-preise/', branchesPath, designsPath, ...designs.map(({id}) => designPath(id)), ...[...services, ...processPages].map(topicPath), ...industries.map(({ slug }) => branchPath(slug))];
  const entries = paths.map(path => '<url><loc>' + publicURL(path, site) + '</loc></url>');
  return new Response('<?xml version="1.0" encoding="UTF-8"?>\n' +
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    entries.join('\n') + '\n</urlset>', { headers: { 'Content-Type': 'application/xml' } });
};
