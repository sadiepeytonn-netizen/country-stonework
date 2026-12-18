// Real Country Stonework projects. Photos are George's own (from his phone and
// his Google Business Profile), color-corrected and cropped, nothing repainted.
// Add a photo: drop <name>.webp + <name>-sm.webp in public/images/gallery/ and add a line here.
export const beforeAfter = {
  title: 'Historic stone wall rebuild & repointing',
  text: 'A section of this old fieldstone wall had let go, leaving loose stone and crumbling mortar. George\'s crew took it down to sound masonry, rebuilt it stone by stone and repointed it with mortar matched to the house.',
  service: 'historic-stone-restoration',
  before: { src: 'before-stone-wall-repair', w: 1276, h: 1600, alt: 'Before: a collapsed section of an old fieldstone wall with loose stone and crumbling mortar' },
  after: { src: 'after-stone-wall-repair', w: 1200, h: 1600, alt: 'After: the rebuilt and repointed fieldstone wall, scaffolding still up' },
}

export const gallery = [
  { src: 'stone-arch-bridge-water-feature', w: 1600, h: 1035, title: 'Stone arch bridge & water feature', tag: 'Water features', service: 'outdoor-living', alt: 'Natural stone arch bridge over a pond with a stepped waterfall and stone retaining walls' },
  { src: 'flagstone-patio-stone-house', w: 1200, h: 1600, title: 'Flagstone patio at a fieldstone home', tag: 'Patios', service: 'patios', alt: 'Large irregular flagstone patio in blue and lilac stone with granite cobble planting beds beside a fieldstone house' },
  { src: 'chimney-repointing', w: 1279, h: 1600, title: 'Fieldstone chimney rebuild & repointing', tag: 'Chimneys', service: 'chimney-repair', alt: 'Fieldstone chimney freshly repointed with a heavy stone cap' },
  { src: 'bluestone-walkway', w: 1333, h: 1600, title: 'Bluestone walkway', tag: 'Walkways', service: 'walkways-and-steps', alt: 'Curving bluestone walkway of rectangular pattern stone leading along the side of a house' },
  { src: 'fieldstone-repointing-closeup', w: 1200, h: 1600, title: 'Repointing with matched mortar', tag: 'Repointing', service: 'stone-repointing', alt: 'Close-up of a sandstone wall with new raised mortar joints' },
  { src: 'flagstone-patio-installation', w: 1599, h: 1408, title: 'Flagstone patio, fitting the stone', tag: 'Patios', service: 'patios', alt: 'Irregular flagstone patio being laid, each stone fitted by hand' },
  { src: 'curved-stone-retaining-wall', w: 1600, h: 1200, title: 'Curved retaining wall with stone cap', tag: 'Walls', service: 'stone-walls', alt: 'Long curved masonry retaining wall with a cut stone cap along a driveway' },
  { src: 'stacked-stone-fireplace-mantel', w: 1200, h: 1600, title: 'Stacked stone fireplace & hearth', tag: 'Fireplaces', service: 'fireplaces', alt: 'Floor-to-ceiling stacked stone fireplace with a stone mantel shelf and raised hearth' },
  { src: 'fieldstone-chimney', w: 1200, h: 1600, title: 'Fieldstone chimney', tag: 'Chimneys', service: 'chimney-repair', alt: 'Tall tapered fieldstone chimney against a blue sky' },
  { src: 'natural-stone-garden-wall', w: 1200, h: 1600, title: 'Natural stone garden wall', tag: 'Walls', service: 'stone-walls', alt: 'Natural stone garden wall with a flat stone cap in front of a townhouse' },
  { src: 'stone-porch-pillar-build', w: 1200, h: 1600, title: 'Building a stone porch pillar', tag: 'Additions', service: 'stone-additions-and-veneer', alt: 'Two Country Stonework masons beside a stone porch pillar they are building' },
  { src: 'fieldstone-foundation-repointing', w: 1500, h: 1600, title: 'Repointing a fieldstone foundation', tag: 'Repointing', service: 'stone-repointing', alt: 'Fieldstone foundation wall partway through repointing with fresh mortar' },
  { src: 'fieldstone-wall-upright-coping', w: 1200, h: 1600, title: 'Fieldstone wall with upright coping', tag: 'Walls', service: 'stone-walls', alt: 'Fieldstone retaining wall topped with upright stones set on edge' },
  { src: 'stacked-stone-fireplace-progress', w: 1200, h: 1600, title: 'Stacked stone fireplace, in progress', tag: 'Fireplaces', service: 'fireplaces', alt: 'Stacked stone fireplace surround with a brick firebox under construction' },
]

export const galleryTags = ['All', ...Array.from(new Set(gallery.map(g => g.tag)))]
export const gsrc = (s, small = false) => `/images/gallery/${s}${small ? '-sm' : ''}.webp`
