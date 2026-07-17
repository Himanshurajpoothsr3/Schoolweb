import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { useSettings } from '../context/SettingsContext';
import SEO from '../components/SEO';
import { GridSkeleton } from '../components/Skeleton';

export default function Home() {
  const { settings, openAdmissionModal } = useSettings();
  const [announcements, setAnnouncements] = useState([]);
  const [teachers, setTeachers] = useState([]);
  const [gallery, setGallery] = useState([]);
  const [loadingData, setLoadingData] = useState(true);

  // FAQ state
  const [activeFaq, setActiveFaq] = useState(null);

  // Lightbox state
  const [lightboxImg, setLightboxImg] = useState(null);

  const schoolName = settings?.schoolName || 'Oakridge International School';
  const aboutUs = settings?.aboutUs || 'We deliver CBSE/ICSE aligned courses focusing on science, maths, arts, and robotics in a green, state-of-the-art campus.';
  const principalName = settings?.principalName || 'Dr. Evelyn Sterling';
  const principalMsg = settings?.principalMessage || 'Welcome to our generic school platform. We build strong global leaders through academic excellence and personal growth.';
  const principalPhoto = settings?.principalPhotoUrl || 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=600';

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoadingData(true);
        const [annRes, teachRes, galRes] = await Promise.all([
          axios.get('/api/announcements'),
          axios.get('/api/teachers'),
          axios.get('/api/gallery')
        ]);

        if (annRes.data.success) {
          // Take first 3 announcements, sorted by pinned first, then priority, then newest
          setAnnouncements(annRes.data.data.slice(0, 3));
        }
        if (teachRes.data.success) {
          // Take first 4 teachers
          setTeachers(teachRes.data.data.slice(0, 4));
        }
        if (galRes.data.success) {
          // Take first 4 images
          setGallery(galRes.data.data.slice(0, 4));
        }
      } catch (err) {
        console.error('Home Page Data Fetching Error:', err);
      } finally {
        setLoadingData(false);
      }
    };

    fetchData();
  }, []);

  const toggleFaq = (index) => {
    setActiveFaq(prev => prev === index ? null : index);
  };

  const openLightbox = (url) => {
    setLightboxImg(url);
  };

  const closeLightbox = () => {
    setLightboxImg(null);
  };

  // Hardcoded premium achievements for CBSE/ICSE theme
  const achievements = [
    { title: '100% Board Success', desc: 'Outstanding CBSE/ICSE results with 64% students scoring above 90% in 2025.' },
    { title: 'Robotics Champions', desc: 'First prize winners at the National STEM Innovation Summit 2026.' },
    { title: 'Green Campus Award', desc: 'Consistently recognized for ecological maintenance and sustainable practices.' }
  ];

  // School Facilities
  const facilities = [
    { icon: 'science', name: 'Advanced Labs', desc: 'State-of-the-art Physics, Chemistry, Biology and robotics equipment.' },
    { icon: 'menu_book', name: 'Digital Library', desc: 'Over 25,000 physical volumes and direct logs to global research journals.' },
    { icon: 'sports_soccer', name: 'Elite Sports Complex', desc: 'Full football field, synthetic running tracks, and indoor basketball court.' },
    { icon: 'palette', name: 'Performing Arts Center', desc: 'Sound-proof music chambers, drama theaters, and art studios.' }
  ];

  // Testimonials
  const testimonials = [
    {
      text: "Choosing Oakridge was the best decision for my daughter. The school is not just about books; the research labs and debate clubs helped her secure admissions at a top university abroad.",
      author: "Mr. Rajeev Mehta",
      role: "Parent of Alumna (Grade 12)",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=150"
    },
    {
      text: "The tech integration, smart boards, and robotics training here are amazing. The teachers support every student's learning speed individually. It feels like a futuristic learning environment.",
      author: "Ananya Goel",
      role: "Class 11 Student (STEM)",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=150"
    }
  ];

  // FAQs
  const faqs = [
    { q: "What is the teacher-to-student ratio at Oakridge?", a: "We maintain a strict 12:1 student-to-teacher ratio to ensure personalized guidance, active class participation, and focused performance monitoring for every scholar." },
    { q: "Are admission transfers allowed mid-term?", a: "Yes, mid-term admission transfers are accepted subject to vacancy in the respective grades, credit matching of preceding curricula, and evaluation results." },
    { q: "Does the school provide transport facilities?", a: "Oakridge offers GPS-tracked bus transport facilities across major neighborhoods. Every vehicle is staffed with experienced drivers, conductors, and guards." }
  ];

  return (
    <>
      <SEO title="" description={aboutUs} />

      {/* 1. HERO SECTION */}
      <section className="hero-section">
        <div className="hero-bubble-wrapper">
          <div className="hero-bubble" style={{ width: '400px', height: '400px', top: '-10%', left: '-5%' }}></div>
          <div className="hero-bubble" style={{ width: '600px', height: '600px', bottom: '-20%', right: '-10%' }}></div>
        </div>

        <div className="container hero-container animate-fade">
          <div className="hero-content-block">
            {settings?.admissionsOpen && (
              <span className="hero-badge animate-pulse-badge">
                <span className="badge-dot"></span> Admissions Open 2026-27
              </span>
            )}
            <h1 className="hero-title">Shaping Thinkers. Nurturing Leaders.</h1>
            <p className="hero-desc">{aboutUs}</p>
            <div className="hero-cta-row">
              <button onClick={openAdmissionModal} className="btn btn-primary">Apply Online</button>
              <Link to="/about" className="btn btn-secondary">Explore Academy &rarr;</Link>
            </div>
          </div>
          <div className="hero-image-block">
            <div className="hero-image-mask">
              <img 
                src="https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=800" 
                alt="Students studying on campus" 
                className="hero-main-img" 
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. STATS OVERVIEW */}
      <section className="stats-section">
        <div className="container stats-grid">
          <div className="stat-card glass-card">
            <div className="stat-value">15+</div>
            <div className="stat-label">Years of Legacy</div>
          </div>
          <div className="stat-card glass-card">
            <div className="stat-value">1,500+</div>
            <div className="stat-label">Active Scholars</div>
          </div>
          <div className="stat-card glass-card">
            <div className="stat-value">120+</div>
            <div className="stat-label">Elite Educators</div>
          </div>
          <div className="stat-card glass-card">
            <div className="stat-value">100%</div>
            <div className="stat-label">Board Success Rate</div>
          </div>
        </div>
      </section>

      {/* 3. PRINCIPAL MESSAGE */}
      <section className="principal-section section-padding">
        <div className="container principal-grid">
          <div className="principal-image-wrap">
            <div className="principal-frame">
              <img src={principalPhoto} alt={principalName} className="principal-photo" />
              <div className="principal-name-tag">
                <h4>{principalName}</h4>
                <p>Principal Director</p>
              </div>
            </div>
          </div>
          <div className="principal-content-wrap">
            <span className="section-subtitle">Leadership Message</span>
            <h2 className="section-title">Nurturing a Vision of Academic Excellence</h2>
            <p className="principal-text">"{principalMsg}"</p>
            <div className="principal-signature-block">
              <p className="signature-name">{principalName}</p>
              <p className="signature-title">Principal, Ed.D.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. FACILITIES */}
      <section className="facilities-section section-padding">
        <div className="container">
          <div className="text-center-wrapper">
            <span className="section-subtitle">World-class infrastructure</span>
            <h2 className="section-title">Designed for Holistic Learning</h2>
            <p className="section-desc">We offer modern, state-of-the-art facilities to foster academic growth, creativity, physical education, and robotics.</p>
          </div>

          <div className="grid-4">
            {facilities.map((fac, idx) => (
              <div key={idx} className="facility-card glass-card">
                <div className="facility-icon-wrap">
                  <span className="material-icons">{fac.icon}</span>
                </div>
                <h3 className="facility-name">{fac.name}</h3>
                <p className="facility-desc">{fac.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. ANNOUNCEMENTS / NOTICES */}
      <section className="announcements-section section-padding">
        <div className="container">
          <div className="section-header-row">
            <div>
              <span className="section-subtitle font-bold text-primary">Notice Board</span>
              <h2 className="section-title">Latest School Announcements</h2>
            </div>
            <Link to="/about" className="btn btn-secondary btn-sm">All News</Link>
          </div>

          {loadingData ? (
            <GridSkeleton count={3} />
          ) : announcements.length === 0 ? (
            <div className="empty-state glass-card">
              <span className="material-icons">info</span>
              <p>No active announcements found at this time.</p>
            </div>
          ) : (
            <div className="grid-3">
              {announcements.map((ann) => (
                <article key={ann._id} className={`ann-card glass-card ${ann.pinned ? 'ann-pinned' : ''}`}>
                  <div className="ann-header">
                    <span className="ann-category">{ann.cat}</span>
                    <span className="ann-time">{ann.date} {ann.time}</span>
                  </div>
                  <h3 className="ann-title">{ann.title}</h3>
                  <p className="ann-desc">{ann.desc}</p>
                  {ann.link && (
                    <a href={ann.link} className="ann-link">
                      {ann.linkText || 'Read More'} <span className="material-icons">arrow_forward</span>
                    </a>
                  )}
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 6. TEACHERS SECTION */}
      <section className="teachers-section section-padding">
        <div className="container">
          <div className="text-center-wrapper">
            <span className="section-subtitle">Academic Team</span>
            <h2 className="section-title">Meet Our Senior Faculty</h2>
            <p className="section-desc">Dedicated educators and curriculum experts committed to training global thinkers and leaders.</p>
          </div>

          {loadingData ? (
            <GridSkeleton count={4} />
          ) : teachers.length === 0 ? (
            <div className="empty-state glass-card">
              <span className="material-icons">people</span>
              <p>Faculty details are being uploaded. Please check back later.</p>
            </div>
          ) : (
            <div className="grid-4">
              {teachers.map((t) => (
                <div key={t._id} className="teacher-card glass-card">
                  <div className="teacher-img-wrap">
                    <img 
                      src={t.photoUrl || 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=300'} 
                      alt={t.name} 
                      className="teacher-photo" 
                      onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=300'; }}
                    />
                  </div>
                  <div className="teacher-details">
                    <h3 className="teacher-name">{t.name}</h3>
                    <p className="teacher-subject">{t.subject} &bull; <span className="text-muted">{t.designation}</span></p>
                    <p className="teacher-qual">{t.qualification}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 7. GALLERY PREVIEW */}
      <section className="gallery-section section-padding">
        <div className="container">
          <div className="section-header-row">
            <div>
              <span className="section-subtitle">Visual Tour</span>
              <h2 className="section-title">Life on Campus</h2>
            </div>
            <Link to="/gallery" className="btn btn-secondary btn-sm">Full Gallery</Link>
          </div>

          {loadingData ? (
            <GridSkeleton count={4} />
          ) : gallery.length === 0 ? (
            <div className="empty-state glass-card">
              <span className="material-icons">photo_library</span>
              <p>Photo assets are currently being updated.</p>
            </div>
          ) : (
            <div className="grid-4">
              {gallery.map((img) => (
                <div key={img._id} className="gallery-preview-item glass-card" onClick={() => openLightbox(img.url)}>
                  <img src={img.url} alt={img.caption} className="gallery-thumb" />
                  <div className="gallery-caption-overlay">
                    <span className="caption-title">{img.caption}</span>
                    <span className="caption-sub">{img.sub}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 8. TESTIMONIALS */}
      <section className="testimonials-section section-padding">
        <div className="container">
          <div className="text-center-wrapper">
            <span className="section-subtitle">Testimonials</span>
            <h2 className="section-title">What Our Community Says</h2>
          </div>

          <div className="grid-2">
            {testimonials.map((t, idx) => (
              <div key={idx} className="testimonial-card glass-card">
                <div className="testimonial-quotes">&ldquo;</div>
                <p className="testimonial-text">{t.text}</p>
                <div className="testimonial-author">
                  <img src={t.avatar} alt={t.author} className="testimonial-avatar" />
                  <div>
                    <span className="testimonial-name">{t.author}</span>
                    <span className="testimonial-role">{t.role}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. FAQ ACCORDION */}
      <section className="faq-section section-padding">
        <div className="container faq-container-width">
          <div className="text-center-wrapper">
            <span className="section-subtitle">Information desk</span>
            <h2 className="section-title">Frequently Asked Questions</h2>
          </div>

          <div className="faq-list glass-card">
            {faqs.map((faq, idx) => (
              <div key={idx} className="faq-item">
                <div className="faq-question" onClick={() => toggleFaq(idx)}>
                  <span>{faq.q}</span>
                  <span className="material-icons">
                    {activeFaq === idx ? 'expand_less' : 'expand_more'}
                  </span>
                </div>
                <div className={`faq-answer ${activeFaq === idx ? 'open' : ''}`}>
                  <p>{faq.a}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 10. LIGHTBOX */}
      {lightboxImg && (
        <div className="lightbox-overlay" onClick={closeLightbox}>
          <button className="lightbox-close" onClick={closeLightbox}>&times;</button>
          <img src={lightboxImg} alt="Enlarged Campus View" className="lightbox-image" />
        </div>
      )}

      {/* Styled JSX details for Home Layout */}
      <style>{`
        /* Hero Styling */
        .hero-section {
          position: relative;
          padding: 100px 0;
          overflow: hidden;
          min-height: 80vh;
          display: flex;
          align-items: center;
        }
        .hero-container {
          display: grid;
          grid-template-columns: 1.2fr 0.8fr;
          gap: 60px;
          align-items: center;
          position: relative;
          z-index: 1;
        }
        .hero-content-block {
          display: flex;
          flex-direction: column;
          gap: 24px;
        }
        .hero-badge {
          align-self: flex-start;
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 6px 16px;
          border-radius: var(--radius-full);
          background: var(--primary-glow);
          border: 1px solid rgba(37, 99, 251, 0.3);
          color: var(--primary);
          font-size: 11px;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }
        .badge-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: var(--primary);
          display: inline-block;
        }
        .animate-pulse-badge {
          animation: badge-pulsation 2s infinite;
        }
        @keyframes badge-pulsation {
          0%, 100% { box-shadow: 0 0 0 0 rgba(37, 99, 251, 0.4); }
          50% { box-shadow: 0 0 0 8px rgba(37, 99, 251, 0); }
        }
        .hero-title {
          font-size: 54px;
          font-weight: 900;
          letter-spacing: -0.02em;
          color: var(--text-main);
          line-height: 1.15;
        }
        .hero-desc {
          font-size: 18px;
          color: var(--text-secondary);
          line-height: 1.6;
        }
        .hero-cta-row {
          display: flex;
          gap: 16px;
          margin-top: 10px;
        }
        .hero-image-block {
          display: flex;
          justify-content: center;
        }
        .hero-image-mask {
          border-radius: var(--radius-xl);
          overflow: hidden;
          box-shadow: var(--shadow-glow);
          transform: rotate(2deg);
          transition: transform var(--transition-spring);
          border: 4px solid var(--bg-surface);
        }
        .hero-image-mask:hover {
          transform: rotate(0deg) scale(1.02);
        }
        .hero-main-img {
          width: 100%;
          height: auto;
          object-fit: cover;
          display: block;
        }
        @media (max-width: 968px) {
          .hero-container {
            grid-template-columns: 1fr;
            text-align: center;
          }
          .hero-badge {
            align-self: center;
          }
          .hero-title {
            font-size: 40px;
          }
          .hero-cta-row {
            justify-content: center;
          }
          .hero-image-block {
            margin-top: 40px;
          }
        }

        /* Stats Grid */
        .stats-section {
          margin-top: -40px;
          position: relative;
          z-index: 10;
        }
        .stats-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 24px;
        }
        @media (max-width: 820px) {
          .stats-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }
        @media (max-width: 480px) {
          .stats-grid {
            grid-template-columns: 1fr;
          }
        }

        /* Principal Section */
        .principal-section {
          background: var(--bg-surface-glass);
          border-top: 1px solid var(--border-glass);
          border-bottom: 1px solid var(--border-glass);
        }
        .principal-grid {
          display: grid;
          grid-template-columns: 0.9fr 1.1fr;
          gap: 60px;
          align-items: center;
        }
        .principal-image-wrap {
          display: flex;
          justify-content: center;
        }
        .principal-frame {
          position: relative;
          border-radius: var(--radius-lg);
          overflow: hidden;
          box-shadow: var(--shadow-medium);
          border: 4px solid var(--bg-surface);
        }
        .principal-photo {
          width: 100%;
          max-width: 360px;
          height: auto;
          object-fit: cover;
          display: block;
        }
        .principal-name-tag {
          position: absolute;
          bottom: 0; left: 0; right: 0;
          background: linear-gradient(to top, rgba(15, 23, 42, 0.9) 0%, rgba(15, 23, 42, 0.4) 100%);
          color: white;
          padding: 20px;
          text-align: center;
        }
        .principal-name-tag h4 {
          color: white;
          font-weight: 700;
        }
        .principal-name-tag p {
          font-size: 11px;
          text-transform: uppercase;
          color: var(--primary);
          font-weight: 700;
          margin-top: 2px;
        }
        .principal-content-wrap {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }
        .principal-text {
          font-size: 16px;
          line-height: 1.7;
          color: var(--text-secondary);
          font-style: italic;
        }
        .principal-signature-block {
          margin-top: 10px;
        }
        .signature-name {
          font-family: var(--font-display);
          font-weight: 800;
          color: var(--text-main);
        }
        .signature-title {
          font-size: 12px;
          color: var(--text-muted);
        }
        @media (max-width: 820px) {
          .principal-grid {
            grid-template-columns: 1fr;
            gap: 40px;
          }
        }

        /* Generic Section Headings */
        .text-center-wrapper {
          text-align: center;
          max-width: 600px;
          margin: 0 auto 50px;
          display: flex;
          flex-direction: column;
          gap: 12px;
        }
        .section-subtitle {
          font-size: 11px;
          text-transform: uppercase;
          letter-spacing: 0.15em;
          color: var(--primary);
          font-weight: 800;
        }
        .section-title {
          font-size: 36px;
          font-weight: 800;
          color: var(--text-main);
          letter-spacing: -0.02em;
        }
        .section-desc {
          color: var(--text-secondary);
          font-size: 15px;
        }

        /* Facility Cards */
        .facility-card {
          padding: 30px 24px;
          text-align: center;
        }
        .facility-icon-wrap {
          width: 50px;
          height: 50px;
          border-radius: var(--radius-md);
          background: var(--primary-glow);
          color: var(--primary);
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto 20px;
        }
        .facility-name {
          font-size: 18px;
          font-weight: 700;
          margin-bottom: 10px;
        }
        .facility-desc {
          font-size: 13px;
          color: var(--text-muted);
          line-height: 1.5;
        }

        /* Section Header Row (For Grid with Action triggers) */
        .section-header-row {
          display: flex;
          justify-content: space-between;
          align-items: flex-end;
          margin-bottom: 50px;
          flex-wrap: wrap;
          gap: 20px;
        }

        /* Announcement Cards */
        .ann-card {
          padding: 28px;
          border-left: 4px solid transparent;
        }
        .ann-pinned {
          border-left-color: var(--primary);
          background: linear-gradient(135deg, var(--bg-surface-glass) 80%, var(--primary-glow) 100%);
        }
        .ann-header {
          display: flex;
          justify-content: space-between;
          font-size: 11px;
          font-weight: 700;
          color: var(--text-muted);
          margin-bottom: 16px;
          text-transform: uppercase;
        }
        .ann-category {
          color: var(--primary);
        }
        .ann-title {
          font-size: 18px;
          font-weight: 800;
          margin-bottom: 10px;
          line-height: 1.3;
        }
        .ann-desc {
          font-size: 14px;
          color: var(--text-secondary);
          line-height: 1.6;
          margin-bottom: 20px;
        }
        .ann-link {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          font-size: 13px;
          font-weight: 700;
          color: var(--primary);
        }
        .ann-link .material-icons {
          font-size: 14px;
          transition: transform var(--transition-fast);
        }
        .ann-link:hover .material-icons {
          transform: translateX(4px);
        }

        /* Faculty Cards */
        .teacher-card {
          overflow: hidden;
          padding: 0 0 20px 0;
        }
        .teacher-img-wrap {
          aspect-ratio: 1/1;
          width: 100%;
          overflow: hidden;
          background: var(--border-light);
        }
        .teacher-photo {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform var(--transition-spring);
        }
        .teacher-card:hover .teacher-photo {
          transform: scale(1.05);
        }
        .teacher-details {
          padding: 20px 20px 0;
          text-align: center;
        }
        .teacher-name {
          font-size: 16px;
          font-weight: 800;
        }
        .teacher-subject {
          font-size: 12px;
          font-weight: 600;
          color: var(--primary);
          margin: 4px 0 8px;
        }
        .teacher-qual {
          font-size: 11px;
          color: var(--text-muted);
        }

        /* Gallery Previews */
        .gallery-preview-item {
          aspect-ratio: 16/11;
          overflow: hidden;
          cursor: pointer;
          position: relative;
        }
        .gallery-thumb {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          transition: transform var(--transition-normal);
        }
        .gallery-preview-item:hover .gallery-thumb {
          transform: scale(1.08);
          filter: brightness(0.65);
        }
        .gallery-caption-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(to top, rgba(0, 0, 0, 0.8) 0%, transparent 60%);
          display: flex;
          flex-direction: column;
          justify-content: flex-end;
          padding: 20px;
          opacity: 0;
          transition: opacity var(--transition-fast);
          pointer-events: none;
        }
        .gallery-preview-item:hover .gallery-caption-overlay {
          opacity: 1;
        }
        .caption-title {
          font-family: var(--font-display);
          font-weight: 800;
          font-size: 16px;
          color: white;
        }
        .caption-sub {
          font-size: 11px;
          color: var(--primary);
          font-weight: 700;
          margin-top: 2px;
        }

        /* FAQs layout spacing */
        .faq-container-width {
          max-width: 800px;
        }
        .faq-list {
          padding: 10px 30px;
        }

        /* Empty states */
        .empty-state {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 12px;
          padding: 60px 24px;
          text-align: center;
          color: var(--text-muted);
        }
        .empty-state .material-icons {
          font-size: 40px;
          color: var(--border-light);
        }

        /* Lightbox overlays */
        .lightbox-overlay {
          position: fixed;
          inset: 0;
          background: rgba(11, 15, 25, 0.95);
          backdrop-filter: blur(8px);
          z-index: 10000;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 40px;
        }
        .lightbox-image {
          max-width: 100%;
          max-height: 85vh;
          object-fit: contain;
          border-radius: var(--radius-md);
          box-shadow: var(--shadow-medium);
          animation: modal-slide-up 0.3s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
        }
        .lightbox-close {
          position: absolute;
          top: 30px; right: 30px;
          font-size: 44px;
          color: white;
          background: transparent;
          cursor: pointer;
        }
      `}</style>
    </>
  );
}
