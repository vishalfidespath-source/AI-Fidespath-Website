import { useState, useRef, useEffect } from 'react'
import { Link } from 'react-router-dom'
import Layout from '../components/Layout'
import PageHero from '../components/PageHero'
import './Careers.css'

const jobs = [
  { id: 1, title: 'Cloud Solutions Architect', experience: '7–9 Years', openings: '2 Openings', location: 'Remote / Onsite', department: 'Cloud Services' },
  { id: 2, title: 'DevOps Engineer', experience: '3–5 Years', openings: '3 Openings', location: 'Bangalore', department: 'Cloud Services' },
  { id: 3, title: 'Managed Services Lead', experience: '5–7 Years', openings: '1 Opening', location: 'Remote', department: 'Managed Services' },
  { id: 4, title: 'IT Infrastructure Analyst', experience: '2–4 Years', openings: '2 Openings', location: 'Hyderabad', department: 'Managed Services' },
  { id: 5, title: 'Full Stack Engineer', experience: '3–6 Years', openings: '4 Openings', location: 'Remote', department: 'Product Engineering' },
  { id: 6, title: 'QA Automation Engineer', experience: '2–5 Years', openings: '2 Openings', location: 'Chennai', department: 'Product Engineering' },
  { id: 7, title: 'AI / ML Engineer', experience: '4–7 Years', openings: '2 Openings', location: 'Remote', department: 'Product Engineering' },
  { id: 8, title: 'Business Development Manager', experience: '5–8 Years', openings: '1 Opening', location: 'New York', department: 'Business' },
]

const departments = ['All', 'Cloud Services', 'Managed Services', 'Product Engineering', 'Business']

const perks = [
  { icon: '🌍', text: 'Work with global clients across 10+ countries' },
  { icon: '📈', text: 'Fast-track career growth & mentorship' },
  { icon: '💻', text: 'Cutting-edge tech stack & innovation culture' },
  { icon: '🏠', text: 'Flexible work — remote & hybrid options' },
]

export default function Careers() {
  const [search, setSearch] = useState('')
  const [dept, setDept] = useState('All')
  const [deptOpen, setDeptOpen] = useState(false)
  const deptRef = useRef(null)

  useEffect(() => {
    const handler = e => { if (deptRef.current && !deptRef.current.contains(e.target)) setDeptOpen(false) }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  const filtered = jobs.filter(j => {
    const q = search.toLowerCase()
    const matchSearch = !q || j.title.toLowerCase().includes(q) || j.department.toLowerCase().includes(q) || j.location.toLowerCase().includes(q)
    const matchDept = dept === 'All' || j.department === dept
    return matchSearch && matchDept
  })

  return (
    <Layout>
      <PageHero
        tag="Careers"
        title="Shape the Future of Technology with Us"
        desc="Join a team shaping the future of technology consulting. Explore open roles and grow with us."
      />

      {/* Search Bar */}
      <div className="careers-search-bar">
        <div className="container">
          <div className="careers-search-inner">
            <div className="careers-search-input">
              <svg viewBox="0 0 20 20" fill="none" width="16" height="16">
                <circle cx="9" cy="9" r="6" stroke="var(--gray-400)" strokeWidth="1.5"/>
                <path d="M13.5 13.5L17 17" stroke="var(--gray-400)" strokeWidth="1.5" strokeLinecap="round"/>
              </svg>
              <input
                type="text"
                placeholder="Search by role, skill, or location..."
                value={search}
                onChange={e => setSearch(e.target.value)}
              />
              {search && <button onClick={() => setSearch('')} className="search-clear">✕</button>}
            </div>
            <div ref={deptRef} className="careers-dept-select">
              <div onClick={() => setDeptOpen(o => !o)} className="dept-trigger">
                <svg viewBox="0 0 20 20" fill="none" width="16" height="16">
                  <rect x="2" y="4" width="16" height="2" rx="1" fill="var(--gray-400)"/>
                  <rect x="5" y="9" width="10" height="2" rx="1" fill="var(--gray-400)"/>
                  <rect x="8" y="14" width="4" height="2" rx="1" fill="var(--gray-400)"/>
                </svg>
                <span>{dept === 'All' ? 'All Departments' : dept}</span>
                <svg viewBox="0 0 12 12" fill="none" width="12" height="12"
                  style={{ transform: deptOpen ? 'rotate(180deg)' : 'none', transition: '0.2s' }}>
                  <path d="M2 4l4 4 4-4" stroke="var(--gray-400)" strokeWidth="1.5" strokeLinecap="round"/>
                </svg>
              </div>
              {deptOpen && (
                <div className="dept-dropdown">
                  {departments.map(d => (
                    <div key={d} onClick={() => { setDept(d); setDeptOpen(false) }}
                      className={`dept-option${d === dept ? ' active' : ''}`}>
                      {d === 'All' ? 'All Departments' : d}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <section className="section" style={{ background: 'var(--gray-50)' }}>
        <div className="container">
          <div className="careers-layout">
            {/* Job Listings */}
            <div className="careers-main">
              <p className="careers-count">
                <strong>{filtered.length}</strong> position{filtered.length !== 1 ? 's' : ''} found
              </p>
              <div className="jobs-list">
                {filtered.length === 0 ? (
                  <div className="jobs-empty">No positions match your search.</div>
                ) : filtered.map((job, i) => (
                  <div key={i} className="job-card">
                    <div className="job-card-icon">
                      <svg viewBox="0 0 20 20" fill="none" width="18" height="18">
                        <rect x="3" y="6" width="14" height="11" rx="2" stroke="var(--blue)" strokeWidth="1.5"/>
                        <path d="M7 6V5a3 3 0 016 0v1" stroke="var(--blue)" strokeWidth="1.5"/>
                      </svg>
                    </div>
                    <div className="job-card-info">
                      <h3>{job.title}</h3>
                      <div className="job-meta">
                        <span>
                          <svg viewBox="0 0 16 16" fill="none" width="12" height="12">
                            <circle cx="8" cy="8" r="6" stroke="currentColor" strokeWidth="1.2"/>
                            <path d="M8 5v3l2 2" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
                          </svg>
                          {job.experience}
                        </span>
                        <span>
                          <svg viewBox="0 0 16 16" fill="none" width="12" height="12">
                            <path d="M8 2C5.8 2 4 3.8 4 6c0 3 4 8 4 8s4-5 4-8c0-2.2-1.8-4-4-4z" stroke="currentColor" strokeWidth="1.2"/>
                            <circle cx="8" cy="6" r="1.5" stroke="currentColor" strokeWidth="1.2"/>
                          </svg>
                          {job.location}
                        </span>
                        <span className="tag tag-dark" style={{ padding: '2px 8px', fontSize: '0.72rem' }}>{job.department}</span>
                      </div>
                    </div>
                    <div className="job-card-actions">
                      <span className="job-openings">{job.openings}</span>
                      <Link to={`/careers/apply/${job.id}`} className="btn btn-primary" style={{ fontSize: '0.82rem', padding: '8px 18px' }}>
                        Apply
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Sidebar */}
            <div className="careers-sidebar">
              <div className="card" style={{ gap: 16, display: 'flex', flexDirection: 'column' }}>
                <h4 style={{ fontSize: '0.85rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--gray-500)' }}>Why Join FidesPath?</h4>
                {perks.map((p, i) => (
                  <div key={i} style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
                    <span style={{ fontSize: '1.1rem', flexShrink: 0 }}>{p.icon}</span>
                    <p style={{ fontSize: '0.85rem', margin: 0 }}>{p.text}</p>
                  </div>
                ))}
              </div>
              <div style={{ background: 'linear-gradient(135deg, #1a2a4a 0%, #3868af 100%)', borderRadius: 'var(--radius-lg)', padding: 28, display: 'flex', flexDirection: 'column', gap: 12 }}>
                <h3 style={{ color: 'white', fontSize: '1rem' }}>Don't see a fit?</h3>
                <p style={{ color: 'rgba(255,255,255,0.75)', fontSize: '0.85rem', margin: 0 }}>Send us your resume and we'll reach out when the right role opens up.</p>
                <Link to="/contact" className="btn btn-white" style={{ fontSize: '0.85rem', padding: '10px 20px' }}>Get In Touch</Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  )
}
