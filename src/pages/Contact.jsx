import PageHero from './PageHero.jsx'
import ContactForm from '../components/ContactForm.jsx'
import { business } from '../data/business.js'
import { Icon } from '../components/ui.jsx'

export default function Contact() {
  const a = business.address
  return (
    <>
      <PageHero crumbs={[['Home', '/'], ['Contact', '/contact']]} eyebrow="Get in touch" title="Request an estimate"
        lead="Tell us about your project. George will get back to you to set up a time to see it in person." />
      <section className="section">
        <div className="container contact-split__inner">
          <div className="card"><ContactForm source="Contact page" /></div>
          <div className="contact-info">
            <a href={business.phoneHref} className="contact-tile"><Icon name="phone" /><span><strong>Call</strong>{business.phone}</span></a>
            <a href={business.smsHref} className="contact-tile"><Icon name="sms" /><span><strong>Text</strong>{business.phone}</span></a>
            <a href={`mailto:${business.email}`} className="contact-tile"><Icon name="mail" /><span><strong>Email</strong>{business.email}</span></a>
            <div className="contact-tile"><Icon name="clock" /><span><strong>Hours</strong>{business.hoursText}</span></div>
            <a href={business.googleCidUrl} target="_blank" rel="noopener" className="contact-tile"><Icon name="pin" /><span><strong>Address</strong>{a.street}, {a.city}, {a.state} {a.zip}</span></a>
            <div className="map">
              <iframe title="Country Stonework Inc on Google Maps" loading="lazy" referrerPolicy="no-referrer-when-downgrade"
                src={`https://maps.google.com/maps?q=Country%20Stonework%20Inc%2C%20${encodeURIComponent(a.street)}%2C%20Pineville%2C%20PA&z=11&output=embed`} />
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
