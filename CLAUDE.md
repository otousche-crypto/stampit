# Stampit: notes for Claude

Read `README.md` (scripts, where things live) and `docs/PRD.md` (product spec) first. This file holds what they don't.

## Working with Olivier

- Reply in French. Code, comments and UI copy stay in English.
- Commit messages in French, `Zone : ce qui change` (e.g. `Pop : croix de la modale pour revenir au Stamp`), with a short body saying why.
- Production is `main`: Vercel deploys every push to it. Push to `main` only when Olivier asks ("pousse en prod", "pousse sur main"); otherwise work on a branch, which gets a Vercel preview. After a push to `main`, follow the Vercel status on the commit (`gh api repos/otousche-crypto/stampit/commits/<sha>/statuses`) and report the production deployment link once it succeeds.
- Check UI changes in Chromium (Playwright, `executablePath: '/opt/pw-browsers/chromium'`) against `npm run dev` before reporting them done.

## Product direction

The PRD describes V0 (a signature badge, no account, no backend). The product has since moved on: the badge ("Stamp") can open a hosted profile modal ("Pop") with links, projects, newsletter sign-up and GitHub activity, a kind of link-in-bio that lives in every project's footer. The PRD's "Hors V0" list no longer bounds the work. A rename (Signit, Imprint, Colophon…) was discussed and not decided.

## Code rules

- Design system: Fluid Functionalism (`@fluid` registry, https://www.fluidfunctionalism.com). Files in `src/components/ui`, `src/components/fluid-hover-highlight.tsx`, `src/lib`, `src/hooks` come from it: compose with props and `className`, never edit them. Add components with `npx shadcn@latest add @fluid/<name>`, and don't let `--overwrite` replace `src/lib/utils.ts` (the project exports `cn` from the `cn` package).
- Motion: only the spring tiers from `src/lib/springs.ts`, no hand-written durations. Hover lists use `useFluidHover` + `FluidHoverHighlight` (settings rows go through `RowList` in `src/editor/controls.tsx`).
- The exported badge never depends on the DS or on JS animation: `src/badge/` is pure, and the preview shows the real output of `generateHtml()`. Preview-only behavior goes through generator options (`skipEntrance`, `previewScheme`, `hoverDemoAttr`) so the copied snippet stays unchanged. Generator snapshot tests catch export changes: update snapshots only when the export is meant to change.
- Run `npx tsc -b` and `npm test` before committing.

## Backend

Vercel functions in `api/` (`/api/publish`, `/api/embed`, `/api/github`, and `/e/<id>.js` rewritten to the embed) call handlers in `src/embed/`. Production storage is Upstash Redis (`KV_REST_API_URL` / `KV_REST_API_TOKEN`). `GITHUB_TOKEN` and `STAMPIT_PUBLISH_TOKEN` are set on Vercel, not in the repo. In `npm run dev`, `src/embed/devServer.ts` serves the same API with a file store in `.stampit-dev/` and publish key `dev`, so no secrets are needed locally.
