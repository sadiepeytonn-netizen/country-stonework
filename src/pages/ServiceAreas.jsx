import { Link } from 'react-router-dom'
import PageHero from './PageHero.jsx'
import { areas, business } from '../data/business.js'
import { services } from '../data/services.js'
import { photos } from '../data/images.jsx'
import { Icon, Reveal } from '../components/ui.jsx'
import { CtaBand } from '../components/sections.jsx'

export default function ServiceAreas() {
  return (
    <>
      <PageHero crumbs={[['Home', '/'], ['Service Areas', '/service-areas']]} eyebrow="Where we work" photo={photos.fieldWall}
        title="Masonry service areas"
        lead="From our shop in Pineville, Bucks County, we serve Bucks and Montgomery counties in Pennsylvania and Hunterdon and Mercer counties in New Jersey." />
      <section className="section">
        <div className="container">
          <div className="area-grid">
            {areas.map((a, i) => (
              <Reveal key={a.slug} delay={(i % 2) * 60}>
                <Link to={`/service-areas/${a.slug}`} className="area-card">
                  <h2><Icon name="pin" /> {a.name}, {a.state}</h2>
                  <p>{a.towns.join(', ')} and surrounding areas.</p>
                  <span className="link-arrow">Stonework in {a.name} <Icon name="arrow" /></span>
                </Link>
              </Reveal>
            ))}
          </div>
          <div className="prose narrow mt-lg">
            <h2>Don't see your town?</h2>
            <p>If you are near any of these communities there is a good chance we can help, especially for historic restoration and larger stone projects. Call or text <a href={business.phoneHref}>{business.phone}</a> and ask.</p>
            <h2>Services available throughout our area</h2>
            <ul className="inline-links">
              {services.map(s => <li key={s.slug}><Link to={`/services/${s.slug}`}>{s.name}</Link></li>)}
            </ul>
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  )
}
