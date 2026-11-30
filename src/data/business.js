// Single source of truth for business facts. Update here and every page, schema
// block, sitemap and llms.txt picks it up on the next build.
export const SITE_URL = 'https://www.countrystonework.com'

const PLACE_ID = 'ChIJQSJCmoOqxokRTrqF9A0HJns'
const CID = '8873919227787770446'

export const business = {
  name: 'Country Stonework Inc',
  legalName: 'Country Stonework, Inc.',
  owner: 'George Newett',
  ownerFirst: 'George',
  ownerTitle: 'Owner & Master Stonemason',
  yearsExperience: 35,
  tagline: 'Master stonemasons for Bucks County homes.',
  slogan: 'Real stone. Real masons. No shortcuts.',
  phone: '(267) 246-3840',
  phoneHref: 'tel:+12672463840',
  smsHref: 'sms:+12672463840',
  // TODO: replace with George's email once confirmed. Form submissions go to
  // formEmail via FormSubmit; the first submission sends a one-time
  // "activate this form" email to that inbox.
  email: 'info@countrystonework.com',
  formEmail: 'info@countrystonework.com',
  hoursText: 'Open 7 days · 9 AM – 5 PM',
  hours: [{ days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'], opens: '09:00', closes: '17:00' }],
  address: { street: '4718 Township Line Rd', city: 'Pineville', state: 'PA', zip: '18946' },
  region: 'Bucks County, Montgomery County & western New Jersey',
  geo: { lat: 40.2941935, lng: -75.0075115 },
  googleRating: 5.0,
  googleReviewCount: 19,
  googlePlaceId: PLACE_ID,
  googleMapsUrl: `https://www.google.com/maps/place/?q=place_id:${PLACE_ID}`,
  googleCidUrl: `https://maps.google.com/?cid=${CID}`,
  googleReviewsUrl: `https://search.google.com/local/reviews?placeid=${PLACE_ID}`,
  googleWriteReviewUrl: `https://search.google.com/local/writereview?placeid=${PLACE_ID}`,
  linkedinUrl: 'https://www.linkedin.com/in/george-newett',
}

// Each area gets its own page at /service-areas/<slug>.
export const areas = [
  {
    slug: 'bucks-county-pa',
    name: 'Bucks County',
    state: 'PA',
    stateName: 'Pennsylvania',
    home: true,
    towns: ['Doylestown', 'New Hope', 'Newtown', 'Yardley', 'Buckingham', 'Solebury', 'Lahaska', 'Holicong', 'Pineville', 'Wrightstown', 'Washington Crossing', 'Furlong', 'Carversville', 'Lumberville', 'Point Pleasant', 'Erwinna', 'Upper Black Eddy', 'Ottsville', 'Plumsteadville', 'Chalfont', 'Warrington', 'Richboro', 'Langhorne', 'Perkasie'],
    intro: 'Bucks County is home. Our shop is in Pineville, in the middle of Wrightstown and Buckingham townships, and most of our work is within a half hour of it: fieldstone farmhouses in Solebury and Buckingham, river towns like New Hope and Lumberville, and historic districts in Doylestown, Newtown and Yardley.',
    detail: 'Bucks County has one of the largest collections of 18th and 19th century stone houses in the country, and they were built with local fieldstone and soft lime mortar. Repairs on these homes go well when the new stone and mortar match the old in color, texture and strength. That is the work George has done here for more than 35 years, often alongside the landscape architects and property managers who look after the county\'s historic properties.',
    landmarks: 'from the Delaware River towns up through Tinicum and down to Lower Makefield',
  },
  {
    slug: 'montgomery-county-pa',
    name: 'Montgomery County',
    state: 'PA',
    stateName: 'Pennsylvania',
    towns: ['Blue Bell', 'Ambler', 'Gwynedd Valley', 'Lower Gwynedd', 'Fort Washington', 'Huntingdon Valley', 'Lafayette Hill', 'Plymouth Meeting', 'Horsham', 'Hatboro', 'Lansdale', 'Skippack', 'Harleysville', 'Wyndmoor'],
    intro: 'We work across eastern and central Montgomery County, from Huntingdon Valley and Hatboro over to Blue Bell, Gwynedd and Skippack.',
    detail: 'Montco has its own share of older stone houses, Wissahickon schist walls and brick colonials, plus plenty of newer homes that want natural stone patios, walls and walkways. We bring the same hand-cut, matched-stone approach we use on Bucks County farmhouses.',
    landmarks: 'from the Bucks County line west toward Skippack and Harleysville',
  },
  {
    slug: 'hunterdon-county-nj',
    name: 'Hunterdon County',
    state: 'NJ',
    stateName: 'New Jersey',
    towns: ['Lambertville', 'Stockton', 'Sergeantsville', 'Frenchtown', 'Flemington', 'Ringoes', 'Milford', 'Rosemont', 'West Amwell', 'Delaware Township'],
    intro: 'Just across the river from New Hope, Hunterdon County shares the same building traditions as Bucks: stone farmhouses, bank barns and river-town brick.',
    detail: 'Lambertville, Stockton and the Delaware Township countryside are full of stone and brick homes that need careful repointing, chimney work and repairs that blend in. We cross the bridge for walls, patios, steps and restoration work throughout western Hunterdon.',
    landmarks: 'along the Delaware from Lambertville up to Frenchtown, and inland to Flemington',
  },
  {
    slug: 'mercer-county-nj',
    name: 'Mercer County',
    state: 'NJ',
    stateName: 'New Jersey',
    towns: ['Hopewell', 'Pennington', 'Titusville', 'Princeton', 'Lawrenceville', 'Ewing', 'Hopewell Township'],
    intro: 'From Washington Crossing we are minutes from Titusville, Pennington and Hopewell, and a short drive to Princeton and Lawrenceville.',
    detail: 'Northern Mercer County has historic stone and brick homes, estate properties and plenty of outdoor living projects. We build and restore stone walls, patios, walkways, steps, fireplaces and chimneys here with the same attention to matching stone and mortar.',
    landmarks: 'Hopewell Valley, Pennington, Princeton and Lawrenceville',
  },
]

export const areaBySlug = Object.fromEntries(areas.map(a => [a.slug, a]))
export const allTowns = areas.flatMap(a => a.towns.map(t => `${t}, ${a.state}`))

export const areaFaqs = a => [
  [`Do you serve all of ${a.name}, ${a.state}?`, `We work throughout ${a.name}, ${a.landmarks}, including ${a.towns.slice(0, 6).join(', ')}. Call ${business.phone} if you are not sure about your town.`],
  [`Do you restore historic stone houses in ${a.name}?`, `Yes. Historic stone and brick restoration, repointing with matched lime mortar, and repairs that blend with the original are a core part of our work in ${a.name}.`],
  [`How do I get a masonry estimate in ${a.towns[0]} or ${a.towns[1]}?`, `Call or text ${business.phone} or send the form on this page. George will set up a time to see the project in person.`],
]

