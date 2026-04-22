import { useState, useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import Layout from '../components/Layout'
import GlobeCanvas from '../components/GlobeCanvas'
import './Home.css'

const services = [
  { icon: '☁️', title: 'Cloud Services',      desc: 'Scalable, secure cloud infrastructure. Migration, architecture, and optimization for modern enterprises.', to: '/cloud-services',      tag: 'Infrastructure' },
  { icon: '🖥️', title: 'Managed Services',    desc: 'End-to-end IT management, monitoring, and support so your team can focus on what matters.',               to: '/managed-services',    tag: 'Operations'     },
  { icon: '⚙️', title: 'Product Engineering', desc: 'Full-cycle product development — from ideation to deployment with quality at every step.',                 to: '/product-engineering', tag: 'Development'    },
  { icon: '🎯', title: 'Consulting',           desc: 'Strategic technology advisory tailored to your business goals and growth trajectory.',                     to: '/contact',             tag: 'Strategy'       },
]

const stats = [
  { value: '30+', label: 'Projects Delivered'  },
  { value: '10+', label: 'Countries Served'    },
  { value: '98%', label: 'Client Satisfaction' },
  { value: '5+',  label: 'Years of Excellence' },
]

const industries = [
  { label: 'Financial Services',  icon: '💳', desc: 'Secure, scalable fintech solutions'       },
  { label: 'Healthcare',          icon: '🏥', desc: 'Digital health transformation'            },
  { label: 'Retail & E-commerce', icon: '🛍️', desc: 'Elevating customer experiences at scale' },
  { label: 'Manufacturing',       icon: '🏭', desc: 'Smart operations & supply chain'          },
  { label: 'Media & Telecom',     icon: '📡', desc: 'Immersive digital experiences'            },
  { label: 'Automotive',          icon: '🚗', desc: 'Future of mobility solutions'             },
]

const testimonials = [
  { quote: 'FidesPath transformed our cloud infrastructure. Their team delivered beyond expectations with seamless execution and deep expertise.', name: 'Sarah Mitchell', role: 'CTO, FinTech Ventures',       initials: 'SM' },
  { quote: 'Working with FidesPath felt like having an in-house team. Their consulting approach is strategic, practical, and results-driven.',    name: 'James Okafor',   role: 'VP Engineering, HealthBridge', initials: 'JO' },
  { quote: 'The managed services team at FidesPath gave us 99.9% uptime and proactive support. Truly a trusted technology partner.',              name: 'Priya Sharma',   role: 'Director of IT, RetailMax',    initials: 'PS' },
]

const clients  = ['ALLOY', 'Cohere Health', 'Forge', 'PartsSource', 'Halcyon']
const marquee  = ['Cloud Services','Managed Services','Product Engineering','Consulting','Digital Transformation','AI & ML','DevOps','Data Intelligence']

// Scroll scene height: 3 × viewport = hero + explosion + transition
const SCENE_VH = 3

export default function Home() {
  const sceneRef  = useRef(null)
  const [globeProgress, setGlobeProgress] = useState(0)   // 0→1 explosion
  const [heroOpacity,   setHeroOpacity]   = useState(1)   // hero text fades out
  const [globeVisible,  setGlobeVisible]  = useState(true)

  useEffect(() => {
    const onScroll = () => {
      const scene = sceneRef.current
      if (!scene) return
      const rect     = scene.getBoundingClientRect()
      const sceneH   = scene.offsetHeight
      const scrolled = -rect.top                          // px scrolled into scene
      const vh       = window.innerHeight

      // Phase 1 (0 → 1vh): hero text fades out
      const heroFade = Math.max(0, 1 - scrolled / (vh * 0.6))
      setHeroOpacity(heroFade)

      // Phase 2 (0.5vh → 2.5vh): globe explodes
      const explodeStart = vh * 0.5
      const explodeEnd   = vh * 2.5
      const prog = Math.max(0, Math.min(1,
        (scrolled - explodeStart) / (explodeEnd - explodeStart)
      ))
      setGlobeProgress(prog)

      // Hide globe canvas after fully exploded + some buffer
      setGlobeVisible(scrolled < vh * 2.8)
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <Layout>

      {/* ══════════════════════════════════════
          SCROLL SCENE  (3× viewport tall)
          Globe is sticky inside this container
      ══════════════════════════════════════ */}
      <div ref={sceneRef} className="globe-scene" style={{ height: `${SCENE_VH * 100}vh` }}>

        {/* Sticky globe layer — stays fixed while scene scrolls */}
        <div className="globe-sticky">

          {/* Particle canvas */}
          {globeVisible && (
            <div className="globe-canvas-wrap">
              <GlobeCanvas scrollProgress={globeProgress} />
            </div>
          )}

          {/* Radial vignette */}
          <div className="globe-vignette" />

          {/* Hero text — fades out as you scroll */}
          <div className="hero-body" style={{ opacity: heroOpacity, transform: `translateY(${(1 - heroOpacity) * -40}px)` }}>
            <Link to="/blog" className="hero-pill">
              <span className="hero-pill-dot" />
              FidesPath Launches AI-Powered Consulting — Read More
              <svg viewBox="0 0 16 16" fill="none" width="13" height="13">
                <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/>
              </svg>
            </Link>

            <h1 className="hero-title">
              Seamless Consulting,<br />Powered by FidesPath
            </h1>

            <p className="hero-sub">
              Your trusted ally for tailored consulting services that help<br />
              your business move with confidence
            </p>

            <Link to="/contact" className="hero-cta">
              <span className="hero-cta-dot" />
              Book a Demo
            </Link>
          </div>

          {/* Scroll hint — only at top */}
          <div className="hero-scroll" style={{ opacity: Math.max(0, 1 - globeProgress * 4) }}>
            <span>SCROLL DOWN</span>
            <div className="hero-scroll-bar" />
          </div>

          {/* Client logos — fade in as globe explodes */}
          <div className="hero-clients" style={{ opacity: Math.min(1, globeProgress * 3) }}>
            {clients.map((c, i) => (
              <span key={i} className="hero-client">{c}</span>
            ))}
          </div>

        </div>
      </div>
      {/* ══ END SCROLL SCENE ══ */}

      {/* ══ MARQUEE ══ */}
      <div className="marquee-wrap">
        <div className="marquee-track">
          {[...marquee, ...marquee].map((w, i) => (
            <span key={i} className="marquee-item">
              <span className="marquee-dot" />{w}
            </span>
          ))}
        </div>
      </div>

      {/* ══ SERVICES ══ */}
      <section className="section services-sec">
        <div className="container">
          <div className="sec-head">
            <span className="tag tag-blue">What We Do</span>
            <h2>Solutions built for<br />modern enterprises</h2>
            <p>From cloud infrastructure to product engineering, we deliver end-to-end technology solutions that drive real business outcomes.</p>
          </div>
          <div className="services-grid">
            {services.map((s, i) => (
              <Link to={s.to} key={i} className="svc-card">
                <div className="svc-card-top">
                  <span className="svc-icon">{s.icon}</span>
                  <span className="tag tag-dim">{s.tag}</span>
                </div>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
                <span className="svc-link">
                  Learn more
                  <svg viewBox="0 0 16 16" fill="none" width="13" height="13">
                    <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/>
                  </svg>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ══ STATS ══ */}
      <div className="stats-band">
        <div className="container">
          <div className="stats-grid">
            {stats.map(s => (
              <div key={s.label} className="stat-item">
                <span className="stat-val">{s.value}</span>
                <span className="stat-lbl">{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ══ ABOUT ══ */}
      <section className="section about-sec">
        <div className="container">
          <div className="about-grid">
            <div className="about-left">
              <span className="tag tag-blue">About Us</span>
              <h2>Your Route to Trusted Onshore &amp; Offshore Consulting</h2>
              <p>Welcome to FidesPath — your reliable consulting partner. Our innovative experts craft tailored solutions to tackle your toughest challenges and drive success.</p>
              <p>Whether optimizing operations or launching new initiatives, FidesPath guides you every step with proven strategy and technical mastery.</p>
              <ul className="about-checks">
                {['Dedicated onshore experts, onboarded fast for seamless collaboration',
                  'Integrated offshore talent with smooth execution and quality focus',
                  'Custom hybrid teams from our global developer network'].map((f, i) => (
                  <li key={i}>
                    <span className="check-icon">
                      <svg viewBox="0 0 14 14" fill="none" width="10" height="10">
                        <path d="M2 7l3.5 3.5L12 3" stroke="white" strokeWidth="2" strokeLinecap="round"/>
                      </svg>
                    </span>
                    {f}
                  </li>
                ))}
              </ul>
              <Link to="/who-we-are" className="btn btn-primary" style={{ marginTop: 8 }}>
                Know more
                <svg viewBox="0 0 16 16" fill="none" width="13" height="13">
                  <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/>
                </svg>
              </Link>
            </div>
            <div className="about-right">
              <div className="about-globe-card">
                <div className="about-globe-inner">
                  <svg viewBox="0 0 200 200" fill="none" width="200" height="200">
                    <circle cx="100" cy="100" r="90" stroke="rgba(99,179,237,0.12)" strokeWidth="1"/>
                    <circle cx="100" cy="100" r="65" stroke="rgba(99,179,237,0.08)" strokeWidth="1"/>
                    <circle cx="100" cy="100" r="40" stroke="rgba(159,122,234,0.1)" strokeWidth="1"/>
                    <ellipse cx="100" cy="100" rx="90" ry="35" stroke="rgba(99,179,237,0.1)" strokeWidth="1"/>
                    <ellipse cx="100" cy="100" rx="90" ry="65" stroke="rgba(99,179,237,0.07)" strokeWidth="1"/>
                    <line x1="10" y1="100" x2="190" y2="100" stroke="rgba(99,179,237,0.08)" strokeWidth="1"/>
                    <line x1="100" y1="10"  x2="100" y2="190" stroke="rgba(99,179,237,0.08)" strokeWidth="1"/>
                    {[[55,55],[145,75],[120,140],[65,130],[160,110]].map(([x,y],i)=>(
                      <circle key={i} cx={x} cy={y} r="3" fill="#63b3ed" opacity="0.6"/>
                    ))}
                    {[[55,55],[145,75],[120,140],[65,130],[160,110]].map(([x,y],i,a)=> i<a.length-1 ? (
                      <line key={i} x1={x} y1={y} x2={a[i+1][0]} y2={a[i+1][1]} stroke="rgba(99,179,237,0.25)" strokeWidth="1"/>
                    ):null)}
                    <circle cx="100" cy="100" r="6" fill="#63b3ed" opacity="0.8"/>
                  </svg>
                </div>
                <div className="about-globe-stat">
                  <span className="about-stat-num">30<sup>+</sup></span>
                  <span className="about-stat-lbl">Projects Delivered</span>
                </div>
                <div className="about-globe-badge">
                  <span>⭐ 4.9</span>
                  <span>Client Rating</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══ INDUSTRIES ══ */}
      <section className="section-sm industries-sec">
        <div className="container">
          <div className="sec-head-row">
            <div>
              <span className="tag tag-blue">Industries</span>
              <h2>Expertise across key verticals</h2>
            </div>
            <Link to="/industries" className="btn btn-outline">
              View all
              <svg viewBox="0 0 16 16" fill="none" width="13" height="13">
                <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/>
              </svg>
            </Link>
          </div>
          <div className="ind-grid">
            {industries.map((ind, i) => (
              <Link to="/industries" key={i} className="ind-card">
                <span className="ind-icon">{ind.icon}</span>
                <div>
                  <div className="ind-title">{ind.label}</div>
                  <div className="ind-desc">{ind.desc}</div>
                </div>
                <svg viewBox="0 0 16 16" fill="none" width="13" height="13" className="ind-arrow">
                  <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/>
                </svg>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ══ CTA ══ */}
      <section className="cta-band">
        <div className="cta-band-globe" aria-hidden="true">
          <svg viewBox="0 0 300 300" fill="none" width="300" height="300">
            <circle cx="150" cy="150" r="140" stroke="rgba(99,179,237,0.06)" strokeWidth="1"/>
            <circle cx="150" cy="150" r="100" stroke="rgba(99,179,237,0.05)" strokeWidth="1"/>
            <circle cx="150" cy="150" r="60"  stroke="rgba(159,122,234,0.06)" strokeWidth="1"/>
            <ellipse cx="150" cy="150" rx="140" ry="50" stroke="rgba(99,179,237,0.05)" strokeWidth="1"/>
            {[[80,90],[200,110],[170,200],[100,190],[230,160]].map(([x,y],i)=>(
              <circle key={i} cx={x} cy={y} r="3.5" fill="#63b3ed" opacity="0.4"/>
            ))}
          </svg>
        </div>
        <div className="container">
          <div className="cta-band-inner">
            <h2>Start Your Journey With Us</h2>
            <p>Let's create something exceptional together. Connect with our team today and discover how FidesPath can accelerate your business.</p>
            <div className="cta-band-actions">
              <Link to="/contact" className="btn btn-primary btn-lg">Get in touch</Link>
              <Link to="/careers" className="btn btn-ghost btn-lg">Join our team</Link>
            </div>
          </div>
        </div>
      </section>

      {/* ══ TESTIMONIALS ══ */}
      <section className="section testi-sec">
        <div className="container">
          <div className="sec-head">
            <span className="tag tag-purple">Testimonials</span>
            <h2>Trusted by teams around the world</h2>
          </div>
          <div className="testi-grid">
            {testimonials.map((t, i) => (
              <div key={i} className="testi-card">
                <div className="testi-stars">
                  {[...Array(5)].map((_,j) => (
                    <svg key={j} viewBox="0 0 14 14" fill="#f59e0b" width="13" height="13">
                      <path d="M7 1l1.6 3.2L12 4.8l-2.5 2.5.6 3.5L7 9.2l-3.1 1.6.6-3.5L2 4.8l3.4-.6z"/>
                    </svg>
                  ))}
                </div>
                <p className="testi-quote">"{t.quote}"</p>
                <div className="testi-author">
                  <div className="testi-avatar">{t.initials}</div>
                  <div>
                    <div className="testi-name">{t.name}</div>
                    <div className="testi-role">{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ BLOG ══ */}
      <section className="section-sm blog-sec">
        <div className="container">
          <div className="sec-head-row">
            <div>
              <span className="tag tag-blue">Insights</span>
              <h2>Latest from our blog</h2>
            </div>
            <Link to="/blog" className="btn btn-outline">
              View all posts
              <svg viewBox="0 0 16 16" fill="none" width="13" height="13">
                <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/>
              </svg>
            </Link>
          </div>
          <div className="blog-grid">
            {[
              { tag:'Cloud',            date:'Nov 1, 2025',  title:'How Cloud Solutions Improve Customer Experience at Scale'  },
              { tag:'Managed Services', date:'Oct 18, 2025', title:'The Future of Managed Services in a Hybrid Work World'    },
              { tag:'Engineering',      date:'Oct 5, 2025',  title:'Product Engineering Best Practices for Fast-Growing Teams' },
            ].map((p, i) => (
              <Link to="/blog" key={i} className="blog-card">
                <div className="blog-card-img" />
                <div className="blog-card-body">
                  <div className="blog-card-meta">
                    <span className="tag tag-dim">{p.tag}</span>
                    <span className="blog-date">{p.date}</span>
                  </div>
                  <h3 className="blog-title">{p.title}</h3>
                  <span className="blog-more">
                    Read more
                    <svg viewBox="0 0 16 16" fill="none" width="12" height="12">
                      <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/>
                    </svg>
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

    </Layout>
  )
}
