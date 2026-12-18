import { Link, NavLink, useLocation } from 'react-router-dom'
import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { services } from '../data/services.js'
import { business, areas } from '../data/business.js'
import { Logo, Icon } from './ui.jsx'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [dd, setDd] = useState(null)               // 'services' | 'areas' | null
  const [mobileSub, setMobileSub] = useState(null)
  const [scrolled, setScrolled] = useState(false)
  const closeTimer = useRef()
  const { pathname } = useLocation()

  useEffect(() => { setOpen(false); setDd(null); setMobileSub(null) }, [pathname])
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll(); window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  useEffect(() => { document.body.style.overflow = open ? 'hidden' : '' }, [open])

  const enter = k => () => { clearTimeout(closeTimer.current); setDd(k) }
  const leave = () => { closeTimer.current = setTimeout(() => setDd(null), 140) }
  const ddProps = k => ({
    onMouseEnter: enter(k), onMouseLeave: leave, onFocus: enter(k),
    onBlur: e => { if (!e.currentTarget.contains(e.relatedTarget)) leave() },
  })

  return (
    <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="topbar">
        <div className="container topbar__inner">
          <span><Icon name="pin" /> Pineville, Bucks County · Serving PA &amp; NJ</span>
          <span className="topbar__mid"><Icon name="clock" /> {business.hoursText}</span>
          <a href={business.googleReviewsUrl} target="_blank" rel="noopener" className="topbar__right">
            <span className="stars">★★★★★</span> 5.0 on Google ({business.googleReviewCount})
          </a>
        </div>
      </div>
      <nav className="nav" aria-label="Main">
        <div className="container nav__inner">
          <Link to="/" className="nav__brand" aria-label="Country Stonework Inc home"><Logo /></Link>

          <ul className="nav__links">
            <li className="has-dd" {...ddProps('services')}>
              <NavLink to="/services" aria-haspopup="true" aria-expanded={dd === 'services'}>
                Services <Icon name="chevron" className="dd-chev" />
              </NavLink>
              <AnimatePresence>
                {dd === 'services' && (
                  <motion.div className="dropdown"
                    initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 6 }}
                    transition={{ duration: 0.18 }}>
                    <div className="dropdown__grid">
                      {services.map(s => (
                        <Link key={s.slug} to={`/services/${s.slug}`} className="dropdown__item">
                          <span className="dropdown__icon"><Icon name={s.icon} /></span>
                          <span><strong>{s.name}</strong><small>{s.short}</small></span>
                        </Link>
                      ))}
                    </div>
                    <div className="dropdown__foot">
                      <Link to="/services">View all services <Icon name="arrow" /></Link>
                      <span>Stone · Brick · Concrete · Historic restoration</span>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </li>
            <li><NavLink to="/historic-stone-homes">Historic Homes</NavLink></li>
            <li><NavLink to="/about">About</NavLink></li>
            <li><NavLink to="/reviews">Reviews</NavLink></li>
            <li><NavLink to="/gallery">Gallery</NavLink></li>
            <li className="has-dd" {...ddProps('areas')}>
              <NavLink to="/service-areas" aria-haspopup="true" aria-expanded={dd === 'areas'}>
                Areas <Icon name="chevron" className="dd-chev" />
              </NavLink>
              <AnimatePresence>
                {dd === 'areas' && (
                  <motion.div className="dropdown dropdown--sm"
                    initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 6 }}
                    transition={{ duration: 0.18 }}>
                    {areas.map(a => (
                      <Link key={a.slug} to={`/service-areas/${a.slug}`} className="dropdown__item">
                        <span className="dropdown__icon"><Icon name="pin" /></span>
                        <span><strong>{a.name}, {a.state}</strong><small>{a.towns.slice(0, 4).join(', ')}</small></span>
                      </Link>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </li>
            <li><NavLink to="/contact">Contact</NavLink></li>
          </ul>

          <a href={business.phoneHref} className="btn btn--accent nav__cta"><Icon name="phone" /> {business.phone}</a>
          <button className="nav__burger" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen(o => !o)}>
            <Icon name={open ? 'close' : 'menu'} />
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div className="mobile-menu" initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 40 }} transition={{ duration: 0.22 }}>
            <Link to="/">Home</Link>
            <button className="mobile-menu__acc" aria-expanded={mobileSub === 's'} onClick={() => setMobileSub(v => v === 's' ? null : 's')}>
              Services <Icon name="chevron" className={mobileSub === 's' ? 'rot' : ''} />
            </button>
            {mobileSub === 's' && (
              <div className="mobile-menu__sub">
                <Link to="/services">All services</Link>
                {services.map(s => <Link key={s.slug} to={`/services/${s.slug}`}>{s.name}</Link>)}
              </div>
            )}
            <Link to="/historic-stone-homes">Historic Stone Homes</Link>
            <Link to="/about">About George</Link>
            <Link to="/reviews">Reviews</Link>
            <Link to="/gallery">Gallery</Link>
            <button className="mobile-menu__acc" aria-expanded={mobileSub === 'a'} onClick={() => setMobileSub(v => v === 'a' ? null : 'a')}>
              Service Areas <Icon name="chevron" className={mobileSub === 'a' ? 'rot' : ''} />
            </button>
            {mobileSub === 'a' && (
              <div className="mobile-menu__sub">
                <Link to="/service-areas">All areas</Link>
                {areas.map(a => <Link key={a.slug} to={`/service-areas/${a.slug}`}>{a.name}, {a.state}</Link>)}
              </div>
            )}
            <Link to="/faq">FAQ</Link>
            <Link to="/contact">Contact</Link>
            <a href={business.phoneHref} className="btn btn--accent btn--block"><Icon name="phone" /> Call {business.phone}</a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
