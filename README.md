# MemoryCore website

[www.memorycore.dev](https://www.memorycore.dev) is a prerendered SvelteKit site served by Cloudflare Workers Static Assets. The site uses [MemoryCore Design](https://github.com/Downmoto/mc-design) for components and design tokens.

## Local development

Use Node.js 24.9 or later in the 24.x line and npm 11. From the repository root, run the following commands.

```sh
npm ci
npx playwright install chromium
npm run dev
```

## Content

Edit [routes](src/routes) for individual pages and [typed content](src/lib/content) for the catalogue, metadata and external destinations. [Content validation](src/lib/content/validate.server.ts) runs during the build.

To hide a resource, set `hidden: true` in the [resource catalogue](src/lib/content/resources.server.ts) and rebuild. The archive, detail routes and sitemap omit hidden records. Remove the flag or set it to `false` to restore a preview or published record. Drafts remain offline.

Earlier deployments, repository history and direct file URLs can remain accessible. Keep private material out of the repository. Review storage before adding a resource file over 10 MB or a collection over 100 MB.

## Verification

Run `npm run verify` for formatting, linting, type checks, unit tests, the production build and Playwright tests.

For changes to routing, headers or static assets, run Wrangler after the build. Vite preview alone skips Cloudflare routing rules.

```sh
npx wrangler deploy --dry-run
npx wrangler dev --local --ip 127.0.0.1 --port 8797
```

In a second terminal, run `npm run smoke:cloudflare`. The checks cover legacy redirects, 404s, metadata, indexing, analytics, caching and images. Review [redirects](static/_redirects), [response headers](static/_headers) and [asset exclusions](static/.assetsignore) when changing these behaviours.

## Deployment

Cloudflare Workers Builds creates branch previews for the `memorycore-dev` Worker. Check the preview for the reviewed commit and confirm GitHub verification and Cloudflare builds pass before merging. Preview URLs are publicly accessible. Keep Web Analytics disabled on every host.

Merging into `main` triggers the production build and deployment of `build/` using [wrangler.jsonc](wrangler.jsonc). Test the preview before merging and the public site after deployment.

```sh
npm run smoke:cloudflare -- "$PREVIEW_URL"
npm run smoke:cloudflare -- https://www.memorycore.dev
```

Set `PREVIEW_URL` to the full HTTPS origin from the Cloudflare build. The root domain redirects to HTTPS on `www` with the path and query string preserved.

If a deployment breaks the site, restore the last verified Worker version, rerun the public smoke checks and reconcile `main` through a pull request.
