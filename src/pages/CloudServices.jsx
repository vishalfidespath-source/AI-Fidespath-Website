import { Link } from 'react-router-dom'
import Layout from '../components/Layout'
import PageHero from '../components/PageHero'
import './Services.css'

const serviceLinks = [
  { label: 'Cloud Services', to: '/cloud-services', active: true },
  { label: 'Managed Services', to: '/managed-services' },
  { label: 'Product Engineering', to: '/product-engineering' },
  { label: 'Consulting', to: '/contact' },
  { label: 'Data Intelligence', to: '/cloud-services' },
  { label: 'AI & ML', to: '/cloud-services' },
  { label: 'Quality Assurance', to: '/cloud-services' },
]

const features = [
  { icon: '☁️', title: 'Cloud Architecture', desc: 'Robust, scalable environments for peak performance & security.' },
  { icon: '🚀', title: 'Seamless Migration', desc: 'Expert migrations with minimal disruption and maximum ROI.' },
  { icon: '🔒', title: 'Security & Compliance', desc: 'Built-in security across the entire cloud lifecycle.' },
  { icon: '📊', title: 'Cost Optimization', desc: 'Reduce cloud spend without sacrificing performance.' },
]

const capabilities = [
  { n: '01', title: 'Secure by Design', desc: 'Built-in security across the entire development lifecycle.' },
  { n: '02', title: 'Security Expertise', desc: 'Advanced threat protection with industry best practices.' },
  { n: '03', title: 'Governance Frameworks', desc: 'Strong policies ensuring compliance and long-term security.' },
  { n: '04', title: 'Continuous Monitoring', desc: 'Real-time monitoring, audits, and proactive risk management.' },
  { n: '05', title: 'Tailored Solutions', desc: 'Customized strategies aligned to your business needs.' },
]

export default function CloudServices() {
  return (
    <Layout>
      <PageHero
        tag="Cloud Services"
        title="Scalable Cloud Solutions for Modern Enterprises"
        desc="We deliver scalable, secure, and resilient cloud solutions that accelerate digital transformation, optimize infrastructure costs, and empower your business to innovate faster."
      />

      <section className="section">
        <div className="container">
          <div className="service-page-grid">
            <div className="service-page-content">
              <h2>Cloud Services</h2>
              <p>Unlock the full potential of cloud technology with our comprehensive consulting services. Whether you're considering cloud migration, optimizing existing cloud infrastructure, or developing cloud-native applications, our experts provide strategic guidance and technical expertise.</p>
              <p>With our tailored solutions, you can harness the scalability, flexibility, and cost-efficiency of cloud computing to drive innovation and accelerate business growth.</p>
              <div className="service-features-grid">
                {features.map((f, i) => (
                  <div key={i} className="service-feature-card">
                    <div className="service-feature-icon" style={{ fontSize: '1.2rem' }}>{f.icon}</div>
                    <h4>{f.title}</h4>
                    <p>{f.desc}</p>
                  </div>
                ))}
              </div>
              <div>
                <h3>Cloud Migration and Deployment</h3>
                <p style={{ marginTop: 12 }}>Our cloud experts design robust, scalable environments that deliver top performance, availability, and security. Migrating to the cloud doesn't have to be daunting — with FidesPath, it's seamless. Our specialists plan and execute migrations across platforms with minimal disruption and maximum ROI.</p>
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
                <h3>Need Cloud Services?</h3>
                <p>Our tech solutions help businesses operate smarter, faster, and more efficiently.</p>
                <Link to="/contact" className="btn btn-white" style={{ fontSize: '0.85rem', padding: '10px 20px' }}>
                  Contact Us
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section service-list-section">
        <div className="container">
          <div className="section-header">
            <div className="tag tag-blue">Capabilities</div>
            <h2>Enterprise Security & Governance</h2>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {capabilities.map((c, i) => (
              <div key={i} className="service-list-item">
                <div className="service-list-item-left">
                  <span className="service-list-num">{c.n}</span>
                  <div>
                    <h3>{c.title}</h3>
                    <p>{c.desc}</p>
                  </div>
                </div>
                <svg viewBox="0 0 16 16" fill="none" width="16" height="16">
                  <path d="M3 8h10M9 4l4 4-4 4" stroke="var(--gray-300)" strokeWidth="1.5" strokeLinecap="round"/>
                </svg>
              </div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  )
}
