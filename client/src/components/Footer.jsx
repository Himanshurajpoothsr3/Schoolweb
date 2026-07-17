import React from 'react';
import { Link } from 'react-router-dom';
import { useSettings } from '../context/SettingsContext';

export default function Footer() {
  const { settings } = useSettings();

  const schoolName = settings?.schoolName || 'School CMS Template';
  const address = settings?.address || '128 Scholars Way, Academic Hills';
  const phone = settings?.phone || '+91 98765 43210';
  const email = settings?.email || 'info@schoolcms.demo';
  const emergencyNumber = settings?.emergencyNumber || '';
  const workingHours = settings?.workingHours || 'Mon - Fri: 8:00 AM - 2:00 PM';
  const mapsUrl = settings?.mapsUrl || '';

  return (
    <footer className="main-footer">
      <div className="container footer-grid">
        {/* Brand Information */}
        <div className="footer-brand-col">
          <h3 className="footer-title">{schoolName}</h3>
          <p className="footer-desc">
            Empowering students with knowledge, character, and skills. Dedicated to quality co-educational training and academic leadership.
          </p>
          <div className="footer-social-links">
            {settings?.facebookUrl && (
              <a href={settings.facebookUrl} target="_blank" rel="noopener noreferrer" aria-label="Facebook">
                <span className="material-icons">facebook</span>
              </a>
            )}
            {settings?.instagramUrl && (
              <a href={settings.instagramUrl} target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                <span className="material-icons">camera_alt</span>
              </a>
            )}
            {settings?.twitterUrl && (
              <a href={settings.twitterUrl} target="_blank" rel="noopener noreferrer" aria-label="Twitter">
                <span className="material-icons">alternative_email</span>
              </a>
            )}
            {settings?.youtubeUrl && (
              <a href={settings.youtubeUrl} target="_blank" rel="noopener noreferrer" aria-label="YouTube">
                <span className="material-icons">play_circle_filled</span>
              </a>
            )}
          </div>
        </div>

        {/* Quick Links */}
        <div className="footer-links-col">
          <h4 className="footer-heading">Quick Links</h4>
          <ul className="footer-links-list">
            <li><Link to="/">Home</Link></li>
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/gallery">Photo Gallery</Link></li>
            <li><Link to="/contact">Admission Inquiry</Link></li>
            <li><Link to="/admin">Administration</Link></li>
          </ul>
        </div>

        {/* Academic Modules */}
        <div className="footer-links-col">
          <h4 className="footer-heading">Academic Streams</h4>
          <ul className="footer-links-list">
            <li><span className="text-muted">Science (PCM / PCB)</span></li>
            <li><span className="text-muted">Commerce &amp; Computer Science</span></li>
            <li><span className="text-muted">Arts &amp; Humanities</span></li>
            <li><span className="text-muted">Primary Education (K-10)</span></li>
          </ul>
        </div>

        {/* Contact info and Maps */}
        <div className="footer-contact-col">
          <h4 className="footer-heading">Contact Details</h4>
          <ul className="footer-contact-list">
            <li>
              <span className="material-icons footer-icon text-primary">location_on</span>
              <span className="text-sm">{address}</span>
            </li>
            <li>
              <span className="material-icons footer-icon text-primary">phone</span>
              <span className="text-sm">{phone}</span>
            </li>
            {emergencyNumber && (
              <li>
                <span className="material-icons footer-icon text-red">emergency</span>
                <span className="text-sm">Emergency: {emergencyNumber}</span>
              </li>
            )}
            <li>
              <span className="material-icons footer-icon text-primary">email</span>
              <span className="text-sm">{email}</span>
            </li>
            <li>
              <span className="material-icons footer-icon text-primary">schedule</span>
              <span className="text-sm">{workingHours}</span>
            </li>
          </ul>

          {mapsUrl && (
            <div className="footer-map-container">
              <iframe
                title="School Location Map"
                src={mapsUrl}
                className="footer-map-frame"
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          )}
        </div>
      </div>

      {/* Copyright bottom bar */}
      <div className="footer-bottom">
        <div className="container footer-bottom-content">
          <p className="text-xs text-muted">&copy; {new Date().getFullYear()} {schoolName}. All rights reserved.</p>
          <div className="footer-bottom-links">
            <Link to="/admin" className="text-xs hover-primary">Admin Console</Link>
            <span className="bullet-dot">&bull;</span>
            <span className="text-xs text-muted">SaaS School CMS Template</span>
          </div>
        </div>
      </div>

      <style>{`
        .main-footer {
          background: #090d16;
          color: #94a3b8;
          padding-top: 80px;
          border-top: 1px solid rgba(255, 255, 255, 0.05);
        }
        .footer-grid {
          display: grid;
          grid-template-columns: 2fr 1fr 1fr 2fr;
          gap: 40px;
          padding-bottom: 60px;
        }
        @media (max-width: 1024px) {
          .footer-grid {
            grid-template-columns: 1fr 1fr;
            gap: 32px;
          }
        }
        @media (max-width: 640px) {
          .footer-grid {
            grid-template-columns: 1fr;
            gap: 24px;
          }
        }
        .footer-brand-col {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }
        .footer-title {
          font-size: 22px;
          color: #ffffff;
          font-weight: 800;
        }
        .footer-desc {
          font-size: 14px;
          line-height: 1.6;
          color: #64748b;
        }
        .footer-social-links {
          display: flex;
          gap: 12px;
          margin-top: 12px;
        }
        .footer-social-links a {
          width: 40px;
          height: 40px;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid rgba(255, 255, 255, 0.08);
          display: flex;
          align-items: center;
          justify-content: center;
          color: #94a3b8;
          transition: all var(--transition-fast);
        }
        .footer-social-links a:hover {
          background: var(--primary);
          color: #ffffff;
          border-color: var(--primary);
          transform: translateY(-4px);
        }
        .footer-heading {
          font-size: 13px;
          text-transform: uppercase;
          letter-spacing: 0.1em;
          color: #ffffff;
          margin-bottom: 24px;
          font-weight: 700;
        }
        .footer-links-list {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 12px;
        }
        .footer-links-list a {
          font-size: 14px;
          color: #64748b;
        }
        .footer-links-list a:hover {
          color: var(--primary);
          padding-left: 4px;
        }
        .footer-contact-list {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 14px;
        }
        .footer-contact-list li {
          display: flex;
          align-items: flex-start;
          gap: 12px;
        }
        .footer-icon {
          font-size: 18px;
          margin-top: 2px;
          flex-shrink: 0;
        }
        .text-red {
          color: #ef4444;
        }
        .footer-map-container {
          margin-top: 20px;
          height: 150px;
          border-radius: var(--radius-md);
          overflow: hidden;
          box-shadow: 0 8px 24px rgba(0, 0, 0, 0.2);
        }
        .footer-map-frame {
          width: 100%;
          height: 100%;
          border: 0;
        }
        .footer-bottom {
          border-top: 1px solid rgba(255, 255, 255, 0.05);
          padding: 30px 0;
          background: #06090f;
        }
        .footer-bottom-content {
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 16px;
        }
        .footer-bottom-links {
          display: flex;
          align-items: center;
          gap: 12px;
        }
        .bullet-dot {
          color: #334155;
        }
        .hover-primary:hover {
          color: var(--primary);
        }
      `}</style>
    </footer>
  );
}
