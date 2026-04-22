import { Link } from 'react-router-dom'
import Layout from '../components/Layout'
import PageHero from '../components/PageHero'

export default function WhoWeAre() {
  return (
    <Layout>
      <PageHero
        tag="Who We Are"
        title="A Team Built on Trust, Expertise & Innovation"
        desc="FidesPath is more than a consulting firm — we're a team of passionate technologists, strategists, and problem-solvers committed to your success."
      />
      <section className="section">
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 64, alignItems: 'center' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
              <h2>Our Philosophy</h2>
              <p>We believe that the best technology solutions come from deep collaboration, honest communication, and a relentless focus on outcomes. That's why we work as true partners — embedded in your team, aligned with your goals.</p>
              <p>Our name, FidesPath, reflects our core values: <strong>Fides</strong> (Latin for trust and faith) and <strong>Path</strong> (the journey we take together). Every engagement is built on transparency, accountability, and a shared commitment to excellence.</p>
              <Link to="/about" className="btn btn-primary">
                Learn more about us
                <svg viewBox="0 0 16 16" fill="none" width="14" height="14">
                  <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                </svg>
              </Link>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
              {[
                { label: 'Onshore Teams', desc: 'US-based experts for seamless collaboration' },
                { label: 'Offshore Teams', desc: 'Global talent with quality focus' },
                { label: 'Hybrid Models', desc: 'Best of both worlds' },
                { label: 'Dedicated Support', desc: '24/7 availability for critical systems' },
              ].map((item, i) => (
                <div key={i} className="card" style={{ padding: 20 }}>
                  <h4 style={{ marginBottom: 6 }}>{item.label}</h4>
                  <p style={{ fontSize: '0.82rem' }}>{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </Layout>
  )
}
