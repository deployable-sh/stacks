# AudioBookshelf

[![Deploy to Lyngbak](https://lyngbak.com/deploy-to-lyngbak.svg)](https://lyngbak.com/deploy?repo=https://github.com/deployable-sh/stacks&path=audiobookshelf&type=stack)

[AudioBookshelf](https://www.audiobookshelf.org) - a self-hosted
audiobook and podcast server: a clean web player, native iOS and Android
apps with offline playback and progress sync, multi-user support,
bookmarks, sleep timers, and built-in podcast search and auto-download. A
single container with an embedded SQLite database.

## Local

```bash
docker compose up -d
open http://localhost:5000      # the first account created becomes admin
```

## On Lyngbak

Create a Compose Stack pointing at this repo, path `audiobookshelf` - no
variables. `PORT=5000` puts it on Lyngbak's public port. Open the app's
domain and create the admin account on first visit (claim it promptly).
Upload audiobooks and podcasts to their volumes; AudioBookshelf scans and
indexes them.

Audio files need a real filesystem (the server reads tags and streams
from disk), so the library lives on RWO volumes - resize them to your
collection. The SQLite database and cache ride the config and metadata
volumes. Keep `replicas` at 1.

Audible is a monthly subscription and you only rent listening rights;
podcast apps upsell subscriptions. AudioBookshelf is one small stack serving
a library you own, on every device. GPL-3.0.
