import { Link } from 'react-router-dom'
import { services } from '../data/services.js'
import { reviews } from '../data/reviews.js'
import { business, areas } from '../data/business.js'
import { photos, Photo } from '../data/images.jsx'
import { Icon, Reveal, Stars, CallButton, Mark } from './ui.jsx'

export function ServiceGrid({ items = services, headingLevel = 'h3' }) {
  const H = headingLevel
  return (
    <div className="svc-grid">
      {items.map((s, i) => (
        <Reveal key={s.slug} delay={(i % 3) * 70}>
          <Link to={`/services/${s.slug}`} className="svc-card">
            <span className="svc-card__img"><Photo p={photos[s.photo]} w={640} ratio={16 / 10} sizes="(max-width: 700px) 100vw, 33vw" alt="" /></span>
            <span className="svc-card__body">
              <span className="svc-card__icon"><Icon name={s.icon} /></span>
              <H>{s.name}</H>
              <p>{s.short}</p>
              <span className="svc-card__more">Learn more <Icon name="arrow" /></span>
            </span>
          </Link>
        </Reveal>
      ))}
    </div>
  )
}

const fmtDate = d => new Date(d + 'T12:00:00').toLocaleDateString('en-US', { month: 'long', year: 'numeric' })

export function ReviewCard({ r, big = false }) {
  return (
    <figure className={`review ${big ? 'review--big' : ''}`}>
      <div className="review__top"><Stars n={r.rating} /><Icon name="google" className="review__g" /></div>
      <blockquote>{r.text}</blockquote>
      <figcaption>
        <span className="review__avatar" aria-hidden="true">{r.name[0]}</span>
        <span><strong>{r.name}</strong><small>{r.role ? `${r.role} · ` : ''}Google review · {fmtDate(r.date)}</small></span>
      </figcaption>
    </figure>
  )
}

export function ReviewsSection({ limit = 6, title = 'What homeowners are saying' }) {
  const picks = reviews.filter(r => r.featured).slice(0, limit)
  return (
    <section className="section section--stone" aria-labelledby="reviews-title">
      <div className="container">
        <div className="section__head">
          <p className="eyebrow">Reviews</p>
          <h2 id="reviews-title" className="section__title">{title}</h2>
          <a className="rating-pill" href={business.googleReviewsUrl} target="_blank" rel="noopener">
            <Icon name="google" /> <Stars /> <strong>5.0</strong> from {business.googleReviewCount} Google reviews
          </a>
        </div>
        <div className="reviews-grid">
          {picks.map((r, i) => <Reveal key={r.name} delay={(i % 3) * 80}><ReviewCard r={r} /></Reveal>)}
        </div>
        <div className="center-row">
          <Link to="/reviews" className="btn btn--dark">Read all {business.googleReviewCount} reviews</Link>
          <a href={business.googleWriteReviewUrl} target="_blank" rel="noopener" className="btn btn--ghost">Leave a Google review</a>
        </div>
      </div>
    </section>
  )
}

export function CtaBand({ title = 'Have a stone or masonry project?', text = 'Call or text George, or send a quick request with a few photos and he will get back to you.' }) {
  return (
    <section className="cta-band">
      <div className="container cta-band__inner">
        <Mark className="cta-band__mark" />
        <div>
          <h2>{title}</h2>
          <p>{text}</p>
        </div>
        <div className="cta-band__btns">
          <CallButton className="btn btn--accent btn--lg" />
          <Link to="/contact" className="btn btn--outline-light btn--lg">Request an estimate</Link>
        </div>
      </div>
    </section>
  )
}

export function TrustRow() {
  const items = [
    ['award', `${business.yearsExperience}+ years`, 'Master stonemason'],
    ['hand', 'Hand-cut stone', 'No shortcuts, no pre-cut kits'],
    ['house', 'Historic specialists', 'Homes back to the 1700s'],
    ['star', '5.0 on Google', `${business.googleReviewCount} five-star reviews`],
  ]
  return (
    <div className="trust">
      {items.map(([icon, t, s]) => (
        <div key={t} className="trust__item">
          <Icon name={icon} />
          <span><strong>{t}</strong><small>{s}</small></span>
        </div>
      ))}
    </div>
  )
}

export function AreaChips() {
  return (
    <div className="area-chips">
      {areas.map(a => (
        <Link key={a.slug} to={`/service-areas/${a.slug}`} className="area-chip">
          <Icon name="pin" />
          <span><strong>{a.name}, {a.state}</strong><small>{a.towns.slice(0, 4).join(' · ')}</small></span>
          <Icon name="arrow" />
        </Link>
      ))}
    </div>
  )
}
