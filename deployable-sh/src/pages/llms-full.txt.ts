import type { APIRoute } from 'astro';
import { APPS } from '../data/apps';
import { SITE, templateUrl } from '../config';
import { fmtRam } from '../lib/sizing';

export const GET: APIRoute = () => {
  const blocks = APPS.map((a) =>
    [
      `## ${a.name}`,
      '',
      `URL: ${templateUrl(a.slug)}`,
      `Category: ${a.category}${a.status === 'experimental' ? ' (experimental)' : ''}`,
      `Upstream: ${a.upstream}, ${a.upstreamUrl}`,
      `Template source: ${SITE.repoUrl}/tree/main/${a.slug}`,
      '',
      ...a.intro,
      '',
      `Footprint: ${fmtRam(a.ramMiB)} RAM, ${a.diskGB} GB disk, ${a.services} service(s).`,
      '',
      'FAQ:',
      ...a.faq.map((f) => `Q: ${f.q}\nA: ${f.a}`),
    ].join('\n'),
  );

  const doc = [
    `# ${SITE.name}, full catalogue facts`,
    '',
    SITE.description,
    `Sizing, billing and managed-service comparisons live on each template page at ${SITE.templatesUrl}.`,
    '',
    ...blocks,
    '',
  ].join('\n\n');

  return new Response(doc, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
