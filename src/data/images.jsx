// Stock photography (Unsplash license: free for commercial use, hotlinking from
// Unsplash's CDN is how they ask to be used). These are placeholders until
// George's own project photos are added: swap an `id` for a local file path
// like '/images/patio-solebury.webp' and the helpers below handle both.
// IMPORTANT: stock photos are never captioned as Country Stonework projects.
const U = 'https://images.unsplash.com/'

export const photos = {
  hero: { id: 'photo-1729881001108-93ceee132220', alt: 'Two-story fieldstone house with a low stone garden wall' },
  barn: { id: 'photo-1787094663920-5bd61272ea9f', alt: 'Historic bank barn with a fieldstone foundation on a grassy hill' },
  stoneBarn: { id: 'photo-1773074047166-32d1d0886e32', alt: 'Old stone barn with wooden doors' },
  cottage: { id: 'photo-1694094672701-4d9c4dd51c7e', alt: 'Old fieldstone building with a tin roof among trees' },
  wall: { id: 'photo-1764715084522-6664fcb1bcef', alt: 'Dry-laid stone wall against a clear blue sky' },
  gardenWall: { id: 'photo-1761637822987-282e320d7ee9', alt: 'Cut stone garden wall with hedges and autumn trees' },
  fieldWall: { id: 'photo-1780478243212-22537df4d319', alt: 'Rustic fieldstone wall with daffodils' },
  patio: { id: 'photo-1761637824276-a75efae3adcf', alt: 'Curved stone steps leading to a paved patio' },
  firePatio: { id: 'photo-1778869290979-6f09567a0eee', alt: 'Backyard stone patio with fire pit and chairs' },
  steps: { id: 'photo-1786646984398-184787e79b72', alt: 'Stone steps climbing beside a rustic stone wall' },
  fireplace: { id: 'photo-1787625380403-8c21fb2b3f8a', alt: 'Stone fireplace with a fire burning in a beamed room' },
  fireplace2: { id: 'photo-1696860740767-f4211c9209f4', alt: 'Floor-to-ceiling stone fireplace in a living room' },
  chimneys: { id: 'photo-1793448428710-c577364d2efb', alt: 'Brick chimney stack with clay chimney pots' },
  chimney: { id: 'photo-1790757895908-e82ce11dfebe', alt: 'Red brick chimney rising above tree branches' },
  brick: { id: 'photo-1672403397193-a017c5ad6314', alt: 'Close-up of red brick laid in a herringbone pattern' },
  repoint: { id: 'photo-1566474949309-1ecedbf7382e', alt: 'Close-up of a fieldstone wall with mortar joints' },
  texture: { id: 'photo-1654773385632-eed60e7a8fe6', alt: 'Stone wall built from many colors of natural stone' },
  doorway: { id: 'photo-1794085432879-a7bb126666f8', alt: 'Stone cottage doorway with a small porch' },
  gardenSteps: { id: 'photo-1659242484336-edb4f31b0d0c', alt: 'Natural stone staircase set into a rocky slope' },
}

export function src(p, w = 1200, h) {
  if (p.id.startsWith('/')) return p.id
  return `${U}${p.id}?auto=format&fit=crop&q=75&w=${w}${h ? `&h=${h}` : ''}`
}

export function srcSet(p, widths = [480, 800, 1200, 1600], ratio) {
  if (p.id.startsWith('/')) return undefined
  return widths.map(w => `${src(p, w, ratio ? Math.round(w / ratio) : undefined)} ${w}w`).join(', ')
}

export function Photo({ p, w = 1200, ratio, sizes = '(max-width: 900px) 100vw, 50vw', className = '', eager = false, alt }) {
  return (
    <img className={className} src={src(p, w, ratio ? Math.round(w / ratio) : undefined)} srcSet={srcSet(p, undefined, ratio)} sizes={sizes}
      alt={alt ?? p.alt} width={w} height={ratio ? Math.round(w / ratio) : Math.round(w * 0.66)}
      loading={eager ? 'eager' : 'lazy'} decoding="async" {...(eager ? { fetchpriority: 'high' } : {})} />
  )
}
