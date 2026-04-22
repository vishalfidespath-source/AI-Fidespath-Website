import { Link } from 'react-router-dom'
import Layout from '../components/Layout'
import PageHero from '../components/PageHero'

const posts = [
  { id: 1, tag: 'Cloud', date: 'Nov 1, 2025', title: 'How Cloud Solutions Improve Customer Experience at Scale', desc: 'Discover how modern cloud architectures are enabling businesses to deliver faster, more personalized customer experiences.' },
  { id: 2, tag: 'Managed Services', date: 'Oct 18, 2025', title: 'The Future of Managed Services in a Hybrid Work World', desc: 'As hybrid work becomes the norm, managed services are evolving to support distributed teams and infrastructure.' },
  { id: 3, tag: 'Engineering', date: 'Oct 5, 2025', title: 'Product Engineering Best Practices for Fast-Growing Teams', desc: 'Key engineering practices that help high-growth teams ship quality software without slowing down.' },
  { id: 4, tag: 'AI & ML', date: 'Sep 22, 2025', title: 'Integrating AI into Enterprise Workflows: A Practical Guide', desc: 'A step-by-step approach to embedding AI capabilities into existing enterprise systems.' },
  { id: 5, tag: 'Security', date: 'Sep 10, 2025', title: 'Zero Trust Security: Why It Matters for Modern Enterprises', desc: 'Understanding the zero trust model and how to implement it across your organization.' },
  { id: 6, tag: 'Strategy', date: 'Aug 28, 2025', title: 'Digital Transformation: Beyond the Buzzword', desc: 'What digital transformation really means and how to measure its success in your organization.' },
]

export default function Blog() {
  return (
    <Layout>
      <PageHero
        tag="Blog"
        title="Insights & Expert Perspectives"
        desc="Stay ahead with the latest thinking on technology, consulting, and digital transformation from the FidesPath team."
      />
      <section className="section" style={{ background: 'var(--gray-50)' }}>
        <div className="container">
          <div className="grid grid-3">
            {posts.map((post, i) => (
              <Link to="/blog" key={i} style={{ textDecoration: 'none' }}>
                <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 14, height: '100%' }}>
                  <div style={{ height: 160, background: 'linear-gradient(135deg, #eef3fb 0%, #dce8f8 100%)', borderRadius: 'var(--radius-md)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <svg viewBox="0 0 80 60" fill="none" width="80" height="60">
                      <circle cx="25" cy="30" r="12" fill="#3868af" opacity="0.15"/>
                      <circle cx="55" cy="20" r="8" fill="#3868af" opacity="0.1"/>
                      <rect x="15" y="40" width="50" height="3" rx="1.5" fill="#3868af" opacity="0.1"/>
                    </svg>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <span className="tag tag-blue">{post.tag}</span>
                    <span style={{ fontSize: '0.78rem', color: 'var(--gray-500)' }}>{post.date}</span>
                  </div>
                  <h3 style={{ fontSize: '0.95rem', lineHeight: 1.4 }}>{post.title}</h3>
                  <p style={{ fontSize: '0.85rem', flex: 1 }}>{post.desc}</p>
                  <span style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: '0.82rem', fontWeight: 600, color: 'var(--blue)' }}>
                    Read more
                    <svg viewBox="0 0 16 16" fill="none" width="12" height="12">
                      <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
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
