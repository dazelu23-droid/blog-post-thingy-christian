# Ember

A single-page, satirical social media platform — feed, posts with media, AI
friend chat, people search, profiles, and a "shop" for buying followers and
likes with an infinite fake currency called **Sparks**.

**Live:** https://blog-post-thingy-christian.dazelu.workers.dev/

## Features

- **Feed & compose** — write text posts, attach an image or video, and share
  them to your profile.
- **AI Friends** — chat with a handful of scripted AI personalities.
- **People** — browse other users, follow them, and message them.
- **Search** — search posts locally, or plug in a free Google Custom Search
  API key to pull in live web results (stored only in your browser).
- **Profiles** — see post count, followers, following, and likes for
  yourself or anyone else.
- **Shop** — spend unlimited "Sparks" on follower packs or like packs to
  inflate your stats. Purely for laughs — no real engagement is bought.

## Stack

Vanilla HTML/CSS/JS, no framework or build step. Deployed as static assets
on [Cloudflare Workers](https://workers.cloudflare.com/) via
[Wrangler](https://developers.cloudflare.com/workers/wrangler/).

## Running locally

```bash
# any static file server works, e.g.
npx serve .
# or
python -m http.server 8080
```

Then open the printed URL in your browser. Everything runs client-side —
there's no backend, and all state (login, posts, purchases) lives in memory
for the session.

## Deploying

```bash
npm install
npx wrangler deploy
```

See `SKILL.md` for the full Cloudflare Workers deployment walkthrough.
