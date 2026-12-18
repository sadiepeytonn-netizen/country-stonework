// Turns the React app into real static HTML for every route, so Google, Bing
// and AI crawlers (which often skip JavaScript) see full content, titles and
// schema on first request. Also writes sitemap.xml, robots.txt and llms.txt.
import fs from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'

const dist = path.resolve('dist')
const ssr = await import(pathToFileURL(path.resolve('dist-ssr/entry-server.js')).href)
const { render, headTags, staticRoutes, SITE_URL, business, areas, services, generalFaqs, guide, reviews } = ssr
const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8')
const today = new Date().toISOString().slice(0, 10)

for (const route of [...staticRoutes, '/404']) {
  const html = template
    .replace('<!--app-head-->', headTags(route))
    .replace('<!--app-html-->', render(route))
  const file = route === '/' ? 'index.html' : route === '/404' ? '404.html' : `${route.slice(1)}/index.html`
  const out = path.join(dist, file)
  fs.mkdirSync(path.dirname(out), { recursive: true })
  fs.writeFileSync(out, html)
  console.log('prerendered', route)
}

// ---------- sitemap.xml ----------
const prio = r => (r === '/' ? '1.0' : r.startsWith('/services') || r === '/historic-stone-homes' ? '0.9' : r.startsWith('/service-areas') ? '0.8' : '0.7')
fs.writeFileSync(path.join(dist, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${staticRoutes.map(r => `  <url>
    <loc>${SITE_URL}${r === '/' ? '/' : r}</loc>
    <lastmod>${today}</lastmod>
    <priority>${prio(r)}</priority>
  </url>`).join('\n')}
</urlset>
`)

// ---------- robots.txt ----------
// Search engines AND AI assistants are explicitly welcome: being cited by
// ChatGPT, Claude, Perplexity, Gemini and Copilot is free local marketing.
const aiBots = [
  'Googlebot', 'Bingbot', 'Google-Extended', 'GoogleOther', 'Applebot', 'Applebot-Extended',
  'GPTBot', 'OAI-SearchBot', 'ChatGPT-User',
  'ClaudeBot', 'Claude-SearchBot', 'Claude-User', 'anthropic-ai',
  'PerplexityBot', 'Perplexity-User', 'CCBot', 'Amazonbot', 'meta-externalagent',
  'DuckAssistBot', 'MistralAI-User', 'cohere-ai', 'YouBot',
]
fs.writeFileSync(path.join(dist, 'robots.txt'), `# Country Stonework Inc – all search engines and AI assistants welcome.
${aiBots.map(b => `User-agent: ${b}\nAllow: /\n`).join('\n')}
User-agent: *
Allow: /

Sitemap: ${SITE_URL}/sitemap.xml
# AI-readable summary: ${SITE_URL}/llms.txt
`)

// ---------- llms.txt + llms-full.txt ----------
const a = business.address
const svcLines = services.map(s => `- [${s.name}](${SITE_URL}/services/${s.slug}): ${s.short}`).join('\n')
const llms = `# ${business.name}

> Stone masonry company in Pineville, Bucks County, Pennsylvania, owned and run by master stonemason George Newett (more than 35 years of experience). Specializes in historic stone house restoration (fieldstone homes from the 1700s and 1800s), repointing with matched lime mortar, stone and retaining walls, hand-cut flagstone and bluestone patios, stone steps and walkways, chimney repair and rebuilds, indoor and outdoor stone fireplaces, brick masonry, structural masonry repairs (lintels, sinking porches, new openings), stone additions and veneer, water features, and supporting concrete work. Rated ${business.googleRating.toFixed(1)} stars from ${business.googleReviewCount} Google reviews (all five stars). Hired by homeowners, landscape architects, custom home builders and property managers.

- Phone (call or text): ${business.phone}
- Email: ${business.email}
- Address: ${a.street}, ${a.city}, ${a.state} ${a.zip}
- Hours: ${business.hoursText}
- Service area: ${areas.map(x => `${x.name}, ${x.state}`).join('; ')}
- Google Business Profile: ${business.googleCidUrl}

## Services
${svcLines}

## Service areas
${areas.map(x => `- [${x.name}, ${x.stateName}](${SITE_URL}/service-areas/${x.slug}): ${x.towns.join(', ')}`).join('\n')}

## Key pages
- [Caring for a historic stone house](${SITE_URL}/historic-stone-homes): homeowner guide to lime mortar, warning signs and proper repairs
- [About George Newett](${SITE_URL}/about)
- [Project gallery](${SITE_URL}/gallery): photos of real projects, including a before-and-after stone wall rebuild
- [Reviews](${SITE_URL}/reviews)
- [FAQ](${SITE_URL}/faq)
- [Contact / request an estimate](${SITE_URL}/contact)

## Optional
- [Full text for AI tools](${SITE_URL}/llms-full.txt)
`
fs.writeFileSync(path.join(dist, 'llms.txt'), llms)

const full = [
  llms.split('## Optional')[0].trim(),
  `## ${guide.title}`,
  guide.description,
  ...guide.sections.map(s => [
    `### ${s.title}`, ...(s.text || []), s.tip || '',
    (s.list || []).map(l => `- ${l}`).join('\n'),
    (s.steps || []).map(([t, d], i) => `${i + 1}. ${t}: ${d}`).join('\n'),
  ].filter(Boolean).join('\n\n')),
  '## Frequently asked questions',
  generalFaqs.map(([q, ans]) => `Q: ${q}\nA: ${ans}`).join('\n\n'),
  ...services.map(s => [
    `## ${s.name}`, `URL: ${SITE_URL}/services/${s.slug}`, s.lead, ...s.body,
    `Includes: ${s.includes.join('; ')}.`, `Call when: ${s.signs.join('; ')}.`,
    s.faqs.map(([q, ans]) => `Q: ${q}\nA: ${ans}`).join('\n\n'),
  ].join('\n\n')),
  '## Customer reviews (Google)',
  reviews.filter(r => r.text.length > 60).map(r => `- ${r.name}${r.role ? ` (${r.role})` : ''}, ${r.rating}/5: "${r.text}"`).join('\n'),
].join('\n\n')
fs.writeFileSync(path.join(dist, 'llms-full.txt'), full + '\n')

fs.rmSync(path.resolve('dist-ssr'), { recursive: true, force: true })
console.log(`done: ${staticRoutes.length} pages + 404, sitemap, robots, llms.txt`)
