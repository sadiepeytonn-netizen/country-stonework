import { Link } from 'react-router-dom'
import { business } from '../data/business.js'
import { generalFaqs } from '../data/content.js'
import { reviews } from '../data/reviews.js'
import { photos, Photo, src } from '../data/images.jsx'
import ContactForm from '../components/ContactForm.jsx'
import { ServiceGrid, ReviewsSection, TrustRow, AreaChips } from '../components/sections.jsx'
import { Icon, Reveal, Stars, CallButton, Faq } from '../components/ui.jsx'

const steps = [
  ['Call or send a request', 'Tell us what you have in mind. Photos help but are not required.'],
  ['George visits the property', 'He looks at the stone, the structure and the site, and talks through options.'],
  ['Clear written proposal', 'Scope and price in writing, with an honest heads-up on anything old work might hide.'],
  ['Built by hand, cleaned up daily', 'Stone cut and fitted to match, mortar mixed for the house, site left neat.'],
]

export default function Home() {
  const jay = reviews.find(r => r.name === 'Jay Rowan')
  return (
    <>
      <section className="hero">
        <div className="hero__bg" aria-hidden="true">
          <img src={src(photos.hero, 1920)} srcSet={`${src(photos.hero, 900)} 900w, ${src(photos.hero, 1400)} 1400w, ${src(photos.hero, 1920)} 1920w`}
            sizes="100vw" alt="" width="1920" height="1280" fetchpriority="high" />
        </div>
        <div className="container hero__inner">
          <div className="hero__copy">
            <p className="hero__kicker">Bucks County, PA · Master stonemasons for {business.yearsExperience}+ years</p>
            <h1>Stonework built to outlast <em>the next 200 years.</em></h1>
            <p className="hero__lead">
              Historic stone restoration, repointing, stone walls, patios, steps, chimneys and fireplaces for homes across
              Bucks and Montgomery counties and western New Jersey. Every stone cut and fitted by hand, every repair matched to the original.
            </p>
            <div className="hero__btns">
              <CallButton className="btn btn--accent btn--lg" label={`Call ${business.phone}`} />
              <Link to="/contact" className="btn btn--outline-light btn--lg">Request an estimate</Link>
            </div>
            <a className="hero__rating" href={business.googleReviewsUrl} target="_blank" rel="noopener">
              <Icon name="google" /> <Stars /> <strong>5.0</strong> · {business.googleReviewCount} Google reviews
            </a>
          </div>
        </div>
      </section>

      <div className="container trust-wrap"><TrustRow /></div>

      <section className="section split" aria-labelledby="intro-title">
        <div className="container split__inner">
          <Reveal className="split__copy">
            <p className="eyebrow">Country Stonework Inc</p>
            <h2 id="intro-title" className="section__title">Real stone. Real masons. No shortcuts.</h2>
            <p className="lead">Country Stonework is a small, owner-run masonry company in Pineville, Bucks County. Owner George Newett has worked as a stonemason for more than 35 years, and he is on the job with his crew.</p>
            <p>We are the people Bucks County landscape architects and property managers call for historic stone houses, and the people homeowners call when other contractors say a job is too hard. Customers describe the finished work the same way: you cannot tell where the old stone ends and the new begins.</p>
            <ul className="checks">
              <li><Icon name="check" /> Stone hand-cut and fitted, never pre-cut kits</li>
              <li><Icon name="check" /> Mortar matched in color, texture and strength</li>
              <li><Icon name="check" /> Experienced with homes built in the 1700s and 1800s</li>
              <li><Icon name="check" /> Neat job sites, cleaned up when we leave</li>
            </ul>
            <Link to="/about" className="btn btn--dark">About George</Link>
          </Reveal>
          <Reveal className="split__media" delay={100}>
            <Photo p={photos.repoint} w={900} ratio={4 / 5} sizes="(max-width: 900px) 100vw, 45vw" />
          </Reveal>
        </div>
      </section>

      <section className="section section--stone" aria-labelledby="svc-title">
        <div className="container">
          <div className="section__head">
            <p className="eyebrow">What we build &amp; restore</p>
            <h2 id="svc-title" className="section__title">Stone, brick &amp; masonry services</h2>
            <p className="section__lead">From repointing a 250-year-old farmhouse to building a hand-cut bluestone patio, every job gets the same care.</p>
          </div>
          <ServiceGrid />
        </div>
      </section>

      <section className="feature" aria-labelledby="hist-title">
        <div className="feature__bg" aria-hidden="true"><img src={src(photos.barn, 1600)} alt="" width="1600" height="1067" loading="lazy" /></div>
        <div className="container feature__inner">
          <Reveal className="feature__copy">
            <p className="eyebrow eyebrow--light">Historic stone homes</p>
            <h2 id="hist-title">Old houses need a mason who knows how they were built.</h2>
            <p>Bucks County's fieldstone farmhouses were laid in soft lime mortar, with local stone, by hand. Repair them with hard cement and mismatched stone and you cause more damage than you fix. We restore them the way they were built.</p>
            <div className="hero__btns">
              <Link to="/historic-stone-homes" className="btn btn--accent">Read our historic home guide</Link>
              <Link to="/services/historic-stone-restoration" className="btn btn--outline-light">Restoration services</Link>
            </div>
          </Reveal>
          {jay && (
            <Reveal as="figure" className="feature__quote" delay={120}>
              <Stars />
              <blockquote>“George and his crew have done extensive high quality work on our 1764 fieldstone farmhouse… He added a porch to the house and seamlessly blended new stone with old.”</blockquote>
              <figcaption>— {jay.name}, Google review</figcaption>
            </Reveal>
          )}
        </div>
      </section>

      <section className="section" aria-labelledby="process-title">
        <div className="container">
          <div className="section__head section__head--center">
            <p className="eyebrow">How it works</p>
            <h2 id="process-title" className="section__title">Simple, honest, owner-run</h2>
          </div>
          <ol className="steps">
            {steps.map(([t, d], i) => (
              <Reveal as="li" key={t} delay={i * 80}><span className="steps__n">{i + 1}</span><h3>{t}</h3><p>{d}</p></Reveal>
            ))}
          </ol>
        </div>
      </section>

      <ReviewsSection />

      <section className="section" aria-labelledby="areas-title">
        <div className="container areas-teaser">
          <div>
            <p className="eyebrow">Where we work</p>
            <h2 id="areas-title" className="section__title">Bucks County and both sides of the Delaware</h2>
            <p className="section__lead">Based in Pineville, we work throughout Bucks and Montgomery counties in Pennsylvania and across the river in Hunterdon and Mercer counties, New Jersey.</p>
            <Link to="/service-areas" className="btn btn--ghost">See all towns we serve</Link>
          </div>
          <AreaChips />
        </div>
      </section>

      <section className="section section--stone">
        <div className="container narrow"><Faq items={generalFaqs.slice(0, 6)} title="Common questions" /></div>
      </section>

      <section className="section contact-split" aria-labelledby="home-contact">
        <div className="container contact-split__inner">
          <div>
            <p className="eyebrow">Get started</p>
            <h2 id="home-contact" className="section__title">Tell us about your project</h2>
            <p className="section__lead">Send a few details and George will get back to you to set up a time to look at it.</p>
            <ul className="contact-lines">
              <li><a href={business.phoneHref}><Icon name="phone" /> {business.phone}</a></li>
              <li><a href={business.smsHref}><Icon name="sms" /> Text us</a></li>
              <li><Icon name="clock" /> {business.hoursText}</li>
              <li><Icon name="pin" /> Pineville, Bucks County, PA</li>
            </ul>
          </div>
          <div className="card"><ContactForm source="Home page" /></div>
        </div>
      </section>
    </>
  )
}
