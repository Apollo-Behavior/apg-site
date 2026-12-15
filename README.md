# APG website redesign: interactive preview

A static preview of the proposed Autism Providers of Georgia (autismga.org) redesign, for review only. It is not the official APG site.

- `index.html` includes seven keyboard-accessible Member benefits tabs. The two cards on `join.html` summarize eligibility and benefits.
- `about.html`, `updates.html`, `join.html`, `faq.html`, `contact.html`

**FAQ is hidden for now.** `faq.html` is still in the repo and reachable by direct URL, but it's unlinked from the nav, footer and 404 page and left out of `sitemap.xml` and `llms.txt`. If the site launches while it's hidden, keep the `noindex` meta tag on `faq.html`. To bring it back, restore the links and those two entries (see the commit "Hide FAQ page from navigation").

Plain HTML/CSS/JS with no build step. Styles come from the APG design system (`css/bundle.css`, `css/apg-tokens.css`). Icons: Lucide (ISC license).

## Editorial guidance

Lead with access to autism care for Georgia families. State the purpose directly. Save specific examples for questions where they help someone take a next step. Keep the four priorities in order — quality care for Georgia families, continuity of care, availability of services and transparent regulations.

Write for readers scanning an informational website. Keep the original section hierarchy, navigation labels and supporting imagery. Use descriptive headings, short summaries and labels for related items. Reserve questions for the FAQ and keep each answer direct. Preserve useful context without adding conversational lead-ins. Skip slogans, repeated labels and explanations of familiar links. Spell out agency names. Describe what members contribute and how state officials and health plans participate. Clinical provider groups can apply for membership. APG does not provide therapy, handle individual disputes or promise acceptance.

Before posting policy news, check the official source, effective date and who is affected. The previous payment increase and certification upload instructions are on hold pending verification. Keep news summaries, page descriptions, structured data and `llms.txt` consistent.

## Hosting (Cloudflare Pages)

Deployed by Cloudflare Pages' GitHub integration: every push to `main` updates production, and every other branch gets its own preview URL. There is no build; Pages serves the repo root as-is.

Pages settings: framework preset `None`, build command empty, build output directory `/`.

- `_headers`: response headers, including `X-Robots-Tag: noindex` (remove when this becomes the live site)
- `404.html`: served for any missing URL. Without it, Pages would serve the home page for every unknown path.
- Pages drops `.html` from URLs (`/about.html` redirects to `/about`); the relative links still work.

Preview locally the way Pages serves it: `npx wrangler pages dev .`

## Search and AI visibility

- Every page has a canonical URL on `https://autismga.org`, Open Graph and Twitter tags (share image: `assets/og-image.jpg`), and square favicons.
- `index.html` carries `Organization` and `WebSite` structured data (JSON-LD). `faq.html` carries `FAQPage` data that must match the visible questions and answers word for word: edit both together.
- `robots.txt` allows all crawlers, AI assistants included, and points to `sitemap.xml`. Add new pages to `sitemap.xml` and `llms.txt`.
- `llms.txt` is a plain-language summary for AI tools. It's a proposed convention, so treat it as cheap insurance rather than a guarantee.

Until launch, every page is `noindex` (the meta tag on each page plus `X-Robots-Tag` in `_headers`).

## Launch checklist

1. Review the FAQ, verify the external membership form and confirm any policy notices against the issuing agency’s guidance.
2. Remove `<meta name="robots" content="noindex, nofollow">` from `index`, `about`, `updates`, `join` and `contact` (keep it on `404.html` and the hidden FAQ).
3. In `_headers`, remove the `X-Robots-Tag` line under `/*`. Keep the `pages.dev` rules so preview copies stay out of search.
4. Add the `autismga.org` custom domain to the Pages project.
5. Add 301 redirects in a `_redirects` file for any old autismga.org URLs that don't exist here.
6. In Cloudflare, under **AI Crawl Control**, turn off "Block AI bots" and the managed robots.txt for autismga.org. Cloudflare blocks AI crawlers by default on new domains, which would undo the AI visibility work.
7. Verify the domain in Google Search Console (DNS TXT record in Cloudflare) and submit `https://autismga.org/sitemap.xml`. Then import the site into Bing Webmaster Tools from Search Console (Bing also feeds ChatGPT and Copilot search).
8. Check the home page and FAQ with Google's Rich Results Test.
