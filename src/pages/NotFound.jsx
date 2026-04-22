import { Link } from 'react-router-dom'
import Layout from '../components/Layout'

export default function NotFound() {
  return (
    <Layout>
      <div style={{ minHeight: '60vh', display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: '80px 24px' }}>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 20 }}>
          <div style={{ fontSize: '6rem', fontWeight: 800, color: 'var(--gray-200)', lineHeight: 1 }}>404</div>
          <h1 style={{ fontSize: '2rem' }}>Page not found</h1>
          <p style={{ maxWidth: 400, color: 'var(--gray-500)' }}>The page you're looking for doesn't exist or has been moved.</p>
          <Link to="/" className="btn btn-primary btn-lg">Go back home</Link>
        </div>
      </div>
    </Layout>
  )
}
