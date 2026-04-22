import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import './Navbar.css'

const navItems = [
  { label: 'Services', children: [
    { label: 'Cloud Services',      to: '/cloud-services',      desc: 'Scalable cloud infrastructure & migration' },
    { label: 'Managed Services',    to: '/managed-services',    desc: 'End-to-end IT management & support' },
    { label: 'Product Engineering', to: '/product-engineering', desc: 'Build & scale digital products' },
    { label: 'Consulting',          to: '/contact',             desc: 'Strategic technology advisory' },
  ]},
  { label: 'Industries', children: [
    { label: 'Financial Services', to: '/industries', desc: 'Secure, scalable fintech solutions' },
    { label: 'Healthcare',         to: '/industries', desc: 'Digital health transformation' },
    { label: 'Retail & E-commerce',to: '/industries', desc: 'Elevating customer experiences' },
    { label: 'Manufacturing',      to: '/industries', desc: 'Smart operations & supply chain' },
    { label: 'Media & Telecom',    to: '/industries', desc: 'Immersive digital experiences' },
    { label: 'Automotive',         to: '/industries', desc: 'Future of mobility solutions' },
  ]},
  { label: 'Company', children: [
    { label: 'Who We Are', to: '/who-we-are', desc: 'Our story, mission & values' },
    { label: 'About',      to: '/about',      desc: 'Learn more about FidesPath' },
    { label: 'Careers',    to: '/careers',    desc: 'Join our growing team' },
  ]},
  { label: 'Resources', children: [
    { label: 'Blog',     to: '/blog',     desc: 'Insights & expert perspectives' },
    { label: 'Tech POV', to: '/tech-pov', desc: 'Technology thought leadership' },
  ]},
]

export default function Navbar() {
  const [scrolled, setScrolled]         = useState(false)
  const [mobileOpen, setMobileOpen]     = useState(false)
  const [activeDD, setActiveDD]         = useState(null)
  const [mobileExp, setMobileExp]       = useState(null)
  const location = useLocation()

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > window.innerHeight * 0.75)
    window.addEventListener('scroll', fn, { passive: true })
    return () => window.removeEventListener('scroll', fn)
  }, [])

  useEffect(() => { setMobileOpen(false); setActiveDD(null) }, [location])
  useEffect(() => { document.body.style.overflow = mobileOpen ? 'hidden' : '' }, [mobileOpen])

  return (
    <nav className={`nav${scrolled ? ' nav--solid' : ''}`}>
      {/* top dashed border line like Maze */}
      <div className="nav-topline" />

      <div className="nav-inner container">
        {/* Logo */}
        <Link to="/" className="nav-logo">
          <svg viewBox="0 0 32 32" fill="none" width="28" height="28">
            <rect width="32" height="32" rx="8" fill="rgba(99,179,237,0.15)" stroke="rgba(99,179,237,0.3)" strokeWidth="1"/>
            <path d="M8 16 Q16 6 24 16 Q16 26 8 16Z" fill="rgba(99,179,237,0.2)"/>
            <path d="M8 16 Q16 6 24 16" stroke="#63b3ed" strokeWidth="1.8" fill="none"/>
            <path d="M8 16 Q16 26 24 16" stroke="#9f7aea" strokeWidth="1.4" fill="none" strokeDasharray="3 2"/>
            <circle cx="16" cy="16" r="2.5" fill="#63b3ed"/>
          </svg>
          <span className="nav-logo-text">FidesPath</span>
        </Link>

        {/* Desktop links */}
        <ul className="nav-links">
          {navItems.map(item => (
            <li key={item.label} className="nav-item"
              onMouseEnter={() => setActiveDD(item.label)}
              onMouseLeave={() => setActiveDD(null)}>
              <button className="nav-link">
                {item.label}
                <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                  <path d="M2 3.5l3 3 3-3" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
                </svg>
              </button>
              {activeDD === item.label && (
                <div className="nav-dd">
                  {item.children.map(c => (
                    <Link key={c.label} to={c.to} className="nav-dd-item">
                      <span className="nav-dd-label">{c.label}</span>
                      <span className="nav-dd-desc">{c.desc}</span>
                    </Link>
                  ))}
                </div>
              )}
            </li>
          ))}
        </ul>

        {/* CTA */}
        <div className="nav-cta">
          <Link to="/contact" className="btn btn-ghost nav-cta-ghost">Contact</Link>
          <Link to="/contact" className="nav-cta-book">
            <span className="nav-cta-dot" />
            Book Demo
          </Link>
        </div>

        {/* Hamburger */}
        <button className="nav-burger" onClick={() => setMobileOpen(o => !o)} aria-label="Menu">
          <span className={mobileOpen ? 'x' : ''} />
          <span className={mobileOpen ? 'x' : ''} />
          <span className={mobileOpen ? 'x' : ''} />
        </button>
      </div>

      {/* bottom dashed border */}
      <div className="nav-bottomline" />

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="nav-mobile">
          {navItems.map(item => (
            <div key={item.label} className="nav-mob-group">
              <button className="nav-mob-toggle"
                onClick={() => setMobileExp(e => e === item.label ? null : item.label)}>
                {item.label}
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none"
                  style={{ transform: mobileExp === item.label ? 'rotate(180deg)' : 'none', transition: '0.2s' }}>
                  <path d="M2 4l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                </svg>
              </button>
              {mobileExp === item.label && (
                <div className="nav-mob-children">
                  {item.children.map(c => (
                    <Link key={c.label} to={c.to} className="nav-mob-child">{c.label}</Link>
                  ))}
                </div>
              )}
            </div>
          ))}
          <div className="nav-mob-actions">
            <Link to="/contact" className="btn btn-ghost" style={{ justifyContent: 'center' }}>Contact</Link>
            <Link to="/contact" className="nav-cta-book" style={{ justifyContent: 'center' }}>
              <span className="nav-cta-dot" /> Book Demo
            </Link>
          </div>
        </div>
      )}
    </nav>
  )
}
