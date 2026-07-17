import React from 'react';
import { useSettings } from '../context/SettingsContext';
import SEO from '../components/SEO';

export default function AboutPage() {
  const { settings } = useSettings();

  const schoolName = settings?.schoolName || 'Oakridge International School';
  const aboutUs = settings?.aboutUs || 'We deliver CBSE/ICSE aligned courses focusing on science, maths, arts, and robotics.';
  const history = settings?.history || 'Established in 2011, Oakridge was founded with a vision to redefine school schooling.';
  const vision = settings?.vision || 'To build a community of innovative scholars, creative leaders, and compassionate citizens.';
  const mission = settings?.mission || 'To provide adaptive technology-driven learning environments, maintain low teacher ratios, and encourage experiential growth.';

  return (
    <>
      <SEO title="About Our Academy" description={aboutUs} />

      {/* Hero Banner */}
      <section className="about-hero">
        <div className="container animate-slide">
          <span className="subtitle">Discover Our Legacy</span>
          <h1 className="title">About {schoolName}</h1>
          <p className="description">Dedicated to cultivating academic leaders, creative thinkers, and global scholars.</p>
        </div>
      </section>

      {/* History & Core parameters */}
      <section className="about-details section-padding">
        <div className="container details-grid">
          <div className="details-text">
            <span className="section-subtitle">Since 2011</span>
            <h2 className="section-title">Our History &amp; Legacy</h2>
            <p className="paragraph">{history}</p>
            <p className="paragraph">{aboutUs}</p>
          </div>
          <div className="details-card-block">
            <div className="details-image-mask">
              <img 
                src="https://images.unsplash.com/photo-1541339907198-e08756dedf3f?q=80&w=800" 
                alt="School Main Campus Building" 
                className="details-img" 
              />
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission Core Cards */}
      <section className="vision-mission-section section-padding">
        <div className="container vision-grid">
          <div className="vision-card glass-card">
            <div className="card-icon-circle">
              <span className="material-icons">visibility</span>
            </div>
            <h3>Our Vision</h3>
            <p>{vision}</p>
          </div>
          <div className="vision-card glass-card">
            <div className="card-icon-circle">
              <span className="material-icons">track_changes</span>
            </div>
            <h3>Our Mission</h3>
            <p>{mission}</p>
          </div>
        </div>
      </section>

      {/* Strategic Core Values */}
      <section className="core-values-section section-padding">
        <div className="container">
          <div className="text-center-wrapper">
            <span className="section-subtitle">Core Pillars</span>
            <h2 className="section-title">What Defines Our Culture</h2>
          </div>

          <div className="grid-3">
            <div className="value-item glass-card">
              <span className="val-num">01</span>
              <h4>Intellectual Integrity</h4>
              <p>Promoting honesty, rigorous scientific inquiry, and independent analytical reasoning in every grade.</p>
            </div>
            <div className="value-item glass-card">
              <span className="val-num">02</span>
              <h4>Global Citizenship</h4>
              <p>Encouraging cultural empathy, environmental awareness, and active civic responsibility in our students.</p>
            </div>
            <div className="value-item glass-card">
              <span className="val-num">03</span>
              <h4>Adaptive Innovation</h4>
              <p>Harnessing digital tools, robotics labs, and smart classrooms to prepare scholars for a tech-driven future.</p>
            </div>
          </div>
        </div>
      </section>

      <style>{`
        .about-hero {
          background: linear-gradient(135deg, var(--bg-surface) 0%, var(--bg-app) 100%);
          padding: 80px 0;
          border-bottom: 1px solid var(--border-light);
          text-align: center;
        }
        .about-hero .subtitle {
          font-size: 11px;
          text-transform: uppercase;
          color: var(--primary);
          font-weight: 800;
          letter-spacing: 0.15em;
        }
        .about-hero .title {
          font-size: 44px;
          font-weight: 900;
          color: var(--text-main);
          margin: 12px 0 16px;
        }
        .about-hero .description {
          max-width: 600px;
          margin: 0 auto;
          color: var(--text-secondary);
          font-size: 16px;
        }

        /* History details block */
        .details-grid {
          display: grid;
          grid-template-columns: 1.1fr 0.9fr;
          gap: 60px;
          align-items: center;
        }
        .details-text {
          display: flex;
          flex-direction: column;
          gap: 20px;
        }
        .paragraph {
          font-size: 15px;
          line-height: 1.7;
          color: var(--text-secondary);
        }
        .details-image-mask {
          border-radius: var(--radius-xl);
          overflow: hidden;
          box-shadow: var(--shadow-medium);
          border: 4px solid var(--bg-surface);
        }
        .details-img {
          width: 100%;
          height: auto;
          display: block;
        }
        @media (max-width: 820px) {
          .details-grid {
            grid-template-columns: 1fr;
            gap: 40px;
          }
        }

        /* Vision & Mission section */
        .vision-mission-section {
          background: var(--bg-surface-glass);
          border-top: 1px solid var(--border-glass);
          border-bottom: 1px solid var(--border-glass);
        }
        .vision-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 32px;
        }
        .vision-card {
          padding: 40px;
          display: flex;
          flex-direction: column;
          gap: 16px;
        }
        .card-icon-circle {
          width: 54px;
          height: 54px;
          border-radius: 50%;
          background: var(--primary-glow);
          color: var(--primary);
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .vision-card h3 {
          font-size: 22px;
          font-weight: 800;
        }
        .vision-card p {
          font-size: 14px;
          color: var(--text-secondary);
          line-height: 1.6;
        }
        @media (max-width: 768px) {
          .vision-grid {
            grid-template-columns: 1fr;
          }
        }

        /* Core values list */
        .value-item {
          padding: 36px 30px;
          position: relative;
        }
        .val-num {
          font-size: 32px;
          font-weight: 900;
          color: var(--primary-glow);
          display: block;
          margin-bottom: 16px;
          font-family: var(--font-display);
        }
        .value-item h4 {
          font-size: 18px;
          font-weight: 800;
          margin-bottom: 12px;
        }
        .value-item p {
          font-size: 13px;
          color: var(--text-secondary);
          line-height: 1.5;
        }
      `}</style>
    </>
  );
}
