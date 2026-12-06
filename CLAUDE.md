@AGENTS.md

# موكيت ومفروشات السريع — www.mokeet-elsuarye.com

Arabic (RTL) site of a flooring shop in Haraj bin Qasim, Riyadh («مؤسسة فنون العاديات لديكورات والارضيات العالميه»).
Repo `Mohammed972001/alsourayia`. Never use another client's photos or text; never `vercel deploy` from the Khali repo.

## Goal: Google page one for every product (the user, 2026-12-06)

Every product page must reach Google's first page (top 10) in Saudi Arabia for its main term (`keyword` in
`src/content/products.ts`). This is the yardstick for every SEO, content and GEO change on this site.

- One target URL per product term; guides and hubs support it and link to it, never compete for its term.
- Every product keeps at least eight live guides (`src/content/guides.ts` and `src/content/guides-extra/`) whose `productIds` include it, and the count keeps growing (the user, 2026-12-06, rejected three as far too few).
  Fill the product with the fewest guides first.
- Track each product's position in `docs/seo-clusters.md` («Goal: page one for every product»). Read Search
  Console every two weeks; a product stuck past page three for eight weeks gets a fresh plan (title, content,
  links), not just more of the same.
- A change that drops a product's position gets reverted (seo-ledger measure). The constitution still wins:
  facts only from the owner, no copying from the sister sites, no page for an unconfirmed product.

## Status (keep current)

- 2026-11-11 — Spec 002 (`specs/002-redesign/`): full redesign on the house design system of the sister build
  «مفروشات العمودي» (`D:\work\mafroshat-alamoudi`), with this shop's identity (ADR-0002). Static export on Workers
  (ADR-0001). Eleven products; mosque vinyl, horse rubber, Turkish patterned carpet and the office-flooring guide
  removed and 301-redirected. Built on branch `002-redesign`; preview on the separate worker before launch.

## Sources of truth

- Constitution: `.specify/memory/constitution.md`. Decisions: `docs/adr/`. Specs: `specs/NNN-slug/`.
- Facts: `src/content/site.ts`. Copy: `src/content/`. Owner gaps: `docs/owner-checklist.md`.
- Tokens: `design-system/build-tokens.mjs` → `npm run tokens` (contrast gate). Components use semantic variables.
- Pictures: `media-src/owner/` (owner), `media-src/catalog/` (supplier catalogues), `media-src/art/`
  (`node scripts/art.mjs`) → `npm run media`.
- Tracking: `src/lib/tracking.ts`, `src/components/Tags.tsx` (live build only). Redirects: `src/worker.ts`.

## Commands

`npm run dev` · `npm run build` (runs `media` first) · `npm run lint` · `npm run typecheck` · `npm run check` ·
`node scripts/serve.mjs 3061` · `npm run tokens`.
Preview: `npm run build && npx wrangler deploy -c wrangler.preview.jsonc` (no SITE_LIVE).
Live: push to main; GitHub Actions builds with `SITE_LIVE=1` and deploys `wrangler.jsonc`.
After a live deploy: `node scripts/tag-check.mjs` and `node scripts/phone-check.mjs`.

## Gotchas

- Do not run `npm run build` while `next dev` runs (both use `.next`).
- Git Bash rewrites a lone `/` argument into a Windows path: prefix `MSYS_NO_PATHCONV=1`.
- The header is fixed over `.header-space`; never let a header part change the page height on scroll.
- Commits: Conventional Commits ending with the `Assisted-by:` trailer from the global CLAUDE.md; never `Co-Authored-By`.

## Round 3 (2026-11-12)

- Design picker: `design/options/` (`node design/options/build.mjs` joins `parts/`; local review
  `node design/options/serve.mjs 3072` → http://localhost:3072/design/options/). It ships with the preview only:
  after `npm run build`, run `node design/options/to-preview.mjs` before `npx wrangler deploy -c wrangler.preview.jsonc`
  so https://mokeet-elsuarye-preview.bareeq-kitchens.workers.dev/options/ keeps working. It is the user's reference
  for future sites (copy in `D:/work/_design-reference/options-picker/`).
- The user's picks and the task list: `specs/002-redesign/tasks.md` (Round 3), ADR-0002 amendment.
- AI art lives in `media-src/ai/` (labelled «رسمة توضيحية») and `public/textures/`; never present it as the
  shop's own work.
