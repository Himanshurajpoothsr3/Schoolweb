import React, { useState } from 'react';
import axios from 'axios';
import confetti from 'canvas-confetti';
import { useSettings } from '../context/SettingsContext';

export default function AdmissionModal() {
  const { isAdmissionModalOpen, closeAdmissionModal, settings } = useSettings();

  const [formData, setFormData] = useState({
    studentName: '',
    parentName: '',
    fatherName: '',
    motherName: '',
    phone: '',
    whatsappNumber: '',
    email: '',
    targetClass: '',
    city: '',
    state: '',
    previousSchool: '',
    message: '',
    preferredContactTime: '',
    consent: false
  });

  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  if (!isAdmissionModalOpen) return null;

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');

    if (!formData.studentName || !formData.parentName || !formData.fatherName || !formData.phone || !formData.whatsappNumber || !formData.targetClass || !formData.city || !formData.state || !formData.message || !formData.consent) {
      setErrorMsg('Please fill in all mandatory fields and accept the consent conditions.');
      return;
    }

    try {
      setLoading(true);
      const res = await axios.post('/api/enquiries', formData);
      if (res.data.success) {
        // Trigger celebratory confetti
        confetti({
          particleCount: 100,
          spread: 70,
          origin: { y: 0.6 }
        });

        setSuccessMsg(res.data.message || 'Admission enquiry submitted successfully!');
        
        // Reset form data after 1 second delay
        setTimeout(() => {
          setFormData({
            studentName: '',
            parentName: '',
            fatherName: '',
            motherName: '',
            phone: '',
            whatsappNumber: '',
            email: '',
            targetClass: '',
            city: '',
            state: '',
            previousSchool: '',
            message: '',
            preferredContactTime: '',
            consent: false
          });
          setSuccessMsg('');
          closeAdmissionModal();
        }, 3000);
      }
    } catch (err) {
      setErrorMsg(err.response?.data?.message || 'Server connection failed. Try again.');
    } finally {
      setLoading(false);
    }
  };

  const schoolName = settings?.schoolName || 'Oakridge International School';

  return (
    <div className="modal-overlay" onClick={closeAdmissionModal}>
      <div className="modal-box glass-panel modal-lg" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <h3 className="modal-title">Official Admission Enquiry</h3>
            <p className="text-xs text-muted mt-1">Submit parameters for {schoolName} admissions</p>
          </div>
          <button className="modal-close-btn" onClick={closeAdmissionModal} aria-label="Close modal">&times;</button>
        </div>

        <div className="modal-body">
          {errorMsg && (
            <div className="alert-box alert-error">
              <span className="material-icons">error_outline</span>
              <span>{errorMsg}</span>
            </div>
          )}

          {successMsg && (
            <div className="alert-box alert-success">
              <span className="material-icons">check_circle</span>
              <span>{successMsg}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="admission-form">
            
            {/* Row 1: Student & Parent Name */}
            <div className="grid-2">
              <div className="form-group">
                <label className="form-label" htmlFor="studentName">Student Full Name *</label>
                <input
                  type="text"
                  name="studentName"
                  id="studentName"
                  className="form-input"
                  placeholder="Enter student's name"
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
                  placeholder="Enter parent's name"
                  value={formData.parentName}
                  onChange={handleInputChange}
                  required
                />
              </div>
            </div>

            {/* Row 2: Father & Mother Name */}
            <div className="grid-2">
              <div className="form-group">
                <label className="form-label" htmlFor="fatherName">Father's Name *</label>
                <input
                  type="text"
                  name="fatherName"
                  id="fatherName"
                  className="form-input"
                  placeholder="Enter father's name"
                  value={formData.fatherName}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div className="form-group">
                <label className="form-label" htmlFor="motherName">Mother's Name (Optional)</label>
                <input
                  type="text"
                  name="motherName"
                  id="motherName"
                  className="form-input"
                  placeholder="Enter mother's name"
                  value={formData.motherName}
                  onChange={handleInputChange}
                />
              </div>
            </div>

            {/* Row 3: Phone & WhatsApp */}
            <div className="grid-2">
              <div className="form-group">
                <label className="form-label" htmlFor="phone">Mobile Number *</label>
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
                <label className="form-label" htmlFor="whatsappNumber">WhatsApp Number *</label>
                <input
                  type="tel"
                  name="whatsappNumber"
                  id="whatsappNumber"
                  className="form-input"
                  placeholder="e.g. +91 99999 88888"
                  value={formData.whatsappNumber}
                  onChange={handleInputChange}
                  required
                />
              </div>
            </div>

            {/* Row 4: Email & Target Class */}
            <div className="grid-2">
              <div className="form-group">
                <label className="form-label" htmlFor="email">Email Address</label>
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
              <div className="form-group">
                <label className="form-label" htmlFor="targetClass">Class Applying For *</label>
                <select
                  name="targetClass"
                  id="targetClass"
                  className="form-input select-styled"
                  value={formData.targetClass}
                  onChange={handleInputChange}
                  required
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
            </div>

            {/* Row 5: City, State, & Previous School */}
            <div className="grid-3">
              <div className="form-group">
                <label className="form-label" htmlFor="city">City *</label>
                <input
                  type="text"
                  name="city"
                  id="city"
                  className="form-input"
                  placeholder="Enter city"
                  value={formData.city}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div className="form-group">
                <label className="form-label" htmlFor="state">State *</label>
                <input
                  type="text"
                  name="state"
                  id="state"
                  className="form-input"
                  placeholder="Enter state"
                  value={formData.state}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div className="form-group">
                <label className="form-label" htmlFor="previousSchool">Previous School (Optional)</label>
                <input
                  type="text"
                  name="previousSchool"
                  id="previousSchool"
                  className="form-input"
                  placeholder="Enter previous school"
                  value={formData.previousSchool}
                  onChange={handleInputChange}
                />
              </div>
            </div>

            {/* Row 6: Preferred contact time */}
            <div className="form-group">
              <label className="form-label" htmlFor="preferredContactTime">Preferred Contact Time (Optional)</label>
              <input
                type="text"
                name="preferredContactTime"
                id="preferredContactTime"
                className="form-input"
                placeholder="e.g. 10:00 AM - 1:00 PM, or Evening"
                value={formData.preferredContactTime}
                onChange={handleInputChange}
              />
            </div>

            {/* Message */}
            <div className="form-group">
              <label className="form-label" htmlFor="message">Message / Queries *</label>
              <textarea
                name="message"
                id="message"
                className="form-input"
                placeholder="Please describe any specific learning requirements, streams details, hostel facilities needed..."
                value={formData.message}
                onChange={handleInputChange}
                required
              ></textarea>
            </div>

            {/* Consent Box */}
            <div className="form-group flex-row">
              <label className="checkbox-wrap">
                <input
                  type="checkbox"
                  name="consent"
                  checked={formData.consent}
                  onChange={handleInputChange}
                  required
                />
                <span className="text-xs text-muted leading-snug">
                  I hereby declare that all the information provided above is true to my knowledge and I consent to the school admissions board contacting me regarding this application. *
                </span>
              </label>
            </div>

            <button 
              type="submit" 
              className="btn btn-primary w-full mt-10"
              disabled={loading || successMsg !== ''}
            >
              {loading ? 'Submitting Form...' : successMsg !== '' ? 'Submitted!' : 'Submit Admission Request'}
            </button>
          </form>
        </div>
      </div>

      <style>{`
        .modal-lg {
          max-width: 750px !important;
        }
        .admission-form {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }
        .flex-row {
          flex-direction: row !important;
          align-items: flex-start;
        }
        .checkbox-wrap {
          display: flex;
          align-items: flex-start;
          gap: 10px;
          cursor: pointer;
        }
        .checkbox-wrap input {
          margin-top: 3px;
          width: 16px;
          height: 16px;
          accent-color: var(--primary);
        }
        .select-styled {
          appearance: none;
          background-image: url("data:image/svg+xml;charset=UTF-8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24' fill='none' stroke='%2364748b' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpolyline points='6 9 12 15 18 9'%3E%3C/polyline%3E%3C/svg%3E");
          background-repeat: no-repeat;
          background-position: right 18px center;
          background-size: 18px;
          padding-right: 40px;
        }
        .alert-box {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 14px 20px;
          border-radius: var(--radius-md);
          margin-bottom: 20px;
          font-size: 13px;
          font-weight: 600;
          line-height: 1.4;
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
      `}</style>
    </div>
  );
}
