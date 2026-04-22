import { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import Layout from '../components/Layout'
import PageHero from '../components/PageHero'

const jobTitles = {
  1: 'Cloud Solutions Architect', 2: 'DevOps Engineer', 3: 'Managed Services Lead',
  4: 'IT Infrastructure Analyst', 5: 'Full Stack Engineer', 6: 'QA Automation Engineer',
  7: 'AI / ML Engineer', 8: 'Business Development Manager',
}

export default function JobApply() {
  const { id } = useParams()
  const title = jobTitles[id] || 'Open Position'
  const [sent, setSent] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', phone: '', linkedin: '', message: '' })

  const handleSubmit = e => { e.preventDefault(); setSent(true) }

  return (
    <Layout>
      <PageHero tag="Apply Now" title={`Apply for ${title}`} desc="Fill out the form below and our team will review your application." />
      <section className="section">
        <div className="container" style={{ maxWidth: 720 }}>
          {sent ? (
            <div style={{ textAlign: 'center', padding: '64px 0', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16 }}>
              <div style={{ width: 72, height: 72, borderRadius: '50%', background: '#dcfce7', color: '#16a34a', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2rem' }}>✓</div>
              <h2>Application Submitted!</h2>
              <p>Thank you for applying. We'll review your application and get back to you soon.</p>
              <Link to="/careers" className="btn btn-primary">Back to Careers</Link>
            </div>
          ) : (
            <div className="card" style={{ padding: 40 }}>
              <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
                <h2>Your Application</h2>
                {[
                  { key: 'name', label: 'Full Name', type: 'text', placeholder: 'Your full name', required: true },
                  { key: 'email', label: 'Email Address', type: 'email', placeholder: 'you@email.com', required: true },
                  { key: 'phone', label: 'Phone Number', type: 'tel', placeholder: '+1 (555) 000-0000' },
                  { key: 'linkedin', label: 'LinkedIn Profile', type: 'url', placeholder: 'https://linkedin.com/in/...' },
                ].map(f => (
                  <div key={f.key} style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                    <label style={{ fontSize: '0.85rem', fontWeight: 600 }}>{f.label}</label>
                    <input type={f.type} placeholder={f.placeholder} required={f.required}
                      value={form[f.key]} onChange={e => setForm(p => ({ ...p, [f.key]: e.target.value }))}
                      style={{ padding: '12px 16px', border: '1.5px solid var(--gray-200)', borderRadius: 'var(--radius-sm)', fontSize: '0.9rem', fontFamily: 'inherit', outline: 'none' }} />
                  </div>
                ))}
                <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                  <label style={{ fontSize: '0.85rem', fontWeight: 600 }}>Cover Letter / Message</label>
                  <textarea rows="5" placeholder="Tell us why you're a great fit..."
                    value={form.message} onChange={e => setForm(p => ({ ...p, message: e.target.value }))}
                    style={{ padding: '12px 16px', border: '1.5px solid var(--gray-200)', borderRadius: 'var(--radius-sm)', fontSize: '0.9rem', fontFamily: 'inherit', outline: 'none', resize: 'vertical' }} />
                </div>
                <button type="submit" className="btn btn-primary btn-lg" style={{ justifyContent: 'center' }}>
                  Submit Application
                </button>
              </form>
            </div>
          )}
        </div>
      </section>
    </Layout>
  )
}
