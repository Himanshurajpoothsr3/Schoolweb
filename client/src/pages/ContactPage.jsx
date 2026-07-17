import React, { useState } from 'react';
import axios from 'axios';
import confetti from 'canvas-confetti';
import { useSettings } from '../context/SettingsContext';
import SEO from '../components/SEO';

export default function ContactPage() {
  const { settings } = useSettings();
  
  // Form State
  const [formData, setFormData] = useState({
    studentName: '',
    parentName: '',
    phone: '',
    email: '',
    targetClass: '',
    message: ''
  });

  const [loading, setLoading] = useState(false);
  const [alert, setAlert] = useState(null); // { type: 'success' | 'error', msg: '' }

  const schoolName = settings?.schoolName || 'Oakridge International School';
  const address = settings?.address || '452 Crestview Parkway, Academic Heights, New Delhi';
  const phone = settings?.phone || '+91 11 4321 8765';
  const email = settings?.email || 'admissions@oakridgeinternational.edu';
  const emergency = settings?.emergencyNumber || '+91 98888 77777';
  const workingHours = settings?.workingHours || 'Mon - Fri: 7:30 AM - 2:30 PM';
  const mapsUrl = settings?.mapsUrl || '';

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    setAlert(null);

    if (!formData.studentName || !formData.parentName || !formData.phone || !formData.message) {
      setAlert({ type: 'error', msg: 'Please fill in all mandatory fields.' });
      return;
    }

    try {
      setLoading(true);
      const res = await axios.post('/api/enquiries', formData);
      if (res.data.success) {
        // Trigger celebratory confetti
        confetti({
          particleCount: 80,
          spread: 60,
          origin: { y: 0.8 }
        });

        setAlert({ 
          type: 'success', 
          msg: 'Enquiry submitted successfully! Our administrative office will contact you soon.' 
        });

        // Reset Form
        setFormData({
          studentName: '',
          parentName: '',
          phone: '',
          email: '',
          targetClass: '',
          message: ''
        });
      } else {
        setAlert({ type: 'error', msg: res.data.message || 'Submission failed. Please try again.' });
      }
    } catch (err) {
      setAlert({ 
        type: 'error', 
        msg: err.response?.data?.message || 'Server connection error. Please try again later.' 
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <SEO title="Contact Admissions" description={`Contact ${schoolName} office. Submit an online student admission enquiry.`} />

      {/* Hero section */}
      <section className="contact-hero">
        <div className="container animate-slide">
          <span className="subtitle font-bold text-primary">Admission Portal</span>
          <h1 className="title">Get In Touch</h1>
          <p className="description">Have queries regarding admissions, fee structures, or campus facilities? Submit the form below or visit our office.</p>
        </div>
      </section>

      {/* Grid containing details and Form */}
      <section className="contact-section section-padding">
        <div className="container contact-grid">
          {/* Details column */}
          <div className="contact-info-col">
            <h2 className="section-title mb-6">Contact Information</h2>
            
            <div className="info-cards-list">
              <div className="info-card-item glass-card">
                <span className="material-icons info-card-icon">location_on</span>
                <div>
                  <h4>Campus Address</h4>
                  <p>{address}</p>
                </div>
              </div>

              <div className="info-card-item glass-card">
                <span className="material-icons info-card-icon">phone</span>
                <div>
                  <h4>Main Office numbers</h4>
                  <p>{phone}</p>
                  {emergency && <p className="text-red font-semibold">Emergency Desk: {emergency}</p>}
                </div>
              </div>

              <div className="info-card-item glass-card">
                <span className="material-icons info-card-icon">email</span>
                <div>
                  <h4>Office Emails</h4>
                  <p>{email}</p>
                </div>
              </div>

              <div className="info-card-item glass-card">
                <span className="material-icons info-card-icon">schedule</span>
                <div>
                  <h4>Working Hours</h4>
                  <p>{workingHours}</p>
                </div>
              </div>
            </div>

            {mapsUrl && (
              <div className="contact-map-wrapper glass-card">
                <iframe
                  title="Detailed School Map"
                  src={mapsUrl}
                  className="contact-map-frame"
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
              </div>
            )}
          </div>

          {/* Form column */}
          <div className="contact-form-col">
            <div className="form-card glass-panel">
              <h3 className="form-card-title">Admission Enquiry Form</h3>
              <p className="form-card-subtitle">Fill in student parameters and our panel will reach out.</p>

              {alert && (
                <div className={`alert-box alert-${alert.type}`}>
                  <span className="material-icons">
                    {alert.type === 'success' ? 'check_circle' : 'error'}
                  </span>
                  <span>{alert.msg}</span>
                </div>
              )}

              <form onSubmit={handleFormSubmit} className="enquiry-form">
                <div className="grid-2 gap-small">
                  <div className="form-group">
                    <label className="form-label" htmlFor="studentName">Student Name *</label>
                    <input
                      type="text"
                      name="studentName"
                      id="studentName"
                      className="form-input"
                      placeholder="Enter student full name"
                      value={formData.studentName}
                      onChange={handleInputChange}
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label" htmlFor="parentName">Parent / Guardian Name *</label>
                    <input
                      type="text"
                      name="parentName"
                      id="parentName"
                      className="form-input"
                      placeholder="Enter parent full name"
                      value={formData.parentName}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                </div>

                <div className="grid-2 gap-small">
                  <div className="form-group">
                    <label className="form-label" htmlFor="phone">Phone Number *</label>
                    <input
                      type="tel"
                      name="phone"
                      id="phone"
                      className="form-input"
                      placeholder="e.g. +91 99999 88888"
                      value={formData.phone}
                      onChange={handleInputChange}
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label" htmlFor="email">Email Address (Optional)</label>
                    <input
                      type="email"
                      name="email"
                      id="email"
                      className="form-input"
                      placeholder="parent@example.com"
                      value={formData.email}
                      onChange={handleInputChange}
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="targetClass">Target Grade / Class</label>
                  <select
                    name="targetClass"
                    id="targetClass"
                    className="form-input select-styled"
                    value={formData.targetClass}
                    onChange={handleInputChange}
                  >
                    <option value="">-- Select Grade --</option>
                    <option value="Kindergarten">Kindergarten</option>
                    <option value="Grades 1 - 5">Primary (Grades 1 - 5)</option>
                    <option value="Grades 6 - 8">Middle School (Grades 6 - 8)</option>
                    <option value="Grade 9">Grade 9</option>
                    <option value="Grade 10">Grade 10</option>
                    <option value="Grade 11 (PCM)">Grade 11 - Science (PCM)</option>
                    <option value="Grade 11 (PCB)">Grade 11 - Science (PCB)</option>
                    <option value="Grade 11 (Commerce)">Grade 11 - Commerce</option>
                    <option value="Grade 11 (Humanities)">Grade 11 - Humanities</option>
                    <option value="Grade 12">Grade 12</option>
                  </select>
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="message">Your Message / Inquiry Details *</label>
                  <textarea
                    name="message"
                    id="message"
                    className="form-input"
                    placeholder="Enter query details e.g., curriculum transfers, scholarships, board affiliations, hostel availability..."
                    value={formData.message}
                    onChange={handleInputChange}
                    required
                  ></textarea>
                </div>

                <button 
                  type="submit" 
                  className="btn btn-primary w-full"
                  disabled={loading}
                >
                  {loading ? 'Submitting Form...' : 'Submit Enquiry'}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      <style>{`
        .contact-hero {
          background: linear-gradient(135deg, var(--bg-surface) 0%, var(--bg-app) 100%);
          padding: 80px 0;
          border-bottom: 1px solid var(--border-light);
          text-align: center;
        }
        .contact-hero .subtitle {
          font-size: 11px;
          text-transform: uppercase;
          color: var(--primary);
          font-weight: 800;
          letter-spacing: 0.15em;
        }
        .contact-hero .title {
          font-size: 44px;
          font-weight: 900;
          color: var(--text-main);
          margin: 12px 0 16px;
        }
        .contact-hero .description {
          max-width: 600px;
          margin: 0 auto;
          color: var(--text-secondary);
          font-size: 16px;
        }

        .contact-grid {
          display: grid;
          grid-template-columns: 0.95fr 1.05fr;
          gap: 50px;
          align-items: flex-start;
        }
        @media (max-width: 1024px) {
          .contact-grid {
            grid-template-columns: 1fr;
            gap: 40px;
          }
        }

        .info-cards-list {
          display: flex;
          flex-direction: column;
          gap: 16px;
          margin-bottom: 30px;
        }
        .info-card-item {
          display: flex;
          align-items: flex-start;
          gap: 20px;
          padding: 20px 24px;
        }
        .info-card-icon {
          font-size: 24px;
          color: var(--primary);
          background: var(--primary-glow);
          padding: 10px;
          border-radius: var(--radius-md);
          flex-shrink: 0;
        }
        .info-card-item h4 {
          font-size: 15px;
          font-weight: 800;
          margin-bottom: 4px;
        }
        .info-card-item p {
          font-size: 13px;
          color: var(--text-secondary);
          line-height: 1.5;
        }
        .text-red {
          color: #ef4444;
        }

        .contact-map-wrapper {
          height: 250px;
          overflow: hidden;
          padding: 4px;
        }
        .contact-map-frame {
          width: 100%;
          height: 100%;
          border: 0;
          border-radius: calc(var(--radius-lg) - 4px);
        }

        .form-card {
          padding: 40px;
          border-radius: var(--radius-lg);
        }
        .form-card-title {
          font-size: 24px;
          font-weight: 800;
          color: var(--text-main);
          margin-bottom: 6px;
        }
        .form-card-subtitle {
          font-size: 13px;
          color: var(--text-muted);
          margin-bottom: 30px;
        }

        .gap-small {
          gap: 16px;
        }
        .select-styled {
          appearance: none;
          background-image: url("data:image/svg+xml;charset=UTF-8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24' fill='none' stroke='%2364748b' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpolyline points='6 9 12 15 18 9'%3E%3C/polyline%3E%3C/svg%3E");
          background-repeat: no-repeat;
          background-position: right 18px center;
          background-size: 18px;
          padding-right: 40px;
        }
        .w-full {
          width: 100%;
        }

        .alert-box {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 16px 20px;
          border-radius: var(--radius-md);
          margin-bottom: 24px;
          font-size: 13px;
          font-weight: 600;
          line-height: 1.5;
        }
        .alert-success {
          background: rgba(16, 185, 129, 0.08);
          border: 1px solid rgba(16, 185, 129, 0.2);
          color: #047857;
        }
        .alert-error {
          background: rgba(239, 68, 68, 0.08);
          border: 1px solid rgba(239, 68, 68, 0.2);
          color: #b91c1c;
        }
        .alert-box .material-icons {
          font-size: 20px;
          flex-shrink: 0;
        }
      `}</style>
    </>
  );
}
