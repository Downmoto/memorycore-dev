# MemoryCore website

The replacement for Vercel lives on `feat/precision-redesign`. Open its pull request directly against `main`. The old overhaul branch and November candidate are historical. Preserve their history and leave the old worktree alone.

## Hide or restore a resource

Set `hidden: true` on the record in [the resource catalogue](src/lib/content/resources.server.ts) and rebuild. The archive, detail routes and sitemap omit hidden records. Remove the flag or set it to `false` to restore a preview or published record. Drafts remain offline. Run `npm run verify` before deploying.

The switch only controls the new site build. Earlier deployments, repository history and separately hosted files can remain accessible. Keep private material outside the repository and remove public downloads separately if needed.

## Verify a clean checkout

Use Node 24.9 or later in the 24.x line and npm 11. Run these commands at the repository root.

```sh
npm ci
npx playwright install chromium
npm run verify
npx wrangler deploy --dry-run
npx wrangler dev --local --ip 127.0.0.1 --port 8797
```

With Wrangler running, use a second terminal for `npm run smoke:cloudflare`. This exercises Cloudflare asset routing, legacy redirects with query strings, nested 404s, canonical URLs, robots directives, sitemap membership, response headers, immutable caching and page images. Vite preview alone does not process the Cloudflare routing files.

## Prepare the Worker Preview

1. Check the existing `memorycore-dev` Worker and Git integration for `Downmoto/memorycore-dev`. Keep custom domains disconnected. Select the repository root, Node 24, npm 11, build command `npm run build`, production branch `main` and production deploy command `npx wrangler deploy`. Use the committed `wrangler.jsonc` and its `build/` asset directory. No Worker script, application secrets or R2 bindings are required.
2. Enable non-production builds for the candidate with `npx wrangler preview`. Keep analytics disabled. Preview URLs can be public. Confirm image permissions and preview access before uploading. Configure required review and a passing GitHub Actions `verify` check on `main`. Do not trigger an initial deployment from the old Vercel code on `main`.
3. Confirm the build SHA matches the reviewed branch head. Run `npm run smoke:cloudflare -- "$PREVIEW_URL"` against both the immutable and branch URLs. Use the full HTTPS origin. Confirm no indexing or analytics on either host. Complete [the release gates](PLAN.md), including final Privacy approval, before cutover.
4. Follow [the cutover and rollback procedure](context/release.md). Preserve Vercel and the Porkbun zone. Pause Vercel automation before merging. Run the same smoke command with the production Worker URL before delegation and with `https://www.memorycore.dev` after attachment. Separately check the apex redirect with a path and query, HTTPS, mail delivery, authentication and DNSSEC. Keep DNS exports and account details outside this repository.

## Migration rules

The four old project URLs redirect to the corresponding Tool or library. The two former README pages redirect to their library API references on docs.rs. Both trailing slash forms are covered by [the redirects](static/_redirects). [Response headers](static/_headers) keep Workers hostnames out of search and cache hashed bundles for a year. [The asset exclusions](static/.assetsignore) omit unused originals and retired backgrounds. Recheck exclusions when publishing new imagery.

Cloudflare references include [static asset headers](https://developers.cloudflare.com/workers/static-assets/headers/), [redirects](https://developers.cloudflare.com/workers/static-assets/redirects/), [Worker Previews](https://developers.cloudflare.com/workers/previews/) and [Workers Builds](https://developers.cloudflare.com/workers/ci-cd/builds/configuration/).
