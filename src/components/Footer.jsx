import { Link } from 'react-router-dom'
import { services } from '../data/services.js'
import { business, areas } from '../data/business.js'
import { Logo, Icon, Stars } from './ui.jsx'

export default function Footer() {
  const a = business.address
  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div className="footer__brand">
          <Logo light />
          <p>Stone and brick masonry, historic restoration, walls, patios, steps, chimneys and fireplaces for Bucks County, Montgomery County and western New Jersey. {business.slogan}</p>
          <a className="footer__rating" href={business.googleReviewsUrl} target="_blank" rel="noopener">
            <Icon name="google" /> <Stars /> <strong>5.0</strong> · {business.googleReviewCount} Google reviews
          </a>
        </div>
        <div>
          <h3>Services</h3>
          <ul>{services.map(s => <li key={s.slug}><Link to={`/services/${s.slug}`}>{s.name}</Link></li>)}</ul>
        </div>
        <div>
          <h3>Company</h3>
          <ul>
            <li><Link to="/about">About George</Link></li>
            <li><Link to="/historic-stone-homes">Historic Stone Home Guide</Link></li>
            <li><Link to="/reviews">Reviews</Link></li>
            <li><Link to="/gallery">Project Gallery</Link></li>
            <li><Link to="/faq">FAQ</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
          <h3 className="mt">Service areas</h3>
          <ul>{areas.map(ar => <li key={ar.slug}><Link to={`/service-areas/${ar.slug}`}>{ar.name}, {ar.state}</Link></li>)}</ul>
        </div>
        <div>
          <h3>Contact</h3>
          <address>
            <a href={business.phoneHref}><Icon name="phone" /> {business.phone}</a>
            <a href={`mailto:${business.email}`}><Icon name="mail" /> {business.email}</a>
            <span><Icon name="clock" /> {business.hoursText}</span>
            <a href={business.googleCidUrl} target="_blank" rel="noopener"><Icon name="pin" /> {a.street}<br />{a.city}, {a.state} {a.zip}</a>
          </address>
          <h3 className="mt">Find us online</h3>
          <ul>
            <li><a href={business.googleCidUrl} target="_blank" rel="noopener">Google Business Profile</a></li>
            <li><a href={business.googleWriteReviewUrl} target="_blank" rel="noopener">Leave us a review</a></li>
          </ul>
        </div>
      </div>
      <div className="container footer__bottom">
        <span>© {new Date().getFullYear()} {business.legalName} All rights reserved.</span>
        <span>Some photos are representative stock images.</span>
      </div>
    </footer>
  )
}
