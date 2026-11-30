import { Breadcrumbs } from '../components/ui.jsx'
import { src } from '../data/images.jsx'

export default function PageHero({ crumbs, eyebrow, title, lead, photo, children }) {
  return (
    <section className={`page-hero ${photo ? 'page-hero--photo' : ''}`}>
      {photo && <div className="page-hero__bg" aria-hidden="true"><img src={src(photo, 1600, 700)} alt="" width="1600" height="700" /></div>}
      <div className="container page-hero__inner">
        {crumbs && <Breadcrumbs items={crumbs} />}
        {eyebrow && <p className="eyebrow eyebrow--light">{eyebrow}</p>}
        <h1>{title}</h1>
        {lead && <p className="page-hero__lead">{lead}</p>}
        {children}
      </div>
    </section>
  )
}
