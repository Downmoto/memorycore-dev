# MemoryCore website instructions

Use [README.md](README.md) for setup, verification and deployment. Check the current code and configuration before changing behaviour. Preserve unrelated work.

## Implementation

- Keep the site fully prerendered with SvelteKit and `adapter-static`. Preserve build-time SSR, complete HTML and the real 404 response. Do not add an SPA fallback.
- Keep navigation, reading, links, downloads and error recovery usable without JavaScript. Use client code for progressive enhancements.
- Use the released `@memorycore/design` package through its public exports. Use matching design tokens for UI values and keep custom values local to the owning component or page.
- Keep shared content and validation in `src/lib/content/`, page-specific content in `src/routes/` and website components in `src/lib/components/`.
- Keep invalid content, missing assets and broken relationships as build failures. Keep hidden and draft resources out of public routes and the sitemap.
- Keep analytics disabled in every environment. Keep secrets, signing material, customer data, private operational records and paid binaries outside this public repository.

## Quality and writing

- Run `npm run verify` before completing implementation work. Check affected layouts on small and large screens. Target WCAG 2.2 Level AA.
- Preserve metadata, canonical URLs, indexing rules, image budgets and legacy redirects. Test routing and header changes with Wrangler.
- Use cleared assets and accurate public copy. Distinguish planned features from available ones.
- Use Canadian spelling and refer to the organisation as MemoryCore. Avoid first-person plural substitutes, em dashes and corrective contrast constructions.
- Use sentence case in the interface. Omit terminal punctuation from headings, navigation, buttons, labels, status text and brief callouts.

## Git

- Start from current `main`. Prefix branches by intent, such as `fix/`, `feat/`, `refactor/` or `docs/`. Open pull requests against `main`.
- Use Conventional Commits with one of `fix:`, `feat:`, `build:`, `chore:`, `ci:`, `docs:`, `style:`, `refactor:`, `perf:` or `test:`.
