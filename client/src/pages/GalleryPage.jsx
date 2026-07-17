import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useSettings } from '../context/SettingsContext';
import SEO from '../components/SEO';
import { GridSkeleton } from '../components/Skeleton';

export default function GalleryPage() {
  const { settings } = useSettings();
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // Filter category
  const [selectedCategory, setSelectedCategory] = useState('All');
  
  // Lightbox slideshow states
  const [activeIndex, setActiveIndex] = useState(null);

  const schoolName = settings?.schoolName || 'Oakridge International School';

  useEffect(() => {
    const fetchGallery = async () => {
      try {
        setLoading(true);
        const res = await axios.get('/api/gallery');
        if (res.data.success) {
          setImages(res.data.data);
        }
      } catch (err) {
        console.error('Failed to load gallery images:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchGallery();
  }, []);

  // Compute unique categories from database image sub/category field
  const categories = ['All', ...new Set(images.map(img => img.sub || 'General'))];

  // Filtered images
  const filteredImages = selectedCategory === 'All'
    ? images
    : images.filter(img => (img.sub || 'General') === selectedCategory);

  const openLightbox = (url) => {
    const idx = images.findIndex(img => img.url === url);
    setActiveIndex(idx);
  };

  const closeLightbox = () => {
    setActiveIndex(null);
  };

  const nextSlide = (e) => {
    e.stopPropagation();
    setActiveIndex(prev => (prev + 1) % images.length);
  };

  const prevSlide = (e) => {
    e.stopPropagation();
    setActiveIndex(prev => (prev - 1 + images.length) % images.length);
  };

  return (
    <>
      <SEO title="Photo Gallery" description={`Take a visual campus tour of ${schoolName}. Explore classrooms, play fields, laboratories, and student activities.`} />

      {/* Header banner */}
      <section className="gallery-hero">
        <div className="container animate-slide">
          <span className="subtitle">Visual Tour</span>
          <h1 className="title">Campus Gallery</h1>
          <p className="description">Explore visual snapshots of our infrastructure, academic study spaces, robotics laboratories, and sports festivals.</p>
        </div>
      </section>

      {/* Categories filter tabs */}
      <section className="gallery-filter-section">
        <div className="container filter-container">
          {categories.map((cat, idx) => (
            <button
              key={idx}
              className={`filter-tab ${selectedCategory === cat ? 'active' : ''}`}
              onClick={() => setSelectedCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* Grid */}
      <section className="gallery-grid-section section-padding">
        <div className="container">
          {loading ? (
            <GridSkeleton count={8} />
          ) : filteredImages.length === 0 ? (
            <div className="empty-state glass-card">
              <span className="material-icons">photo_library</span>
              <p>No images found in this category.</p>
            </div>
          ) : (
            <div className="gallery-layout-grid animate-fade">
              {filteredImages.map((img) => (
                <div 
                  key={img._id} 
                  className="gallery-card glass-card"
                  onClick={() => openLightbox(img.url)}
                >
                  <div className="gallery-image-wrap">
                    <img 
                      src={img.url} 
                      alt={img.caption} 
                      loading="lazy" 
                      className="gallery-image-asset"
                    />
                  </div>
                  <div className="gallery-info-strip">
                    <h4>{img.caption}</h4>
                    <span className="sub-tag">{img.sub || 'Campus Life'}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Slideshow Lightbox */}
      {activeIndex !== null && (
        <div className="lightbox-overlay" onClick={closeLightbox}>
          <button className="lightbox-close" onClick={closeLightbox}>&times;</button>
          
          <button className="lightbox-nav lightbox-prev" onClick={prevSlide} aria-label="Previous image">
            <span className="material-icons">chevron_left</span>
          </button>
          
          <div className="lightbox-content-box" onClick={(e) => e.stopPropagation()}>
            <img 
              src={images[activeIndex].url} 
              alt={images[activeIndex].caption} 
              className="lightbox-main-img" 
            />
            <div className="lightbox-meta-tag">
              <h3>{images[activeIndex].caption}</h3>
              <p>{images[activeIndex].sub || 'Campus Life'}</p>
            </div>
          </div>
          
          <button className="lightbox-nav lightbox-next" onClick={nextSlide} aria-label="Next image">
            <span className="material-icons">chevron_right</span>
          </button>
        </div>
      )}

      <style>{`
        .gallery-hero {
          background: linear-gradient(135deg, var(--bg-surface) 0%, var(--bg-app) 100%);
          padding: 80px 0;
          border-bottom: 1px solid var(--border-light);
          text-align: center;
        }
        .gallery-hero .subtitle {
          font-size: 11px;
          text-transform: uppercase;
          color: var(--primary);
          font-weight: 800;
          letter-spacing: 0.15em;
        }
        .gallery-hero .title {
          font-size: 44px;
          font-weight: 900;
          color: var(--text-main);
          margin: 12px 0 16px;
        }
        .gallery-hero .description {
          max-width: 600px;
          margin: 0 auto;
          color: var(--text-secondary);
          font-size: 16px;
        }

        /* Filter Tab Bar */
        .gallery-filter-section {
          padding: 30px 0 10px;
        }
        .filter-container {
          display: flex;
          justify-content: center;
          gap: 12px;
          flex-wrap: wrap;
        }
        .filter-tab {
          padding: 10px 22px;
          border-radius: var(--radius-full);
          font-size: 13px;
          font-weight: 700;
          background: var(--bg-surface);
          border: 1.5px solid var(--border-light);
          color: var(--text-secondary);
          cursor: pointer;
          transition: all var(--transition-fast);
        }
        .filter-tab:hover,
        .filter-tab.active {
          background: var(--primary);
          color: var(--text-white);
          border-color: var(--primary);
          box-shadow: 0 4px 12px var(--primary-glow);
        }

        /* Grid */
        .gallery-layout-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
          gap: 30px;
        }
        .gallery-card {
          cursor: pointer;
          overflow: hidden;
          display: flex;
          flex-direction: column;
        }
        .gallery-image-wrap {
          aspect-ratio: 16/11;
          overflow: hidden;
          width: 100%;
          background: var(--border-light);
        }
        .gallery-image-asset {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          transition: transform var(--transition-spring);
        }
        .gallery-card:hover .gallery-image-asset {
          transform: scale(1.05);
        }
        .gallery-info-strip {
          padding: 20px;
        }
        .gallery-info-strip h4 {
          font-size: 16px;
          font-weight: 800;
          margin-bottom: 4px;
        }
        .sub-tag {
          font-size: 11px;
          font-weight: 700;
          color: var(--primary);
          text-transform: uppercase;
        }

        /* Slideshow overlay */
        .lightbox-overlay {
          position: fixed;
          inset: 0;
          background: rgba(11, 15, 25, 0.96);
          backdrop-filter: blur(8px);
          z-index: 10000;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 40px;
        }
        .lightbox-content-box {
          max-width: 900px;
          width: 100%;
          border-radius: var(--radius-lg);
          overflow: hidden;
          box-shadow: 0 32px 80px rgba(0, 0, 0, 0.6);
          background: #0f172a;
          border: 1px solid rgba(255, 255, 255, 0.05);
          animation: modal-slide-up 0.3s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
          position: relative;
        }
        .lightbox-main-img {
          width: 100%;
          max-height: 70vh;
          object-fit: contain;
          display: block;
          background: #090d16;
        }
        .lightbox-meta-tag {
          background: #0f172a;
          padding: 24px 30px;
          color: white;
        }
        .lightbox-meta-tag h3 {
          color: white;
          font-size: 20px;
          font-weight: 800;
          margin-bottom: 4px;
        }
        .lightbox-meta-tag p {
          color: var(--primary);
          font-size: 12px;
          font-weight: 700;
          text-transform: uppercase;
        }
        .lightbox-close {
          position: absolute;
          top: 30px; right: 30px;
          font-size: 44px;
          color: white;
          background: transparent;
          cursor: pointer;
          transition: transform var(--transition-fast);
        }
        .lightbox-close:hover {
          transform: scale(1.1);
        }
        .lightbox-nav {
          position: absolute;
          width: 56px;
          height: 56px;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(255, 255, 255, 0.1);
          color: white;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all var(--transition-fast);
          z-index: 10002;
        }
        .lightbox-nav:hover {
          background: var(--primary);
          border-color: var(--primary);
          transform: scale(1.1);
        }
        .lightbox-nav .material-icons {
          font-size: 32px;
        }
        .lightbox-prev {
          left: 40px;
        }
        .lightbox-next {
          right: 40px;
        }
        @media (max-width: 768px) {
          .lightbox-nav {
            width: 44px;
            height: 44px;
          }
          .lightbox-prev { left: 10px; }
          .lightbox-next { right: 10px; }
          .lightbox-overlay { padding: 10px; }
        }
      `}</style>
    </>
  );
}
