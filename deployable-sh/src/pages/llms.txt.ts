import type { APIRoute } from 'astro';
import { APPS } from '../data/apps';
import { SITE, templateUrl } from '../config';
import { fmtRam } from '../lib/sizing';

export const GET: APIRoute = () => {
  const lines = [
    `# ${SITE.name}`,
    '',
    `> ${SITE.description}`,
    '',
    'Every stack is portable Docker Compose (runs locally with `docker compose up`) plus',
    'Lyngbak overrides for one-step deployment with managed Postgres and Valkey,',
    'persistent volumes and TLS. Templates source: ' + SITE.repoUrl,
    'Each template is documented on Lyngbak (formerly Miget): ' + SITE.templatesUrl,
    '',
    '## Stacks',
    '',
    ...APPS.map((a) => `- [${a.name}](${templateUrl(a.slug)}): ${a.tagline} (${fmtRam(a.ramMiB)} RAM, ${a.services} service${a.services === 1 ? '' : 's'})`),
    '',
    '## Details',
    '',
    `- [Full per-stack facts](${SITE.url}/llms-full.txt): topology, sizing, questions`,
    `- [Lyngbak plans](${SITE.plansUrl}): run a stack on a flat resource, on Usage Billing by the second, or both`,
    '',
  ];
  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
