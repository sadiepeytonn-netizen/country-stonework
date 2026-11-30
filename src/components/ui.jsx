import { Link } from 'react-router-dom'
import { useEffect, useRef } from 'react'
import { business } from '../data/business.js'

/* ---------- Logo: keystone arch mark + wordmark ---------- */
const ARCH = [
  'M26.0 60.0L10.0 60.0A40 40 0 0 1 13.6 43.3L28.2 50.0A24 24 0 0 0 26.0 60.0Z',
  'M28.6 49.2L14.3 42.0A40 40 0 0 1 24.5 29.2L34.7 41.5A24 24 0 0 0 28.6 49.2Z',
  'M35.4 41.0L25.7 28.3A40 40 0 0 1 40.4 21.2L44.2 36.7A24 24 0 0 0 35.4 41.0Z',
  'M55.8 36.7L59.6 21.2A40 40 0 0 1 74.3 28.3L64.6 41.0A24 24 0 0 0 55.8 36.7Z',
  'M65.3 41.5L75.5 29.2A40 40 0 0 1 85.7 42.0L71.4 49.2A24 24 0 0 0 65.3 41.5Z',
  'M71.8 50.0L86.4 43.3A40 40 0 0 1 90.0 60.0L74.0 60.0A24 24 0 0 0 71.8 50.0Z',
]
const KEY = 'M45.1 36.5L40.8 15.9A45 45 0 0 1 59.2 15.9L54.9 36.5A24 24 0 0 0 45.1 36.5Z'

export function Mark({ className = '' }) {
  return (
    <svg className={`mark ${className}`} viewBox="6 12 88 74" aria-hidden="true">
      {ARCH.map(d => <path key={d} d={d} className="mark__stone" />)}
      <path d={KEY} className="mark__key" />
      <rect x="10" y="62" width="16" height="9" rx="1" className="mark__stone" />
      <rect x="10" y="73" width="16" height="10" rx="1" className="mark__stone" />
      <rect x="74" y="62" width="16" height="9" rx="1" className="mark__stone" />
      <rect x="74" y="73" width="16" height="10" rx="1" className="mark__stone" />
    </svg>
  )
}

export function Logo({ light = false }) {
  return (
    <span className={`logo ${light ? 'logo--light' : ''}`}>
      <Mark />
      <span className="logo__text">
        <span className="logo__name">Country Stonework</span>
        <span className="logo__sub">Inc · Master Stonemasons</span>
      </span>
    </span>
  )
}

export function Stars({ n = 5 }) {
  return <span className="stars" aria-label={`${n} out of 5 stars`}>{'★'.repeat(n)}</span>
}

/* ---------- Reveal-on-scroll. Content is visible without JS (SEO-safe). ---------- */
export function Reveal({ as: Tag = 'div', className = '', delay = 0, children, ...rest }) {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { el.classList.add('in'); io.disconnect() }
    }, { rootMargin: '0px 0px -8% 0px' })
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return <Tag ref={ref} className={`reveal ${className}`} style={{ transitionDelay: `${delay}ms` }} {...rest}>{children}</Tag>
}

export function CallButton({ className = 'btn btn--accent', label }) {
  return (
    <a href={business.phoneHref} className={className}>
      <Icon name="phone" /> {label || business.phone}
    </a>
  )
}

export function Breadcrumbs({ items }) {
  return (
    <nav className="crumbs" aria-label="Breadcrumb">
      <ol>
        {items.map(([name, to], i) => (
          <li key={to}>{i < items.length - 1 ? <Link to={to}>{name}</Link> : <span aria-current="page">{name}</span>}</li>
        ))}
      </ol>
    </nav>
  )
}

export function Faq({ items, title = 'Frequently asked questions', id = 'faq-title' }) {
  return (
    <section className="faq" aria-labelledby={id}>
      <h2 id={id}>{title}</h2>
      {items.map(([q, a]) => (
        <details key={q} className="faq__item">
          <summary><h3>{q}</h3><span className="faq__plus" aria-hidden="true" /></summary>
          <p>{a}</p>
        </details>
      ))}
    </section>
  )
}

/* ---------- Icon set (inline SVG, no external requests) ---------- */
const paths = {
  phone: 'M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1z',
  sms: 'M4 4h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H8l-4 4V6a2 2 0 0 1 2-2zm3 6h2m3 0h2m3 0h0',
  clock: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 7v5l3 2',
  pin: 'M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z',
  mail: 'M3 5h18v14H3zM3 6l9 7 9-7',
  check: 'M5 12.5l4.5 4.5L19 7.5',
  arrow: 'M5 12h14M13 6l6 6-6 6',
  chevron: 'M6 9l6 6 6-6',
  close: 'M6 6l12 12M18 6L6 18',
  menu: 'M4 7h16M4 12h16M4 17h16',
  google: 'M21.6 12.2c0-.7-.1-1.4-.2-2H12v3.8h5.4a4.6 4.6 0 0 1-2 3v2.5h3.2c1.9-1.7 3-4.3 3-7.3zM12 22c2.7 0 5-.9 6.6-2.4l-3.2-2.5c-.9.6-2 1-3.4 1-2.6 0-4.8-1.8-5.6-4.1H3.1v2.6A10 10 0 0 0 12 22zM6.4 14a6 6 0 0 1 0-3.9V7.5H3.1a10 10 0 0 0 0 9zM12 5.9c1.5 0 2.8.5 3.8 1.5l2.9-2.9A10 10 0 0 0 3.1 7.5l3.3 2.6C7.2 7.7 9.4 5.9 12 5.9z',
  shield: 'M12 2l8 3v6c0 5-3.4 9.4-8 11-4.6-1.6-8-6-8-11V5z',
  star: 'M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z',
  clipboard: 'M9 4h6v3H9zM7 5H5v16h14V5h-2M8 12l2.5 2.5L16 9',
  house: 'M3 11l9-7 9 7M5 9.5V20h14V9.5M5 14h4M15 14h4M5 17h14M9 20v-5h6v5',
  trowel: 'M14 4l6 6-8 3-1-1zM11 12l-6 6M4 21l2-2',
  wall: 'M3 5h18v14H3zM3 9.7h18M3 14.3h18M9 5v4.7M15 5v4.7M6 9.7v4.6M12 9.7v4.6M18 9.7v4.6M9 14.3V19M15 14.3V19',
  patio: 'M3 6h7v5H3zM12 6h9v5h-9zM3 13h10v5H3zM15 13h6v5h-6z',
  steps: 'M3 20h18M3 20v-4h5v-4h5V8h5V4h3',
  chimney: 'M3 20l9-8 9 8M14 10V5h4v8.5M13 3h6',
  fire: 'M12 21c-4 0-6.5-2.6-6.5-6.3 0-3.5 2.6-5.4 3.8-8.7.6 2 1.8 3.1 2.6 3.4.2-2.4 1.3-4.7 3.1-6.4 0 4 4.5 6.3 4.5 11.7 0 3.7-3.5 6.3-7.5 6.3zM12 21c-1.7 0-3-1.2-3-3 0-1.9 1.6-2.8 2.2-4.5 1 1.5 3.8 2.5 3.8 4.5 0 1.8-1.3 3-3 3z',
  brick: 'M3 6h18v12H3zM3 10h18M3 14h18M12 6v4M7.5 10v4M16.5 10v4M12 14v4',
  beam: 'M4 20V9M20 20V9M2 6h20v3H2zM8 6V4h8v2',
  layers: 'M12 3l9 5-9 5-9-5zM3 13l9 5 9-5M3 17.5l9 4.5 9-4.5',
  water: 'M12 3c3.5 4.5 6 7.6 6 10.8a6 6 0 0 1-12 0C6 10.6 8.5 7.5 12 3zM9 14.5a3 3 0 0 0 3 3',
  slab: 'M3 15l9-5 9 5-9 5zM3 15v3l9 5 9-5v-3',
  award: 'M12 3a6 6 0 1 0 0 12 6 6 0 0 0 0-12zM8.5 13.5L7 21l5-2.5 5 2.5-1.5-7.5',
  hand: 'M7 11V6a1.5 1.5 0 0 1 3 0v4M10 10V4.5a1.5 1.5 0 0 1 3 0V10M13 10V5.5a1.5 1.5 0 0 1 3 0V11M16 11V8a1.5 1.5 0 0 1 3 0v6a7 7 0 0 1-7 7h-.5a6.5 6.5 0 0 1-5.3-2.8L3.5 14.5a1.5 1.5 0 0 1 2.4-1.8L7 14',
  ruler: 'M3 17L17 3l4 4L7 21zM7 13l2 2M10 10l2 2M13 7l2 2',
}
export function Icon({ name, className = '' }) {
  const filled = ['phone', 'pin', 'google', 'star'].includes(name)
  return (
    <svg className={`icon ${className}`} viewBox="0 0 24 24" aria-hidden="true"
      fill={filled ? 'currentColor' : 'none'} stroke={filled ? 'none' : 'currentColor'}
      strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d={paths[name]} />
    </svg>
  )
}
