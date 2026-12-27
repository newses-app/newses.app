# AGENTS.md

The Newses project site at `newses.app`: landing page, user guides, contributor pages, and download page, built with [Pressroom](https://github.com/newses-app/pressroom), the project's own site builder. The app lives in `newses-app/newses`; this repository never changes it, and it never builds this one.

## Commands

| Command | Does |
|---|---|
| `nvm use` | Switch to Node 24 (`.nvmrc`) |
| `pnpm install` | Install dependencies |
| `pnpm check` | Lint, typecheck, format check, tests (run before every commit) |
| `pnpm lint` / `pnpm typecheck` / `pnpm test` / `pnpm format` | Individual steps |
| `pnpm docs:pull` | Copies `docs/architecture.md`, `docs/adr/`, and `AGENTS.md` from the app repository into `app-docs/`: from the checkout at `NEWSES_APP_DIR` when set, otherwise a sparse clone of `NEWSES_APP_BRANCH` (default `dev`) with your git credentials |
| `NEWSES_APP_DIR=../newses pnpm dev` | Site with hot reload on `localhost:5173`, after `docs:pull`; the download page and the self-hosting guides read the dev stage's downloads (or `DOWNLOADS_URL`'s) through the dev server's proxy |
| `NEWSES_APP_DIR=../newses pnpm build` | Static site in `dist`, after `docs:pull`; fails on dead internal links. `SITE_URL` (default `https://newses.app`) sets the origin in the sitemap and link previews, `DOWNLOADS_URL` (default `https://reader.newses.app/downloads/`) the app stage the download page and the self-hosting guides read |
| `pnpm preview` | Serves the last build |
| `pnpm screenshots` | Captures the app's reader, an article, filters, and settings in light and dark, on desktop and phone, as WebP in `public/screenshots/` for the home page; signs in to `E2E_BASE_URL` as `E2E_LOGIN` with `E2E_PASSWORD` (from the environment or the gitignored `screenshots.env`) with an account subscribed only to public feeds. Needs `pnpm exec playwright install chromium` once; not part of `pnpm check` |
| `pnpm social-card` | Draws `public/social-card.png`, the link preview image every page names in its Open Graph tags, beside the light reader screenshot; rerun after `pnpm screenshots` |
| `pnpm a11y` | axe (WCAG 2.2 AA and best practices) on every page in the sitemap and the 404 page, light and dark, plus the home and download pages on a phone; reads `A11Y_URL` (default `pnpm preview`'s `http://localhost:4173`), exits non-zero on any violation. Not part of `pnpm check` |
| `pnpm cdk synth` | Synthesise the site's pipelines and stacks (build the site first: its inline scripts' hashes go in the CSP); deployments run through the pipelines |
| `aws ssm put-parameter --name /<prefix>/deploy-config --type String --overwrite --value file://infra/deploy.config.json` | Store the AWS deployment config (gitignored; copy `infra/deploy.config.example.json`) where the pipelines' synth reads it; needed by `cdk` locally too |
| `aws sns subscribe --topic-arn arn:aws:sns:<region>:<account>:<prefix>-prod-mail --protocol email --notification-endpoint ADDRESS` | Delivers mail received at the `inboundEmail` addresses to ADDRESS, once confirmed from the email AWS sends; each arrives as an SNS notification with the raw message under `content` |
| `pnpm cdk deploy <prefix>-dev-pipeline` (and `<prefix>-prod-pipeline`) | Create a stage's pipeline, once; it runs on creation, and later changes deploy through it |

## Code conventions

- Node runs `.ts` directly: erasable syntax only (no enums, namespaces, parameter properties); relative imports use the `.ts` extension.
- Tests live next to code as `*.test.ts` (Vitest).
- `app-docs/` is generated; never edit it. Pulled pages are served under `/contributing/` by `rewrite` in `vite.config.ts`, and the ADR sidebar is generated from their titles (`src/adr.ts`).
- `ServerInstall.vue` shows a step of installing the server with the latest release's commands and files, read in the browser like the download page's; without scripts it links the downloads page. It is registered globally, as the self-hosting guide's regions are included in other pages.
- Mermaid fences render as diagrams in the browser (`MermaidDiagram.vue`, mermaid loaded only on pages that have one); without scripts, their source shows.
- `vite.config.ts` has how the site is built; `src/index.ts` has its theme: Pressroom's docs theme, with the menus, the edit links, the 404 page's links, and the components pages use. `src/head.ts` has each page's title, description, and link preview. Pressroom's guides are in its repository's `docs/guide/`.
- The site publishes only the project, and self-hosters never reuse it, so it may hardcode the project's URLs (`newses.app`, the app stages, the GitHub repositories). The app repository's rule against hardcoded URLs doesn't apply here; account-specific values for the CDK app still come from `infra/deploy.config.json`.

## Hosting

- `infra/` is the CDK app, in the app's AWS account: per stage, a self-mutating pipeline (`<prefix>-<stage>-pipeline`) and the site stack (`<prefix>-<stage>-site`: private S3 bucket, CloudFront, Route 53 aliases). Physical names start with the config's `resourcePrefix`; everything is tagged `project=<budgetProject>`, so the app's project budget counts it.
- The pipeline runs on every push to the stage's branch, and on pushes to the app repository's matching branch that change `docs/architecture.md`, `docs/adr/`, or `AGENTS.md`. It runs `pnpm check`, builds with the app checkout as `NEWSES_APP_DIR`, deploys, and smoke-tests the headers, the 404 page, and the `www` redirect.
- GitHub Actions (`.github/workflows/ci.yml`) only checks: `pnpm check`, the production audit, and `pnpm build` (with a clone of the app repository's `dev`) on every pull request and push to `dev`, as the `check` the `dev` and `main` rulesets require. Dependabot (`.github/dependabot.yml`) opens weekly updates against `dev`.
- CloudFront redirects other hosts (`www`) to the stage's domain, serves clean URLs from their `.html` files and folders from `index.html`, and answers unknown paths with `404.html`. `assets/` is cached for a year and kept across deployments; everything else is revalidated, pruned, and invalidated on each deployment.
- Mail: the stage with `inboundEmail` (prod) gets the mail stack (`<prefix>-<stage>-mail`): the domain verified in SES by Easy DKIM, an MX record to SES's inbound endpoint in the region, and a receipt rule that publishes the listed addresses' mail (scanned, TLS only, raw MIME up to 150 KB; larger mail bounces) to the `<prefix>-<stage>-mail` topic. It owns the account's one active receipt rule set in the region. Mail can't be sent from these addresses; replies come from your own.
- Headers: HSTS, a CSP allowing the theme's one inline script by hash and fetches to the downloads origin, `DENY` framing, and `x-robots-tag: noindex` on stages with `noindex`.

## Commits

- Agents never commit, amend, or push on their own. Leave changes in the working tree for the maintainer's review, and commit only when asked.

## Docs map

| Page | Owns |
|---|---|
| `index.md` | The home page: hero, features, screenshots (`HomeScreenshots.vue`, shown once `pnpm screenshots` has written them), coming from Tiny Tiny RSS |
| `guide/getting-started.md` | Docker quickstart to the first feed; includes `self-hosting.md`'s `#commands` and `#install` regions |
| `guide/self-hosting.md` | Operating a Docker deployment: install, configuration, users, logs, monitoring, upgrade, proxy, backup, restore, scripts, moving, building from source, running without Compose |
| `guide/migration-ttrss.md` | Importing data from an existing TTRSS instance |
| `guide/reading.md` | Sidebar and special feeds, the article list, article actions, full text, images, the archive, appearance, offline in the browser |
| `guide/feeds.md` | Subscribing, OPML, categories, per-feed options |
| `guide/organising.md` | Labels, tags, notes, scores, filters |
| `guide/shortcuts.md` | Default keyboard shortcuts and remapping |
| `guide/sharing.md` | Published feed, publishing pages, bookmarklets, share links |
| `guide/account.md` | Password, two-factor sign-in, signed-in devices, adding users |
| `guide/plugins.md` | Settings > Plugins: turning plugins on, approved hosts, settings and secrets, failing plugins, settings of removed plugins |
| `guide/plugin-authors.md` | Writing plugins: the template, a plugin's fields, hooks, the context, settings, failures, the test kit, publishing, versioning, licence |
| `guide/apps.md` | Desktop and Android apps: install, connect, profiles, updates, offline, desktop options, data |
| `guide/clients.md` | TTRSS and Google Reader clients: app passwords, server URLs, known clients, what carries over |
| `guide/faq.md` | Short answers that link to the page owning each fact |
| `download.md` | The latest release's installers and server files, read from the app stage's `latest.json` in the browser |
| `contributing/index.md` | Development setup; the commands and code conventions are included from the app's `AGENTS.md` regions (`#commands`, `#conventions`) |
| `contributing/adr/index.md` | The ADR index, generated from the pulled ADRs (`src/adr.data.ts`) |
| `/contributing/` (pulled) | Architecture and ADRs, owned by the app repository; change them there |
| `CONTRIBUTING.md`, `README.md`, `.github/` | Issues and pull requests for this repository, and its issue forms; the code of conduct, security policy, and everything else about contributing point to the app repository's community files |

Put each new fact in the page that owns it. Never state the same fact in two places: include a fact the app repository owns (`<!--@include: …-->`) rather than restating it.

## Doc rules

- Current state of the latest release only. When something changes, edit the page in place.
- No history, dates, or status in pages; decisions are ADRs in the app repository.
- A change to the app's configuration, deployment, or import behaviour arrives as a matching pull request here.

## Tracking

Issues for the site are tracked in this repository; issues for the app, including its architecture and ADRs, in `newses-app/newses`.
