import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

import '../styles/Navigation.css';

const navLinks = [
  { path: '/announcement', label: 'Our Story' },
  { path: '/date-reveal',  label: 'Our Date' },
  { path: '/celebrations', label: 'Celebrations' },
  { path: '/venue',        label: 'Venue' },
  { path: '/invitation',   label: 'Invitation' },
  { path: '/personal-invitation', label: 'Your Card' },
  { path: '/celebration',  label: 'Celebrate' },
];

const Navigation: React.FC = () => {
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (menuOpen) document.body.style.overflow = 'hidden';
    else document.body.style.overflow = '';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  return (
    <nav className={`main-nav ${scrolled ? 'scrolled' : ''}`} role="navigation" aria-label="Main navigation">
      <div className="nav-brand">
        <Link to="/announcement" className="nav-logo" aria-label="Go to announcement">
          <span className="nav-logo-ornament">✦</span>
          <span className="nav-logo-hindi">मनीषा &amp; श्रवण</span>
<span className="nav-logo-en">Manisha &amp; Shravan</span>
        </Link>
      </div>

      <ul className="nav-links" role="list">
        {navLinks.map((link) => (
          <li key={link.path}>
            <Link
              to={link.path}
              className={`nav-link ${location.pathname === link.path ? 'active' : ''}`}
              aria-current={location.pathname === link.path ? 'page' : undefined}
            >
              {link.label}
              <span className="nav-link-underline" />
            </Link>
          </li>
        ))}
      </ul>

      <div className="nav-actions">
        <button
          className={`nav-hamburger ${menuOpen ? 'open' : ''}`}
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>

      {/* Mobile overlay */}
      <div
        className={`nav-overlay ${menuOpen ? 'active' : ''}`}
        onClick={() => setMenuOpen(false)}
        aria-hidden="true"
      />

      {/* Mobile menu */}
      <div className={`nav-mobile-menu ${menuOpen ? 'open' : ''}`} role="dialog" aria-modal="true" aria-label="Navigation menu">
        <div className="nmm-header">
         <span className="nmm-title">मनीषा &amp; श्रवण</span>
          <button className="nav-close" onClick={() => setMenuOpen(false)} aria-label="Close menu">✕</button>
        </div>
        <div className="nmm-ornament" aria-hidden="true">✦ ✦ ✦</div>
        <ul role="list">
          {navLinks.map((link, i) => (
            <li key={link.path} style={{ animationDelay: `${i * 0.06}s` }}>
              <Link
                to={link.path}
                className={`nav-mobile-link ${location.pathname === link.path ? 'active' : ''}`}
                aria-current={location.pathname === link.path ? 'page' : undefined}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
};

export default Navigation;
