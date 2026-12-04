# deployable.sh

The front door of this templates repository: a searchable catalogue, the
Deploy to Lyngbak button generator, `llms.txt`, and the Portainer template
feed. Each stack's own page lives at `https://lyngbak.com/templates/<slug>`,
generated from the same data files; the old `/apps/*` and `/categories/*`
paths 301 there (see `nginx.conf`).

Built with Astro 5, fully static.

## Develop

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # static site in dist/
```

## Deploy

It is itself a catalogue-convention template: `compose.yaml` +
`compose.miget.yaml` (nginx serving the static build on :5000, 128 MiB).
Point a Lyngbak Compose Stack at this repo with path `deployable-sh`, then add
the `deployable.sh` domain to the app.

## Editing content

- Per-app copy: `src/data/apps/<slug>.ts`
- SaaS price points (single source of truth): `src/data/saas-pricing.ts`
- Site links: `src/config.ts`

When a template's RAM/disk changes in its `compose.miget.yaml`, update
`ramMiB` / `diskGB` in that app's data file. The lyngbak.com template pages
read these files, so they pick the change up on their next data sync.
