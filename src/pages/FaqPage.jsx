import { Link } from 'react-router-dom'
import PageHero from './PageHero.jsx'
import { generalFaqs } from '../data/content.js'
import { services } from '../data/services.js'
import { Faq } from '../components/ui.jsx'
import { CtaBand } from '../components/sections.jsx'

export default function FaqPage() {
  return (
    <>
      <PageHero crumbs={[['Home', '/'], ['FAQ', '/faq']]} eyebrow="Answers" title="Stone & masonry questions, answered"
        lead="Straight answers to the questions homeowners in Bucks County and nearby New Jersey ask us most." />
      <section className="section">
        <div className="container narrow">
          <Faq items={generalFaqs} title="About Country Stonework" id="faq-general" />
          {services.map(s => (
            <div key={s.slug}>
              <Faq items={s.faqs} title={s.name} id={`faq-${s.slug}`} />
              <p className="muted"><Link to={`/services/${s.slug}`}>More about {s.name.toLowerCase()} →</Link></p>
            </div>
          ))}
        </div>
      </section>
      <CtaBand title="Still have a question?" text="Call or text George. He is happy to explain." />
    </>
  )
}
