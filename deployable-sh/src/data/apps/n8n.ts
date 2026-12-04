import type { AppBase } from './index';

export const n8n: AppBase = {
  slug: 'n8n',
  name: 'n8n',
  upstream: 'n8n',
  upstreamUrl: 'https://n8n.io',
  license: 'Sustainable Use License',
  licenseTier: 'source-available',
  licenseNote: 'fair-code; restricts hosting-as-a-service',
  tagline:
    'n8n in queue mode - editor plus horizontally scalable workers, with managed Postgres and Valkey auto-wired.',
  category: 'Automation & Jobs',
  status: 'stable',
  seoTitle: 'Self-host n8n in queue mode: scalable workers with Docker Compose',
  seoDescription:
    'Deploy n8n workflow automation in production queue mode - editor, webhooks, and scalable BullMQ workers backed by managed Postgres and Valkey - in one step. Executions are not metered.',
  keywords: [
    'self-host n8n',
    'n8n queue mode setup',
    'n8n docker compose production',
    'n8n cloud alternative',
    'n8n workers scaling',
    'zapier alternative self-hosted',
  ],
  guideUrl: 'https://lyngbak.com/blog/how-to-self-host-n8n-on-miget',
  related: ['litellm', 'qdrant', 'ntfy'],
  intro: [
    'n8n is the workflow automation tool that took Zapier’s job for technical teams: 400+ integrations, a visual editor, and real code nodes when clicking runs out. Its production architecture is queue mode - the editor/webhook instance enqueues executions into Redis, and dedicated workers burn through them - and that is exactly what this template deploys.',
    'On Lyngbak, db and queue become managed Postgres and Valkey, with connection env auto-wired onto both the main instance and the workers. One required variable (N8N_ENCRYPTION_KEY) and you have the architecture n8n’s own docs recommend for production.',
    'Workers are stateless - binary data lives in the database - so this is the one template in the catalogue where scaling replicas is the right move: bump worker replicas as workflow volume grows. n8n Cloud meters by executions; here executions are not metered, and you pay for the compute the stack reserves.',
  ],
  features: [
    'Queue mode: the production architecture, not a single-container toy',
    'Horizontally scalable workers (stateless BullMQ consumers)',
    '400+ integrations plus JS/Python code nodes and AI agent nodes',
    'Managed Postgres + Valkey auto-provisioned and auto-wired',
    'Executions are not metered - no per-run pricing',
    'Webhooks served on the public editor instance',
  ],
  topology: [
    { service: 'n8n', role: 'editor + API + webhooks + scheduler (:5000)', isPublic: 'yes' },
    { service: 'n8n-worker', role: 'workflow execution (scale replicas)', isPublic: 'no' },
    { service: 'db / queue', role: 'Postgres / Valkey - managed services on Lyngbak', isPublic: 'no' },
  ],
  requiredVars: [
    { name: 'N8N_ENCRYPTION_KEY', what: 'encrypts stored credentials (openssl rand -hex 24); losing it orphans saved credentials' },
  ],
  ramMiB: 4352,
  diskGB: 6,
  services: 4,
  sizingNote:
    '1 GiB editor + 1 GiB per worker (two by default) + managed services. Workers are the scaling dial: add replicas as workflow volume grows. An 8 GiB resource holds the default stack with room for more workers.',
  faq: [
    {
      q: 'How much does self-hosted n8n cost vs n8n Cloud?',
      a: 'n8n Cloud prices its plans by executions: Starter covers 2,500 a month and Pro 10,000. Self-hosted, executions are not metered - you pay for the compute the stack reserves, on a flat resource or by the second on Usage Billing - and queue mode is part of the template.',
    },
    {
      q: 'What is queue mode and why does it matter?',
      a: 'In default mode one process does everything - a heavy workflow blocks the editor and webhooks. Queue mode separates concerns: the main instance enqueues executions into Valkey and stateless workers execute them. It is n8n’s recommended production setup and what this template ships.',
    },
    {
      q: 'How do I scale n8n workers?',
      a: 'Increase the n8n-worker replica count - workers are stateless (binary data lives in Postgres), so this is the one catalogue template where replicas-based scaling is correct. Each worker wants ~1 GiB.',
    },
    {
      q: 'Are community nodes and AI features available self-hosted?',
      a: 'Yes - community nodes install from the editor, and the AI/LangChain agent nodes work with your own API keys. Self-hosted n8n has no feature meter on executions or workflows.',
    },
    {
      q: 'What happens if I lose N8N_ENCRYPTION_KEY?',
      a: 'Stored credentials become undecryptable - workflows survive but every connection must be re-authenticated. Treat the key like a database backup: store it in a password manager the day you deploy.',
    },
  ],
};
