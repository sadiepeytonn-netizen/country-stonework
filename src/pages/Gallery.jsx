import { useEffect, useState, useCallback } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import PageHero from './PageHero.jsx'
import { beforeAfter, gallery, galleryTags, gsrc } from '../data/gallery.js'
import { serviceBySlug } from '../data/services.js'
import { Icon, Reveal } from '../components/ui.jsx'
import { CtaBand } from '../components/sections.jsx'

const Img = ({ p, small = true, className = '', eager = false }) => (
  <img src={gsrc(p.src, small)} srcSet={`${gsrc(p.src, true)} 700w, ${gsrc(p.src)} 1600w`}
    sizes="(max-width: 700px) 100vw, 50vw" width={p.w} height={p.h} alt={p.alt}
    loading={eager ? 'eager' : 'lazy'} decoding="async" className={className} />
)

export default function Gallery() {
  const [tag, setTag] = useState('All')
  const [open, setOpen] = useState(null) // index into `shown`
  const shown = tag === 'All' ? gallery : gallery.filter(g => g.tag === tag)
  const ba = beforeAfter

  const step = useCallback(d => setOpen(i => (i === null ? i : (i + d + shown.length) % shown.length)), [shown.length])
  useEffect(() => {
    if (open === null) return
    const onKey = e => { if (e.key === 'Escape') setOpen(null); if (e.key === 'ArrowRight') step(1); if (e.key === 'ArrowLeft') step(-1) }
    window.addEventListener('keydown', onKey); document.body.style.overflow = 'hidden'
    return () => { window.removeEventListener('keydown', onKey); document.body.style.overflow = '' }
  }, [open, step])

  const cur = open !== null ? shown[open] : null
  return (
    <>
      <PageHero crumbs={[['Home', '/'], ['Gallery', '/gallery']]} eyebrow="Our work"
        title="Project gallery"
        lead="Real Country Stonework projects across Bucks County and nearby: stone walls, patios, chimneys, walkways, water features and historic restoration. Every photo here is George's own work." />

      <section className="section">
        <div className="container">
          <div className="section__head">
            <p className="eyebrow">Before &amp; after</p>
            <h2 className="section__title">{ba.title}</h2>
            <p className="section__lead">{ba.text}</p>
          </div>
          <div className="ba">
            {[['Before', ba.before], ['After', ba.after]].map(([label, p], i) => (
              <Reveal as="figure" key={label} className="ba__fig" delay={i * 120}>
                <span className={`ba__label ${i ? 'ba__label--after' : ''}`}>{label}</span>
                <Img p={p} small={false} eager />
              </Reveal>
            ))}
          </div>
          <p className="ba__more"><Link to={`/services/${ba.service}`} className="link-arrow">More about historic stone restoration <Icon name="arrow" /></Link></p>
        </div>
      </section>

      <section className="section section--stone">
        <div className="container">
          <div className="section__head">
            <p className="eyebrow">Recent projects</p>
            <h2 className="section__title">More of our work</h2>
          </div>
          <div className="gfilter" role="tablist" aria-label="Filter projects">
            {galleryTags.map(t => (
              <button key={t} role="tab" aria-selected={tag === t} className={tag === t ? 'is-on' : ''} onClick={() => setTag(t)}>{t}</button>
            ))}
          </div>
          <div className="ggrid">
            {shown.map((p, i) => (
              <Reveal key={p.src} delay={(i % 3) * 70} className="gitem">
                <button className="gitem__btn" onClick={() => setOpen(i)} aria-label={`View larger: ${p.title}`}>
                  <Img p={p} />
                  <span className="gitem__cap"><strong>{p.title}</strong><small>{p.tag}</small></span>
                </button>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <AnimatePresence>
        {cur && (
          <motion.div className="lightbox" role="dialog" aria-modal="true" aria-label={cur.title}
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(null)}>
            <button className="lightbox__close" aria-label="Close" onClick={() => setOpen(null)}><Icon name="close" /></button>
            {shown.length > 1 && <button className="lightbox__nav lightbox__nav--prev" aria-label="Previous photo" onClick={e => { e.stopPropagation(); step(-1) }}><Icon name="arrow" /></button>}
            <motion.figure key={cur.src} initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.2 }} onClick={e => e.stopPropagation()}>
              <img src={gsrc(cur.src)} alt={cur.alt} width={cur.w} height={cur.h} />
              <figcaption>
                <strong>{cur.title}</strong>
                {serviceBySlug[cur.service] && <Link to={`/services/${cur.service}`} onClick={() => setOpen(null)}>{serviceBySlug[cur.service].name} <Icon name="arrow" /></Link>}
              </figcaption>
            </motion.figure>
            {shown.length > 1 && <button className="lightbox__nav" aria-label="Next photo" onClick={e => { e.stopPropagation(); step(1) }}><Icon name="arrow" /></button>}
          </motion.div>
        )}
      </AnimatePresence>

      <CtaBand title="Want work like this on your property?" />
    </>
  )
}
