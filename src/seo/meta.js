import { SITE_URL, business, areas, areaBySlug, areaFaqs } from '../data/business.js'
import { services, serviceBySlug } from '../data/services.js'
import { reviews } from '../data/reviews.js'
import { generalFaqs, guide } from '../data/content.js'
import { gallery, beforeAfter } from '../data/gallery.js'

const BIZ_ID = `${SITE_URL}/#business`
const SITE_ID = `${SITE_URL}/#website`
const OWNER_ID = `${SITE_URL}/#george-newett`
const OG_IMAGE = `${SITE_URL}/og-country-stonework.png`
const PHONE_E164 = '+1-267-246-3840'

export const staticRoutes = [
  '/', '/services', '/historic-stone-homes', '/about', '/reviews', '/gallery', '/service-areas', '/faq', '/contact',
  ...services.map(s => `/services/${s.slug}`),
  ...areas.map(a => `/service-areas/${a.slug}`),
]

const areaServed = () => areas.map(a => ({ '@type': 'AdministrativeArea', name: `${a.name}, ${a.stateName}` }))
const ratingNode = () => ({ '@type': 'AggregateRating', ratingValue: business.googleRating, reviewCount: business.googleReviewCount, bestRating: 5, worstRating: 1 })

const localBusiness = () => ({
  '@type': ['HomeAndConstructionBusiness', 'GeneralContractor'],
  '@id': BIZ_ID,
  name: business.name,
  legalName: business.legalName,
  url: SITE_URL + '/',
  logo: `${SITE_URL}/logo.png`,
  image: [OG_IMAGE],
  description: 'Country Stonework Inc is a stone masonry company in Pineville, Bucks County, PA, owned by master stonemason George Newett (35+ years). Historic stone house restoration, repointing with matched lime mortar, stone and retaining walls, flagstone and bluestone patios, stone steps and walkways, chimney repair, indoor and outdoor stone fireplaces, brick masonry, structural masonry repairs, stone additions and veneer, water features and concrete work.',
  slogan: business.slogan,
  telephone: PHONE_E164,
  email: business.email,
  priceRange: '$$$',
  founder: { '@id': OWNER_ID },
  employee: { '@id': OWNER_ID },
  address: { '@type': 'PostalAddress', streetAddress: business.address.street, addressLocality: business.address.city, addressRegion: business.address.state, postalCode: business.address.zip, addressCountry: 'US' },
  geo: { '@type': 'GeoCoordinates', latitude: business.geo.lat, longitude: business.geo.lng },
  areaServed: areaServed(),
  openingHoursSpecification: business.hours.map(h => ({ '@type': 'OpeningHoursSpecification', dayOfWeek: h.days, opens: h.opens, closes: h.closes })),
  aggregateRating: ratingNode(),
  hasMap: business.googleCidUrl,
  sameAs: [business.googleCidUrl, business.linkedinUrl],
  knowsAbout: ['Stone masonry', 'Historic stone house restoration', 'Fieldstone', 'Lime mortar', 'Repointing', 'Bluestone', 'Flagstone patios', 'Retaining walls', 'Dry stone walls', 'Chimney rebuilding', 'Stone fireplaces', 'Brick masonry', 'Masonry lintels', 'Natural stone veneer'],
  hasOfferCatalog: {
    '@type': 'OfferCatalog', name: 'Stone and masonry services',
    itemListElement: services.map(s => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: s.name, url: `${SITE_URL}/services/${s.slug}` } })),
  },
})

const person = () => ({
  '@type': 'Person', '@id': OWNER_ID, name: business.owner, jobTitle: business.ownerTitle,
  worksFor: { '@id': BIZ_ID }, sameAs: [business.linkedinUrl],
  knowsAbout: ['Stone masonry', 'Historic restoration', 'Brick masonry', 'Concrete', 'Chimney repair'],
})

const website = () => ({ '@type': 'WebSite', '@id': SITE_ID, url: SITE_URL + '/', name: business.name, publisher: { '@id': BIZ_ID }, inLanguage: 'en-US' })

const breadcrumbs = items => ({
  '@type': 'BreadcrumbList',
  itemListElement: items.map(([name, path], i) => ({ '@type': 'ListItem', position: i + 1, name, item: SITE_URL + path })),
})

const faqPage = faqs => ({
  '@type': 'FAQPage',
  mainEntity: faqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
})

const webPage = (path, title, description, type = 'WebPage') => ({
  '@type': type, '@id': `${SITE_URL}${path}#webpage`, url: SITE_URL + path, name: title, description,
  isPartOf: { '@id': SITE_ID }, about: { '@id': BIZ_ID }, inLanguage: 'en-US',
})

const reviewNodes = list => list.map(r => ({
  '@type': 'Review', author: { '@type': 'Person', name: r.name }, datePublished: r.date,
  reviewRating: { '@type': 'Rating', ratingValue: r.rating, bestRating: 5 }, reviewBody: r.text,
  itemReviewed: { '@id': BIZ_ID },
}))

const graph = (...nodes) => ({ '@context': 'https://schema.org', '@graph': nodes })
const brand = ' | Country Stonework Inc'

export function getMeta(path) {
  const p = path.replace(/\/+$/, '') || '/'
  const robots = 'index,follow,max-image-preview:large,max-snippet:-1'
  let title, description, schema

  if (p.startsWith('/services/')) {
    const s = serviceBySlug[p.split('/')[2]]
    if (!s) return notFound()
    title = s.metaTitle + brand
    description = s.metaDescription
    schema = graph(
      webPage(p, title, description),
      {
        '@type': 'Service', '@id': `${SITE_URL}${p}#service`, name: s.name, serviceType: s.name,
        description: s.lead, provider: { '@id': BIZ_ID }, url: SITE_URL + p, areaServed: areaServed(),
        hasOfferCatalog: { '@type': 'OfferCatalog', name: s.name, itemListElement: s.includes.map(i => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: i } })) },
      },
      faqPage(s.faqs),
      breadcrumbs([['Home', '/'], ['Services', '/services'], [s.name, p]]),
    )
    return { title, description, canonical: SITE_URL + p, schema, robots }
  }

  if (p.startsWith('/service-areas/')) {
    const a = areaBySlug[p.split('/')[2]]
    if (!a) return notFound()
    title = `Stone Mason in ${a.name}, ${a.state} | Masonry & Restoration${brand}`
    description = `Stone masonry in ${a.name}, ${a.state}: historic restoration, repointing, stone walls, patios, steps, chimneys and fireplaces in ${a.towns.slice(0, 4).join(', ')} and nearby. Call ${business.phone}.`
    schema = graph(webPage(p, title, description), {
      '@type': 'Service', name: `Stone masonry in ${a.name}, ${a.state}`, serviceType: 'Stone masonry', provider: { '@id': BIZ_ID },
      areaServed: [{ '@type': 'AdministrativeArea', name: `${a.name}, ${a.stateName}` }, ...a.towns.map(t => ({ '@type': 'City', name: `${t}, ${a.state}` }))],
    }, faqPage(areaFaqs(a)), breadcrumbs([['Home', '/'], ['Service Areas', '/service-areas'], [`${a.name}, ${a.state}`, p]]))
    return { title, description, canonical: SITE_URL + p, schema, robots }
  }

  switch (p) {
    case '/':
      title = 'Stone Mason in Bucks County, PA | Country Stonework Inc'
      description = 'Master stonemasons in Pineville, Bucks County. Historic stone restoration, repointing, stone walls, bluestone patios, steps, chimneys and fireplaces. 5.0★ on Google. (267) 246-3840.'
      schema = graph(localBusiness(), person(), website(), webPage(p, title, description), faqPage(generalFaqs.slice(0, 6)))
      break
    case '/services':
      title = 'Stone & Masonry Services' + brand
      description = 'Every service Country Stonework offers: historic restoration, repointing, stone walls, patios, steps, chimneys, fireplaces, brick, structural repairs, stone veneer, water features and concrete.'
      schema = graph(webPage(p, title, description, 'CollectionPage'), {
        '@type': 'ItemList', itemListElement: services.map((s, i) => ({ '@type': 'ListItem', position: i + 1, name: s.name, url: `${SITE_URL}/services/${s.slug}` })),
      }, breadcrumbs([['Home', '/'], ['Services', p]]))
      break
    case '/historic-stone-homes':
      title = 'Caring for a Historic Stone House (Bucks County Guide)' + brand
      description = guide.description
      schema = graph(webPage(p, title, description), {
        '@type': 'Article', headline: guide.title, description: guide.description, image: OG_IMAGE,
        author: { '@id': OWNER_ID }, publisher: { '@id': BIZ_ID }, mainEntityOfPage: SITE_URL + p,
        datePublished: guide.published, dateModified: guide.published,
      }, {
        '@type': 'HowTo', name: 'How masonry repairs on a historic stone house should be done',
        step: guide.sections.find(s => s.steps).steps.map(([n, t], i) => ({ '@type': 'HowToStep', position: i + 1, name: n, text: t })),
      }, person(), breadcrumbs([['Home', '/'], ['Historic Stone Homes', p]]))
      break
    case '/about':
      title = 'About George Newett, Master Stonemason' + brand
      description = 'Country Stonework Inc is owned and run by George Newett, a Bucks County stonemason with 35+ years of experience in stone, brick and historic restoration.'
      schema = graph(webPage(p, title, description, 'AboutPage'), person(), breadcrumbs([['Home', '/'], ['About', p]]))
      break
    case '/reviews':
      title = 'Reviews: 5.0★ on Google' + brand
      description = `Read what Bucks County homeowners, landscape architects and property managers say about Country Stonework: ${business.googleRating.toFixed(1)} stars from ${business.googleReviewCount} Google reviews.`
      schema = graph(webPage(p, title, description), {
        '@type': ['HomeAndConstructionBusiness', 'GeneralContractor'], '@id': BIZ_ID, name: business.name,
        aggregateRating: ratingNode(), review: reviewNodes(reviews.slice(0, 12)),
      }, breadcrumbs([['Home', '/'], ['Reviews', p]]))
      break
    case '/gallery':
      title = 'Project Gallery: Stonework, Patios & Restoration' + brand
      description = 'Photos of real Country Stonework projects in Bucks County: a before-and-after stone wall rebuild, flagstone patios, a stone arch bridge, chimneys, walkways and repointing.'
      schema = graph(webPage(p, title, description, 'CollectionPage'), {
        '@type': 'ImageGallery', name: 'Country Stonework project gallery', url: SITE_URL + p, about: { '@id': BIZ_ID },
        image: [beforeAfter.before, beforeAfter.after, ...gallery].map(g => ({
          '@type': 'ImageObject', contentUrl: `${SITE_URL}/images/gallery/${g.src}.webp`, caption: g.alt, width: g.w, height: g.h,
          creator: { '@id': BIZ_ID }, copyrightHolder: { '@id': BIZ_ID },
        })),
      }, breadcrumbs([['Home', '/'], ['Gallery', p]]))
      break
    case '/service-areas':
      title = 'Service Areas: Bucks & Montgomery PA, Hunterdon & Mercer NJ' + brand
      description = 'Country Stonework serves Bucks County and Montgomery County, PA and Hunterdon County and Mercer County, NJ, including New Hope, Doylestown, Newtown, Lambertville and Hopewell.'
      schema = graph(webPage(p, title, description), {
        '@type': 'ItemList', itemListElement: areas.map((a, i) => ({ '@type': 'ListItem', position: i + 1, name: `${a.name}, ${a.state}`, url: `${SITE_URL}/service-areas/${a.slug}` })),
      }, breadcrumbs([['Home', '/'], ['Service Areas', p]]))
      break
    case '/faq':
      title = 'Stone & Masonry FAQ' + brand
      description = 'Answers to common questions about stone masonry, repointing, lime mortar, retaining walls, patios, chimneys and historic stone houses from Bucks County masons.'
      schema = graph(webPage(p, title, description), faqPage([...generalFaqs, ...services.flatMap(s => s.faqs)]), breadcrumbs([['Home', '/'], ['FAQ', p]]))
      break
    case '/contact':
      title = 'Contact & Estimates' + brand
      description = 'Request a masonry estimate from Country Stonework Inc in Pineville, Bucks County. Call or text (267) 246-3840, 7 days 9 AM–5 PM, or send the form.'
      schema = graph(webPage(p, title, description, 'ContactPage'), breadcrumbs([['Home', '/'], ['Contact', p]]))
      break
    default:
      return notFound()
  }
  return { title, description, canonical: SITE_URL + (p === '/' ? '/' : p), schema, robots }
}

function notFound() {
  return { title: 'Page Not Found' + brand, description: 'This page could not be found.', canonical: null, schema: null, robots: 'noindex,follow' }
}

export function headTags(path) {
  const m = getMeta(path)
  const esc = s => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')
  const tags = [
    `<title>${esc(m.title)}</title>`,
    `<meta name="description" content="${esc(m.description)}" />`,
    `<meta name="robots" content="${m.robots}" />`,
    m.canonical && `<link rel="canonical" href="${m.canonical}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="Country Stonework Inc" />`,
    `<meta property="og:title" content="${esc(m.title)}" />`,
    `<meta property="og:description" content="${esc(m.description)}" />`,
    m.canonical && `<meta property="og:url" content="${m.canonical}" />`,
    `<meta property="og:image" content="${OG_IMAGE}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:locale" content="en_US" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(m.title)}" />`,
    `<meta name="twitter:description" content="${esc(m.description)}" />`,
    `<meta name="twitter:image" content="${OG_IMAGE}" />`,
    m.schema && `<script type="application/ld+json">${JSON.stringify(m.schema).replace(/</g, '\\u003c')}</script>`,
  ]
  return tags.filter(Boolean).join('\n    ')
}
