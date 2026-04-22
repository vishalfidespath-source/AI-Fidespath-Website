import { useState } from 'react'
import Layout from '../components/Layout'
import PageHero from '../components/PageHero'
import './Contact.css'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', company: '', message: '' })
  const [sent, setSent] = useState(false)

  const handleSubmit = e => {
    e.preventDefault()
    setSent(true)
  }

  return (
    <Layout>
      <PageHero
        tag="Contact Us"
        title="Let's Build Something Great Together"
        desc="Have a project in mind? We'd love to hear about it. Reach out and our team will get back to you within 24 hours."
      />

      <section className="section">
        <div className="container">
          <div className="contact-grid">
            <div className="contact-form-wrap">
              {sent ? (
                <div className="contact-success">
                  <div className="contact-success-icon">✓</div>
                  <h3>Message sent!</h3>
                  <p>Thank you for reaching out. We'll get back to you within 24 hours.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="contact-form">
                  <h2>Send us a message</h2>
                  <div className="form-row">
                    <div className="form-group">
                      <label>Full Name</label>
                      <input type="text" placeholder="Your name" required
                        value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} />
                    </div>
                    <div className="form-group">
                      <label>Email Address</label>
                      <input type="email" placeholder="you@company.com" required
                        value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} />
                    </div>
                  </div>
                  <div className="form-group">
                    <label>Company</label>
                    <input type="text" placeholder="Your company name"
                      value={form.company} onChange={e => setForm(f => ({ ...f, company: e.target.value }))} />
                  </div>
                  <div className="form-group">
                    <label>Message</label>
                    <textarea rows="5" placeholder="Tell us about your project..." required
                      value={form.message} onChange={e => setForm(f => ({ ...f, message: e.target.value }))} />
                  </div>
                  <button type="submit" className="btn btn-primary btn-lg" style={{ width: '100%', justifyContent: 'center' }}>
                    Send Message
                    <svg viewBox="0 0 16 16" fill="none" width="14" height="14">
                      <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                    </svg>
                  </button>
                </form>
              )}
            </div>

            <div className="contact-info">
              <div className="contact-info-card">
                <h3>Get in touch</h3>
                <div className="contact-info-items">
                  {[
                    { icon: '📍', label: 'United States', value: 'New York, NY, USA' },
                    { icon: '📍', label: 'India', value: 'Hyderabad, Telangana' },
                    { icon: '✉️', label: 'Email', value: 'hello@fidespath.com' },
                    { icon: '📞', label: 'Phone', value: '+1 (800) FIDESPATH' },
                  ].map((item, i) => (
                    <div key={i} className="contact-info-item">
                      <span className="contact-info-icon">{item.icon}</span>
                      <div>
                        <div className="contact-info-label">{item.label}</div>
                        <div className="contact-info-value">{item.value}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="contact-social-card">
                <h4>Follow us</h4>
                <div className="contact-social-links">
                  {['LinkedIn', 'Twitter', 'YouTube'].map(s => (
                    <a key={s} href="#" className="contact-social-link">{s}</a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  )
}
