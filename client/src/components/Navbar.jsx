import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useSettings } from '../context/SettingsContext';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { settings, theme, toggleTheme, openAdmissionModal } = useSettings();
  const { admin } = useAuth();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile drawer when location changes
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location]);

  const schoolName = settings?.schoolName || 'School CMS';
  const logoUrl = settings?.logoUrl || '';

  const activeClass = (path) => {
    return location.pathname === path 
      ? 'nav-link active-link' 
      : 'nav-link';
  };

  return (
    <>
      {/* Top Banner indicating admissions open */}
      {settings?.admissionsOpen && (
        <div className="top-banner">
          <div className="container banner-content">
            <span className="banner-badge">Admissions Open 2026-27</span>
            <span className="banner-text">Enroll your child today in our premium co-ed boarding and day school.</span>
            <button onClick={openAdmissionModal} className="banner-link-btn">Apply Now &rarr;</button>
          </div>
        </div>
      )}

      <header className={`glass-nav ${scrolled ? 'scrolled' : ''}`}>
        <div className="container nav-container">
          {/* Logo Brand */}
          <Link to="/" className="nav-brand">
            {logoUrl ? (
              <img src={logoUrl} alt={schoolName} className="nav-logo" />
            ) : (
              <div className="nav-logo-fallback">
                <span className="material-icons">school</span>
              </div>
            )}
            <div className="brand-texts">
              <span className="brand-name">{schoolName}</span>
              <span className="brand-tagline">Excellence in Education</span>
            </div>
          </Link>

          {/* Desktop Nav Items */}
          <nav className="desktop-links">
            <Link to="/" className={activeClass('/')}>Home</Link>
            <Link to="/about" className={activeClass('/about')}>About</Link>
            <Link to="/gallery" className={activeClass('/gallery')}>Gallery</Link>
            <Link to="/contact" className={activeClass('/contact')}>Contact</Link>
            
            <button onClick={openAdmissionModal} className="nav-apply-btn">Apply Online</button>

            {admin ? (
              <Link to="/admin" className="nav-admin-btn">
                <span className="material-icons text-sm">dashboard</span> Dashboard
              </Link>
            ) : (
              <Link to="/admin" className="nav-admin-btn">
                <span className="material-icons text-sm">admin_panel_settings</span> Admin
              </Link>
            )}

            <button onClick={toggleTheme} className="theme-switch" aria-label="Toggle Theme">
              <span className="material-icons">
                {theme === 'dark' ? 'light_mode' : 'dark_mode'}
              </span>
            </button>
            
            {/* Desktop Google Translate */}
            <div id="google_translate_element_desktop" className="translate-widget"></div>
          </nav>

          {/* Mobile Actions Drawer trigger */}
          <div className="mobile-actions">
            <button onClick={toggleTheme} className="theme-switch mobile-theme-btn" aria-label="Toggle Theme">
              <span className="material-icons">
                {theme === 'dark' ? 'light_mode' : 'dark_mode'}
              </span>
            </button>
            <button 
              className={`hamburger ${mobileMenuOpen ? 'open' : ''}`} 
              onClick={() => setMobileMenuOpen(prev => !prev)}
              aria-label="Open menu"
            >
              <span></span><span></span><span></span>
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        <nav className={`mobile-nav-drawer ${mobileMenuOpen ? 'open' : ''}`}>
          <div className="mobile-drawer-content">
            <Link to="/" className={activeClass('/')}>Home</Link>
            <Link to="/about" className={activeClass('/about')}>About</Link>
            <Link to="/gallery" className={activeClass('/gallery')}>Gallery</Link>
            <Link to="/contact" className={activeClass('/contact')}>Contact</Link>
            
            <button onClick={() => { setMobileMenuOpen(false); openAdmissionModal(); }} className="mobile-apply-btn">
              Apply Online
            </button>

            <Link to="/admin" className="mobile-admin-link">
              <span className="material-icons">admin_panel_settings</span> Admin Panel
            </Link>
            <div className="mobile-translate-container">
              <span className="text-xs font-bold uppercase tracking-wider text-muted">Translate Page</span>
              <div id="google_translate_element_mobile" className="translate-widget"></div>
            </div>
          </div>
        </nav>
      </header>

      {/* Styled JSX (Vanilla CSS additions for Header structure) */}
      <style>{`
        .top-banner {
          background: linear-gradient(90deg, var(--primary) 0%, var(--primary-hover) 100%);
          color: var(--text-white);
          padding: 8px 0;
          font-size: 13px;
          font-weight: 600;
          text-align: center;
          position: relative;
          z-index: 1001;
        }
        .banner-content {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 12px;
          flex-wrap: wrap;
        }
        .banner-badge {
          background: rgba(255, 255, 255, 0.2);
          padding: 2px 10px;
          border-radius: var(--radius-full);
          font-size: 11px;
          text-transform: uppercase;
          font-weight: 700;
          animation: pulse 2.5s infinite;
        }
        .banner-link-btn {
          background: transparent;
          color: white;
          text-decoration: underline;
          font-weight: 800;
          cursor: pointer;
        }
        .nav-apply-btn {
          background: var(--primary);
          color: white;
          border-radius: var(--radius-full);
          padding: 8px 20px;
          font-size: 13.5px;
          font-weight: 750;
          cursor: pointer;
          transition: all var(--transition-fast);
          box-shadow: 0 4px 12px var(--primary-glow);
        }
        .nav-apply-btn:hover {
          background: var(--primary-hover);
          transform: translateY(-1.5px);
          box-shadow: 0 6px 16px var(--primary-glow);
        }
        .mobile-apply-btn {
          background: var(--primary);
          color: white;
          border-radius: var(--radius-md);
          padding: 12px 24px;
          font-size: 15px;
          font-weight: 750;
          cursor: pointer;
          width: 100%;
          text-align: center;
          margin-bottom: 8px;
        }
        .glass-nav {
          padding: 16px 0;
          background: transparent;
          border-bottom: 1px solid transparent;
        }
        .glass-nav.scrolled {
          padding: 12px 0;
        }
        .nav-container {
          display: flex;
          align-items: center;
          justify-content: space-between;
        }
        .nav-brand {
          display: flex;
          align-items: center;
          gap: 12px;
        }
        .nav-logo {
          height: 48px;
          width: auto;
          object-fit: contain;
        }
        .nav-logo-fallback {
          width: 44px;
          height: 44px;
          border-radius: var(--radius-md);
          background: var(--primary-glow);
          color: var(--primary);
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .brand-texts {
          display: flex;
          flex-direction: column;
        }
        .brand-name {
          font-family: var(--font-display);
          font-weight: 900;
          font-size: 20px;
          color: var(--text-main);
          letter-spacing: -0.02em;
          line-height: 1.1;
        }
        .brand-tagline {
          font-size: 10px;
          text-transform: uppercase;
          letter-spacing: 0.1em;
          color: var(--text-muted);
          font-weight: 700;
          margin-top: 2px;
        }
        .desktop-links {
          display: flex;
          align-items: center;
          gap: 28px;
        }
        .nav-link {
          font-weight: 600;
          font-size: 14px;
          color: var(--text-secondary);
          position: relative;
          padding: 8px 0;
        }
        .nav-link::after {
          content: '';
          position: absolute;
          bottom: 0; left: 0;
          width: 0; height: 2px;
          background: var(--primary);
          border-radius: 99px;
          transition: width var(--transition-fast);
        }
        .nav-link:hover::after,
        .active-link::after {
          width: 100%;
        }
        .nav-link:hover,
        .active-link {
          color: var(--primary);
        }
        .nav-admin-btn {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 8px 18px;
          border-radius: var(--radius-full);
          border: 1.5px solid rgba(239, 68, 68, 0.4);
          background: rgba(239, 68, 68, 0.05);
          color: #ef4444;
          font-size: 12px;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.04em;
        }
        .nav-admin-btn:hover {
          background: rgba(239, 68, 68, 0.15);
          border-color: #ef4444;
          transform: translateY(-2px);
        }
        .mobile-actions {
          display: none;
          align-items: center;
          gap: 16px;
        }
        .hamburger {
          display: flex;
          flex-direction: column;
          gap: 5px;
          width: 32px;
          background: transparent;
          cursor: pointer;
        }
        .hamburger span {
          display: block;
          width: 100%;
          height: 2.5px;
          background: var(--text-secondary);
          border-radius: 2px;
          transition: all var(--transition-fast);
        }
        .hamburger.open span:nth-child(1) { transform: translateY(7.5px) rotate(45deg); background: var(--primary); }
        .hamburger.open span:nth-child(2) { opacity: 0; }
        .hamburger.open span:nth-child(3) { transform: translateY(-7.5px) rotate(-45deg); background: var(--primary); }
        
        .mobile-nav-drawer {
          position: fixed;
          top: 110px; /* Offset to cover space below nav bar */
          right: -100%;
          width: 300px;
          bottom: 0;
          background: var(--bg-surface);
          border-left: 1px solid var(--border-light);
          box-shadow: var(--shadow-medium);
          z-index: 999;
          transition: right var(--transition-normal);
          padding: 32px;
        }
        .mobile-nav-drawer.open {
          right: 0;
        }
        .mobile-drawer-content {
          display: flex;
          flex-direction: column;
          gap: 20px;
        }
        .mobile-drawer-content .nav-link {
          font-size: 18px;
          border-bottom: 1px solid var(--border-light);
          padding-bottom: 10px;
        }
        .mobile-admin-link {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 16px;
          font-weight: 700;
          color: #ef4444;
          margin-top: 10px;
        }
        .mobile-translate-container {
          margin-top: 20px;
          display: flex;
          flex-direction: column;
          gap: 8px;
        }
        .translate-widget {
          min-width: 100px;
          height: 30px;
        }
        @media (max-width: 820px) {
          .desktop-links { display: none; }
          .mobile-actions { display: flex; }
        }
      `}</style>
    </>
  );
}
