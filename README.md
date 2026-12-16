# Autism Providers of Georgia website

The Autism Providers of Georgia website is hosted on Cloudflare Pages at https://autismga.org.

- `index.html` includes seven keyboard-accessible Member benefits tabs. The two cards on `join.html` summarize eligibility and benefits.
- `about.html`, `updates.html`, `join.html`, `faq.html`, `contact.html`

**FAQ is hidden for now.** `faq.html` is still in the repo and reachable by direct URL, but it's unlinked from the nav, footer and 404 page and left out of `sitemap.xml` and `llms.txt`. Keep the `noindex` meta tag on `faq.html`. To bring it back, restore the links and those two entries (see the commit "Hide FAQ page from navigation").

Plain HTML/CSS/JS with no build step. Styles come from the APG design system (`css/bundle.css`, `css/apg-tokens.css`). Icons: Lucide (ISC license).

## Editorial guidance

Lead with access to autism care for Georgia families. State the purpose directly. Save specific examples for questions where they help someone take a next step. Keep the four priorities in order — quality care for Georgia families, continuity of care, availability of services and transparent regulations.

Write for readers scanning an informational website. Keep the original section hierarchy, navigation labels and supporting imagery. Use descriptive headings, short summaries and labels for related items. Reserve questions for the FAQ and keep each answer direct. Preserve useful context without adding conversational lead-ins. Skip slogans, repeated labels and explanations of familiar links. Spell out agency names. Describe what members contribute and how state officials and health plans participate. Clinical provider groups can apply for membership. APG does not provide therapy, handle individual disputes or promise acceptance.

Before posting policy news, check the official source, effective date and who is affected. The previous payment increase and certification upload instructions are on hold pending verification. Keep news summaries, page descriptions, structured data and `llms.txt` consistent.

## Hosting (Cloudflare Pages)

Deployed by Cloudflare Pages' GitHub integration: every push to `main` updates production, and every other branch gets its own preview URL. There is no build; Pages serves the repo root as-is.

Pages settings: framework preset `None`, build command empty, build output directory `/`.

- `_headers`: response headers, including `X-Robots-Tag: noindex` for Pages preview hosts
- `404.html`: served for any missing URL. Without it, Pages would serve the home page for every unknown path.
- Link directly to canonical paths like `/about` to avoid Pages redirects from `.html`.

Preview locally the way Pages serves it: `npx wrangler pages dev .`

## Search and AI visibility

- Every page has a canonical URL on `https://autismga.org`, Open Graph and Twitter tags (share image: `assets/og-image.jpg`), and square favicons.
- Each public page has JSON-LD matching its title, description and canonical URL. `index.html` also carries `Organization` and `WebSite` structured data (JSON-LD). `faq.html` carries `FAQPage` data that must match the visible questions and answers word for word: edit both together.
- `robots.txt` allows all crawlers, AI assistants included, and points to `sitemap.xml`. Add new pages to `sitemap.xml` and `llms.txt`.
- `llms.txt` is a plain-language summary for AI tools. It's a proposed convention, so treat it as cheap insurance rather than a guarantee.

## Production indexing

The five public pages use canonical URLs on https://autismga.org. Keep the FAQ and 404 pages marked `noindex`. The Pages alias and branch deployments use host-specific exclusions in `_headers`. Do not add a global indexing block.

- Submit https://autismga.org/sitemap.xml in Google Search Console and Bing Webmaster Tools. Check URL Inspection after deployment.
- Keep the sitemap aligned with public canonical URLs. Include modification dates only when they reflect actual page changes.
- Add permanent redirects for retired URLs when a replacement is available.
