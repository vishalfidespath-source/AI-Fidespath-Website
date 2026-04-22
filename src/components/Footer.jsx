import { Link } from 'react-router-dom'
import './Footer.css'

const Logo = () => (
  <Link to="/" className="footer-logo">
    <svg viewBox="0 0 48 48" fill="none" width="32" height="32">
      <circle cx="24" cy="24" r="22" stroke="#3868af" strokeWidth="2.5"/>
      <path d="M14 24 Q24 10 34 24 Q24 38 14 24Z" fill="#3868af" opacity="0.2"/>
      <path d="M14 24 Q24 10 34 24" stroke="#3868af" strokeWidth="2.5" fill="none"/>
      <path d="M14 24 Q24 38 34 24" stroke="#3868af" strokeWidth="2" fill="none" strokeDasharray="3 2"/>
      <circle cx="24" cy="24" r="3" fill="#3868af"/>
    </svg>
    <span>FidesPath</span>
  </Link>
)

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <Logo />
            <p>Your trusted partner for onshore & offshore technology consulting. We deliver high-impact solutions designed around your goals.</p>
            <div className="footer-social">
              <a href="#" aria-label="LinkedIn" className="social-link">
                <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
                  <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z"/>
                  <circle cx="4" cy="4" r="2"/>
                </svg>
              </a>
              <a href="#" aria-label="Twitter" className="social-link">
                <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
                  <path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z"/>
                </svg>
              </a>
              <a href="#" aria-label="YouTube" className="social-link">
                <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
                  <path d="M22.54 6.42a2.78 2.78 0 00-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46a2.78 2.78 0 00-1.95 1.96A29 29 0 001 12a29 29 0 00.46 5.58A2.78 2.78 0 003.41 19.6C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 001.95-1.95A29 29 0 0023 12a29 29 0 00-.46-5.58zM9.75 15.02V8.98L15.5 12l-5.75 3.02z"/>
                </svg>
              </a>
            </div>
          </div>

          <div className="footer-links-grid">
            <div className="footer-col">
              <h4>Services</h4>
              <ul>
                <li><Link to="/cloud-services">Cloud Services</Link></li>
                <li><Link to="/managed-services">Managed Services</Link></li>
                <li><Link to="/product-engineering">Product Engineering</Link></li>
                <li><Link to="/contact">Consulting</Link></li>
              </ul>
            </div>
            <div className="footer-col">
              <h4>Company</h4>
              <ul>
                <li><Link to="/who-we-are">Who We Are</Link></li>
                <li><Link to="/about">About Us</Link></li>
                <li><Link to="/industries">Industries</Link></li>
                <li><Link to="/careers">Careers</Link></li>
              </ul>
            </div>
            <div className="footer-col">
              <h4>Resources</h4>
              <ul>
                <li><Link to="/blog">Blog</Link></li>
                <li><Link to="/tech-pov">Tech POV</Link></li>
                <li><Link to="/contact">Locations</Link></li>
                <li><Link to="/contact">Contact</Link></li>
              </ul>
            </div>
            <div className="footer-col">
              <h4>Locations</h4>
              <ul>
                <li><span>United States</span></li>
                <li><span>India</span></li>
              </ul>
              <div className="footer-contact-cta">
                <Link to="/contact" className="btn btn-primary" style={{ fontSize: '0.85rem', padding: '10px 20px' }}>
                  Get in touch
                </Link>
              </div>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} FidesPath. All rights reserved.</p>
          <div className="footer-legal">
            <Link to="/contact">Privacy Policy</Link>
            <Link to="/contact">Terms & Conditions</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
