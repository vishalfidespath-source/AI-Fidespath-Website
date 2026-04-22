import Layout from '../components/Layout'
import PageHero from '../components/PageHero'

const industries = [
  { icon: '💳', title: 'Financial Services', desc: 'Secure, scalable innovation for financial growth. From core banking modernization to digital payments and regulatory compliance.' },
  { icon: '🏥', title: 'Healthcare', desc: 'Transforming patient care through advanced digital solutions. EHR systems, telehealth platforms, and data analytics.' },
  { icon: '🛍️', title: 'Retail & E-commerce', desc: 'Elevating customer experiences at scale. Omnichannel platforms, personalization engines, and supply chain optimization.' },
  { icon: '🏭', title: 'Manufacturing & Logistics', desc: 'Smarter operations for a connected supply chain. IoT integration, predictive maintenance, and warehouse automation.' },
  { icon: '📡', title: 'Media & Telecommunication', desc: 'Delivering immersive digital experiences. Streaming platforms, content management, and network optimization.' },
  { icon: '🚗', title: 'Automotive', desc: 'Driving the future of mobility solutions. Connected vehicles, fleet management, and digital dealership platforms.' },
]

export default function Industries() {
  return (
    <Layout>
      <PageHero
        tag="Industries"
        title="Deep Expertise Across Key Verticals"
        desc="We bring domain-specific knowledge and technology expertise to help businesses in every industry navigate digital transformation."
      />
      <section className="section">
        <div className="container">
          <div className="grid grid-3">
            {industries.map((ind, i) => (
              <div key={i} className="card" style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                <span style={{ fontSize: '2.5rem' }}>{ind.icon}</span>
                <h3>{ind.title}</h3>
                <p style={{ fontSize: '0.9rem' }}>{ind.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  )
}
