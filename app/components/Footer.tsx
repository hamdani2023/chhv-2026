import React from 'react';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Topics', href: '#topics' },
    { label: 'Submission', href: '#submission' },
    { label: 'Important Dates', href: '#important-dates' },
    { label: 'Contact', href: '#contact' },
  ];

  const committees = [
    { label: 'Honorary Presidency', href: '#honorary' },
    { label: 'Chair Committee', href: '#chair' },
    { label: 'Scientific Committee', href: '#scientific' },
    { label: 'Organizing Committee', href: '#organizational' },
  ];

  const socialLinks = [
    { 
      name: 'Email', 
      icon: '📧', 
      href: 'mailto:cvhv2026@gmail.com',
      label: 'cvhv2026@gmail.com'
    },
    { 
      name: 'LinkedIn', 
      icon: '💼', 
      href: '#',
      label: 'LinkedIn'
    },
    { 
      name: 'ResearchGate', 
      icon: '🔬', 
      href: '#',
      label: 'ResearchGate'
    },
    { 
      name: 'Twitter', 
      icon: '🐦', 
      href: '#',
      label: 'Twitter'
    },
  ];

  return (
    <footer className="footer">
      {/* Main Footer Content */}
      <div className="footer-main">
        <div className="footer-container">
          <div className="footer-grid">
            {/* About Section */}
            <div className="footer-section">
              <div className="footer-logo">
                <div className="logo-icon">🌱</div>
                <div className="logo-text">
                  <h3>GCGH 2026</h3>
                  <p>Green Chemistry & Green Hydrogen</p>
                </div>
              </div>
              <p className="footer-description">
                The 1st National Seminar on Green Chemistry and Green Hydrogen, 
                dedicated to advancing sustainable scientific research and innovation in Algeria.
              </p>
              <div className="footer-location">
                <span className="location-icon">📍</span>
                <div>
                  <p className="location-name">Tissemsilt University</p>
                  <p className="location-detail">Ahmed Ben Yahia Elwancharissi, Algeria</p>
                </div>
              </div>
            </div>

            {/* Quick Links */}
            <div className="footer-section">
              <h4 className="footer-heading">Quick Links</h4>
              <ul className="footer-links">
                {quickLinks.map((link, index) => (
                  <li key={index}>
                    <a href={link.href} className="footer-link">
                      <span className="link-arrow">→</span>
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Committees */}
            <div className="footer-section">
              <h4 className="footer-heading">Committees</h4>
              <ul className="footer-links">
                {committees.map((link, index) => (
                  <li key={index}>
                    <a href={link.href} className="footer-link">
                      <span className="link-arrow">→</span>
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact & Social */}
            <div className="footer-section">
              <h4 className="footer-heading">Connect With Us</h4>
              <div className="footer-contact">
                <div className="contact-item">
                  <span className="contact-icon">📧</span>
                  <a href="mailto:cvhv2026@gmail.com" className="contact-link">
                    cvhv2026@gmail.com
                  </a>
                </div>
                <div className="contact-item">
                  <span className="contact-icon">🌐</span>
                  <a 
                    href="https://www.univ-tissemsilt.dz" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="contact-link"
                  >
                    univ-tissemsilt.dz
                  </a>
                </div>
                <div className="contact-item">
                  <span className="contact-icon">📅</span>
                  <span className="contact-text">June 7, 2026</span>
                </div>
              </div>

              {/* Social Links */}
              <div className="footer-social">
                {socialLinks.map((social, index) => (
                  <a
                    key={index}
                    href={social.href}
                    className="social-link"
                    target={social.href.startsWith('http') ? '_blank' : '_self'}
                    rel={social.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                    aria-label={social.name}
                    title={social.label}
                  >
                    <span className="social-icon">{social.icon}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="footer-bottom">
        <div className="footer-container">
          <div className="footer-bottom-content">
            <div className="copyright">
              <p className="copyright-text">
                © GCGH-2026. All rights reserved.
              </p>
              <p className="developer-credit">
                Designed & Developed by <span className="developer-name">Dr. HAMDANI M</span>  - Feb 2026
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="footer-decoration">
        <div className="decoration-orb decoration-orb-1"></div>
        <div className="decoration-orb decoration-orb-2"></div>
        <div className="decoration-orb decoration-orb-3"></div>
      </div>
    </footer>
  );
};

export default Footer;