import { Link } from 'react-router-dom'
import Layout from '../components/Layout'
import PageHero from '../components/PageHero'
import './About.css'

const values = [
  { icon: '🎯', title: 'Client-First', desc: 'Every decision we make is guided by what delivers the most value to our clients.' },
  { icon: '🔬', title: 'Innovation', desc: 'We stay ahead of technology trends to bring cutting-edge solutions to every engagement.' },
  { icon: '🤝', title: 'Partnership', desc: 'We work as an extension of your team, not just a vendor.' },
  { icon: '⚡', title: 'Excellence', desc: 'We hold ourselves to the highest standards in everything we deliver.' },
]

const team = [
  { name: 'Leadership Team', role: 'Strategy & Vision', initials: 'LT' },
  { name: 'Engineering Team', role: 'Cloud & Product', initials: 'ET' },
  { name: 'Consulting Team', role: 'Advisory & Growth', initials: 'CT' },
]

export default function About() {
  return (
    <Layout>
      <PageHero
        tag="About Us"
        title="Delivering Innovation That Empowers Businesses"
        desc="Software solutions that empower businesses to thrive in a fast-changing digital world. With over a decade of experience, our team combines technology, strategy, and creativity."
      />

      <section className="section">
        <div className="container">
          <div className="about-page-grid">
            <div className="about-page-content">
              <h2>Our Story</h2>
              <p>FidesPath was founded with a singular mission: to be the most trusted technology consulting partner for businesses navigating digital transformation. We believe that great technology, paired with deep domain expertise, can unlock extraordinary outcomes.</p>
              <p>Over the years, we've grown from a small consulting team to a global firm with onshore and offshore capabilities — serving clients across financial services, healthcare, retail, manufacturing, and more.</p>
              <div className="about-page-stats">
                {[
                  { value: '30+', label: 'Projects Delivered' },
                  { value: '10+', label: 'Countries' },
                  { value: '98%', label: 'Satisfaction Rate' },
                  { value: '5+', label: 'Years Experience' },
                ].map(s => (
                  <div key={s.label} className="about-page-stat">
                    <span className="about-page-stat-val">{s.value}</span>
                    <span className="about-page-stat-lbl">{s.label}</span>
                  </div>
                ))}
              </div>
              <Link to="/who-we-are" className="btn btn-primary">
                Meet the team
                <svg viewBox="0 0 16 16" fill="none" width="14" height="14">
                  <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                </svg>
              </Link>
            </div>
            <div className="about-page-visual">
              <div className="about-page-card">
                <div className="about-page-card-header">
                  <span className="tag tag-blue">Our Mission</span>
                </div>
                <p>"To be the most trusted technology partner — delivering solutions that create lasting impact for our clients and communities."</p>
                <div className="about-page-card-footer">
                  <div className="about-page-avatar">FP</div>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: '0.9rem' }}>FidesPath Leadership</div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--gray-500)' }}>Founding Team</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-sm" style={{ background: 'var(--gray-50)' }}>
        <div className="container">
          <div className="section-header">
            <div className="tag tag-blue">Our Values</div>
            <h2>What drives us every day</h2>
          </div>
          <div className="grid grid-4">
            {values.map((v, i) => (
              <div key={i} className="card">
                <div className="value-icon">{v.icon}</div>
                <h3>{v.title}</h3>
                <p style={{ fontSize: '0.88rem' }}>{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-header">
            <div className="tag tag-blue">Our Teams</div>
            <h2>Built by experts, for experts</h2>
          </div>
          <div className="grid grid-3">
            {team.map((t, i) => (
              <div key={i} className="team-card">
                <div className="team-avatar">{t.initials}</div>
                <h3>{t.name}</h3>
                <p style={{ fontSize: '0.88rem' }}>{t.role}</p>
              </div>
            ))}
          </div>
          <div style={{ textAlign: 'center', marginTop: 40 }}>
            <Link to="/careers" className="btn btn-primary btn-lg">Join our team</Link>
          </div>
        </div>
      </section>
    </Layout>
  )
}
