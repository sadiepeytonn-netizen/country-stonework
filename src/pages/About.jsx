import { Link } from 'react-router-dom'
import PageHero from './PageHero.jsx'
import { business } from '../data/business.js'
import { photos, Photo } from '../data/images.jsx'
import { Icon, Reveal } from '../components/ui.jsx'
import { ReviewsSection, CtaBand } from '../components/sections.jsx'

export default function About() {
  return (
    <>
      <PageHero crumbs={[['Home', '/'], ['About', '/about']]} eyebrow="About us" photo={photos.fieldWall}
        title="A master stonemason, not a sales team."
        lead={`Country Stonework Inc is owned and run by George Newett, a Bucks County stonemason with more than ${business.yearsExperience} years in the trade.`} />
      <section className="section split">
        <div className="container split__inner">
          <Reveal className="split__copy prose">
            <h2>Meet George Newett</h2>
            <p>George has worked in masonry of all types for more than 35 years: stone, brick, concrete, chimney repairs and much more. Fellow contractors call him one of the last real stone masons around, and customers know him as the owner who shows up, prices the job himself and stays involved until it is done.</p>
            <p>Country Stonework is based in Pineville, Bucks County, right in the middle of some of the oldest stone houses in the country. Over the years George and his crew have restored 18th and 19th century fieldstone farmhouses, built hand-cut stone exteriors on large custom homes, and taken on the repairs other contractors turned down.</p>
            <p>The approach has not changed: find the right stone, cut and fit it by hand, match the mortar to the house, and leave the property cleaner than we found it.</p>
          </Reveal>
          <Reveal className="split__media" delay={100}>
            <Photo p={photos.wall} w={900} ratio={4 / 5} sizes="(max-width: 900px) 100vw, 45vw" />
          </Reveal>
        </div>
      </section>
      <section className="section section--stone">
        <div className="container values">
          {[
            ['hand', 'Craft first', 'Every stone hand-cut and fitted. No pre-cut kits, no shortcuts, even on the biggest homes.'],
            ['house', 'Respect for old houses', 'Lime mortar, matching stone and original techniques on historic homes.'],
            ['clipboard', 'Straight communication', 'Customers mention how quickly and clearly George communicates, from first call to final walkthrough.'],
            ['shield', 'Clean, careful work', 'Neat job sites, protected landscaping and a full clean-up when we are done.'],
          ].map(([i, t, d]) => (
            <Reveal key={t} className="value"><Icon name={i} /><h3>{t}</h3><p>{d}</p></Reveal>
          ))}
        </div>
      </section>
      <section className="section">
        <div className="container narrow prose">
          <h2>Who we work with</h2>
          <ul>
            <li><strong>Homeowners</strong> with historic stone and brick houses, and newer homes that want real stone</li>
            <li><strong>Landscape architects</strong> who need a mason they trust on historic properties</li>
            <li><strong>Custom home builders</strong> for hand-cut stone exteriors and patios</li>
            <li><strong>Property managers</strong> for brick replacement, pointing, walkway repairs and wall rebuilds</li>
          </ul>
          <p>Ready to talk about a project? <Link to="/contact">Send a request</Link> or call <a href={business.phoneHref}>{business.phone}</a>.</p>
        </div>
      </section>
      <ReviewsSection limit={3} title="What customers say about George" />
      <CtaBand />
    </>
  )
}
