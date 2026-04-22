import Layout from '../components/Layout'
import PageHero from '../components/PageHero'

const articles = [
  { tag: 'Cloud', title: 'Multi-Cloud Strategy: Avoiding Vendor Lock-In', date: 'Nov 5, 2025', readTime: '8 min read' },
  { tag: 'AI', title: 'LLMs in Enterprise: Practical Use Cases Beyond Chatbots', date: 'Oct 28, 2025', readTime: '12 min read' },
  { tag: 'DevOps', title: 'Platform Engineering: The Next Evolution of DevOps', date: 'Oct 15, 2025', readTime: '10 min read' },
  { tag: 'Security', title: 'Supply Chain Security in the Age of Open Source', date: 'Oct 2, 2025', readTime: '7 min read' },
]

export default function TechPOV() {
  return (
    <Layout>
      <PageHero
        tag="Tech POV"
        title="Expert-Driven Technology Perspectives"
        desc="Deep dives into the technologies, trends, and strategies shaping the future of enterprise software."
      />
      <section className="section" style={{ background: 'var(--gray-50)' }}>
        <div className="container">
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {articles.map((a, i) => (
              <div key={i} className="card" style={{ display: 'flex', alignItems: 'center', gap: 24, padding: '24px 28px' }}>
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', gap: 10, marginBottom: 10 }}>
                    <span className="tag tag-blue">{a.tag}</span>
                    <span style={{ fontSize: '0.78rem', color: 'var(--gray-500)' }}>{a.date}</span>
                    <span style={{ fontSize: '0.78rem', color: 'var(--gray-500)' }}>· {a.readTime}</span>
                  </div>
                  <h3 style={{ fontSize: '1.05rem' }}>{a.title}</h3>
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
