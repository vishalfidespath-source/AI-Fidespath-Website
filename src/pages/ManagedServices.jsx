import { Link } from 'react-router-dom'
import Layout from '../components/Layout'
import PageHero from '../components/PageHero'
import './Services.css'

const serviceLinks = [
  { label: 'Cloud Services', to: '/cloud-services' },
  { label: 'Managed Services', to: '/managed-services', active: true },
  { label: 'Product Engineering', to: '/product-engineering' },
  { label: 'Consulting', to: '/contact' },
]

const features = [
  { icon: '🖥️', title: '24/7 Monitoring', desc: 'Round-the-clock infrastructure monitoring and alerting.' },
  { icon: '🛡️', title: 'Security Management', desc: 'Proactive threat detection and incident response.' },
  { icon: '⚙️', title: 'IT Operations', desc: 'End-to-end management of your IT environment.' },
  { icon: '📈', title: 'Performance Tuning', desc: 'Continuous optimization for peak system performance.' },
]

export default function ManagedServices() {
  return (
    <Layout>
      <PageHero
        tag="Managed Services"
        title="End-to-End IT Management & Support"
        desc="Let FidesPath manage your IT infrastructure so your team can focus on innovation. We provide proactive monitoring, security, and support — 24/7."
      />
      <section className="section">
        <div className="container">
          <div className="service-page-grid">
            <div className="service-page-content">
              <h2>Managed Services</h2>
              <p>Our managed services offering provides comprehensive IT management, monitoring, and support. We act as your extended IT team, ensuring your systems run smoothly, securely, and efficiently at all times.</p>
              <p>From infrastructure management to helpdesk support, we cover every aspect of your IT operations with SLA-backed commitments and proactive problem resolution.</p>
              <div className="service-features-grid">
                {features.map((f, i) => (
                  <div key={i} className="service-feature-card">
                    <div className="service-feature-icon" style={{ fontSize: '1.2rem' }}>{f.icon}</div>
                    <h4>{f.title}</h4>
                    <p>{f.desc}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="service-sidebar">
              <div className="sidebar-card">
                <h4>All Services</h4>
                {serviceLinks.map((s, i) => (
                  <Link key={i} to={s.to} className={`sidebar-service-link${s.active ? ' active' : ''}`}>
                    {s.label}
                    <svg viewBox="0 0 16 16" fill="none" width="12" height="12">
                      <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                    </svg>
                  </Link>
                ))}
              </div>
              <div className="sidebar-cta">
                <h3>Ready to get started?</h3>
                <p>Talk to our managed services experts today.</p>
                <Link to="/contact" className="btn btn-white" style={{ fontSize: '0.85rem', padding: '10px 20px' }}>Contact Us</Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  )
}
