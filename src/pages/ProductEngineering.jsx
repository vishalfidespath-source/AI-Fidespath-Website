import { Link } from 'react-router-dom'
import Layout from '../components/Layout'
import PageHero from '../components/PageHero'
import './Services.css'

const serviceLinks = [
  { label: 'Cloud Services', to: '/cloud-services' },
  { label: 'Managed Services', to: '/managed-services' },
  { label: 'Product Engineering', to: '/product-engineering', active: true },
  { label: 'Consulting', to: '/contact' },
]

const features = [
  { icon: '🎨', title: 'UI/UX Design', desc: 'User-centered design that drives engagement and conversion.' },
  { icon: '💻', title: 'Full Stack Dev', desc: 'End-to-end development across web and mobile platforms.' },
  { icon: '🤖', title: 'AI & ML Integration', desc: 'Intelligent features powered by machine learning.' },
  { icon: '✅', title: 'Quality Assurance', desc: 'Rigorous testing to ensure reliability and performance.' },
]

export default function ProductEngineering() {
  return (
    <Layout>
      <PageHero
        tag="Product Engineering"
        title="Build & Scale Digital Products with Confidence"
        desc="Full-cycle product development — from ideation to deployment. We build scalable, high-quality digital products that users love and businesses rely on."
      />
      <section className="section">
        <div className="container">
          <div className="service-page-grid">
            <div className="service-page-content">
              <h2>Product Engineering Services</h2>
              <p>We partner with you through the entire product lifecycle — from discovery and design to development, testing, and ongoing evolution. Our engineering teams bring deep technical expertise and a product mindset to every engagement.</p>
              <p>Whether you're building a new product from scratch or modernizing a legacy system, FidesPath delivers with speed, quality, and scalability.</p>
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
                <h3>Have a product idea?</h3>
                <p>Let's build it together. Talk to our engineering team.</p>
                <Link to="/contact" className="btn btn-white" style={{ fontSize: '0.85rem', padding: '10px 20px' }}>Get Started</Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  )
}
