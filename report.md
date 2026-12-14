## Install mise
mise: 2026.12.7 linux-x64 (2026-12-12)
## Resolve tool versions
node(lts): node = "26.15.0"
pnpm: pnpm = "12.29.0"
node -v: v26.15.0 / pnpm -v: 12.29.0
## Dependencies
Legend: production dependency, optional only, dev only

asaitech-website /home/runner/work/jp.asaitech/jp.asaitech (PRIVATE)
│
│   dependencies:
├── @tailwindcss/vite@4.3.5
├── astro@7.5.1
├── sharp@0.35.6
├── tailwindcss@4.3.5
│
│   devDependencies:
├── @astrojs/check@0.9.12
├── @eslint/js@10.0.1
├── @playwright/test@1.66.0
├── @types/node@26.6.12
├── eslint@10.17.0
├── eslint-plugin-astro@3.2.3
├── globals@17.15.0
├── prettier@3.10.2
├── prettier-plugin-astro@1.1.2
├── typescript@6.0.3
└── typescript-eslint@8.75.0

15 packages
┌──────────────────┬─────────┬────────┐
│ Package          │ Current │ Latest │
├──────────────────┼─────────┼────────┤
│ typescript (dev) │ 6.0.3   │ 7.0.2  │
└──────────────────┴─────────┴────────┘
typescript latest: 7.0.2
{
  "typescript": "^5.0.0 || ^6.0.0"
}
{
  "eslint": "^8.57.0 || ^9.0.0 || ^10.0.0",
  "typescript": ">=4.8.4 <6.1.0"
}
{
  "eslint": ">=10.0.0",
  "typescript-eslint": ">=8.61.0",
  "eslint-plugin-jsx-a11y": ">=6.10.2",
  "eslint-plugin-jsx-a11y-x": ">=0.2.0",
  "@typescript-eslint/parser": ">=8.61.0"
}
## Format (write)
format exit: 0
## Commit generated files
## mise run format:check
format:check exit: 0
## mise run lint
lint exit: 1
## mise run typecheck
typecheck exit: 0
## mise run build
build exit: 0
## Build output
font files: 2
-rw-r--r-- 1 runner runner 48260 Dec 14 13:25 dist/_astro/fonts/bf8887ab33ce7a1e.woff2
-rw-r--r-- 1 runner runner 193176 Dec 14 13:25 dist/_astro/fonts/8ae2b1f8a26e70ab.woff2
html bytes: 56740 gzip: 13741
5.5M	dist/_astro
User-agent: *
Allow: /

Sitemap: https://asai.work/sitemap.xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>https://asai.work/</loc></url>
</urlset>
-rw-r--r-- 1 runner runner 39034 Dec 14 13:25 dist/_astro/index.CcewjJWN.css
## E2E
e2e exit: 0
## Screenshots & Lighthouse
pc scroll [ 1440, 1440, 9859 ] errors []
tab scroll [ 834, 834, 14701 ] errors []
sp scroll [ 390, 390, 11897 ] errors []
mobile: Performance=99 Accessibility=100 Best Practices=100 SEO=100 Agentic Browsing=100 LCP=0.8 s CLS=0 TBT=90 ms
  - image-delivery-insight: 0.5 Est savings of 58 KiB
  - network-dependency-tree-insight: 0 
  - render-blocking-insight: 0 Est savings of 100 ms
desktop: Performance=100 Accessibility=100 Best Practices=100 SEO=100 Agentic Browsing=100 LCP=0.2 s CLS=0 TBT=0 ms
  - image-delivery-insight: 0.5 Est savings of 44 KiB
  - network-dependency-tree-insight: 0 
  - render-blocking-insight: 0.5 
## Latest action versions
actions/checkout v7.0.1
jdx/mise-action v5.6.1
actions/upload-pages-artifact v5.0.0
actions/deploy-pages v5.0.1
mise latest: v2026.12.8
## Publish artifacts branch
