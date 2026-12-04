export const SITE = {
  name: 'deployable.sh',
  url: 'https://deployable.sh',
  tagline: 'Self-hostable stacks, deployed in one step.',
  description:
    'The open-source catalogue of production-shaped Docker Compose stacks behind Lyngbak templates: Kafka, n8n, Supabase, Keycloak, MongoDB and more. Run one locally with docker compose up, or deploy it on Lyngbak in one step.',
  repoUrl: 'https://github.com/deployable-sh/stacks',
  lyngbakUrl: 'https://lyngbak.com',
  templatesUrl: 'https://lyngbak.com/templates',
  appUrl: 'https://app.lyngbak.com',
  plansUrl: 'https://lyngbak.com/plans',
  docsUrl: 'https://docs.lyngbak.com',
};

export const templateUrl = (slug: string) => `${SITE.templatesUrl}/${slug}`;
