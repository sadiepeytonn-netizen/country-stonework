import { Link } from 'react-router-dom'
import PageHero from './PageHero.jsx'
import { guide } from '../data/content.js'
import { reviews } from '../data/reviews.js'
import { photos, Photo } from '../data/images.jsx'
import { Icon, Reveal } from '../components/ui.jsx'
import { ReviewCard, CtaBand } from '../components/sections.jsx'

const figs = { 'how-they-were-built': 'cottage', 'lime-mortar': 'repoint', 'how-repairs-should-be-done': 'texture', 'adding-on': 'doorway' }

export default function HistoricHomes() {
  const quotes = ['Joe M.', 'Andy Hamilton'].map(n => reviews.find(r => r.name === n)).filter(Boolean)
  return (
    <>
      <PageHero crumbs={[['Home', '/'], ['Historic Stone Homes', '/historic-stone-homes']]} eyebrow="Homeowner guide" photo={photos.barn}
        title={guide.title} lead={guide.description} />
      <section className="section">
        <div className="container guide">
          <nav className="guide__toc" aria-label="On this page">
            <p className="guide__toc-title">On this page</p>
            <ol>{guide.sections.map(s => <li key={s.id}><a href={`#${s.id}`}>{s.title}</a></li>)}</ol>
          </nav>
          <article className="prose guide__body">
            <p className="lead">Written by Country Stonework Inc, Bucks County stonemasons for more than 35 years. Updated {new Date(guide.published + 'T12:00:00').toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}.</p>
            {guide.sections.map((s, idx) => (
              <section key={s.id} id={s.id} className="guide__sec">
                <h2>{s.title}</h2>
                {s.text?.map((t, i) => <p key={i}>{t}</p>)}
                {s.tip && <p className="tip"><Icon name="clipboard" /> {s.tip}</p>}
                {s.list && <ul className="signs">{s.list.map(l => <li key={l}>{l}</li>)}</ul>}
                {s.steps && (
                  <ol className="process">
                    {s.steps.map(([t, d], i) => (
                      <Reveal as="li" key={t} delay={i * 60}><span>{i + 1}</span><div><h3>{t}</h3><p>{d}</p></div></Reveal>
                    ))}
                  </ol>
                )}
                {figs[s.id] && (
                  <figure className="detail__fig"><Photo p={photos[figs[s.id]]} w={1100} ratio={16 / 9} sizes="(max-width: 1000px) 100vw, 760px" /></figure>
                )}
                {idx === 2 && quotes[0] && <ReviewCard r={quotes[0]} big />}
              </section>
            ))}
            <h2>Talk to a stonemason who knows these houses</h2>
            <p>If you own an older stone or brick house in Bucks County, Montgomery County or nearby New Jersey and something on this list sounds familiar, call George. He will look at it and tell you honestly what it needs, and what it does not.</p>
            {quotes[1] && <ReviewCard r={quotes[1]} big />}
            <p>Related: <Link to="/services/historic-stone-restoration">Historic stone restoration</Link> · <Link to="/services/stone-repointing">Repointing &amp; mortar repair</Link> · <Link to="/services/structural-masonry-repairs">Structural repairs</Link> · <Link to="/services/chimney-repair">Chimney repair</Link></p>
          </article>
        </div>
      </section>
      <CtaBand title="Own an old stone house?" text="Call or text George for an honest look at what it needs." />
    </>
  )
}
