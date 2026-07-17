import React, { useState, useRef } from 'react';

export default function TeachersTab({ 
  teachers, 
  handleSaveTeacher, 
  handleDeleteTeacher 
}) {
  const fileInputRef = useRef(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingTeacher, setEditingTeacher] = useState(null);
  const [photoPreview, setPhotoPreview] = useState(null);
  const [selectedFile, setSelectedFile] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const [formData, setFormData] = useState({
    name: '',
    designation: 'Trained Graduate Teacher (TGT)',
    subject: '',
    experience: '',
    qualification: '',
    description: '',
    displayOrder: 0
  });

  const openAddModal = () => {
    setEditingTeacher(null);
    setPhotoPreview(null);
    setSelectedFile(null);
    setFormData({
      name: '',
      designation: 'Trained Graduate Teacher (TGT)',
      subject: '',
      experience: '5+ Years',
      qualification: 'B.Ed, Master\'s Degree',
      description: '',
      displayOrder: 0
    });
    setModalOpen(true);
  };

  const openEditModal = (t) => {
    setEditingTeacher(t);
    setPhotoPreview(t.photoUrl || null);
    setSelectedFile(null);
    setFormData({
      name: t.name || '',
      designation: t.designation || 'Trained Graduate Teacher (TGT)',
      subject: t.subject || '',
      experience: t.experience || '',
      qualification: t.qualification || '',
      description: t.description || '',
      displayOrder: t.displayOrder || 0
    });
    setModalOpen(true);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handlePhotoChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setSelectedFile(file);
    // Create preview URL
    const reader = new FileReader();
    reader.onloadend = () => {
      setPhotoPreview(reader.result);
    };
    reader.readAsDataURL(file);
  };

  const triggerPhotoSelect = () => {
    fileInputRef.current.click();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.subject) {
      alert('Please fill in required fields.');
      return;
    }

    setSubmitting(true);
    const data = new FormData();
    Object.keys(formData).forEach(key => {
      data.append(key, formData[key]);
    });

    if (selectedFile) {
      data.append('photo', selectedFile);
    }

    const success = await handleSaveTeacher(editingTeacher?._id, data);
    setSubmitting(false);
    if (success) {
      setModalOpen(false);
    }
  };

  return (
    <div className="tab-wrapper animate-fade">
      <div className="tab-header-actions">
        <div>
          <h2 className="tab-title">Faculty Members (Teachers)</h2>
          <p className="tab-subtitle">Manage school educators, designations, qualification credentials, and display priorities.</p>
        </div>
        <button onClick={openAddModal} className="btn btn-primary">
          <span className="material-icons">person_add</span> Add Teacher
        </button>
      </div>

      {/* Faculty list */}
      {teachers.length === 0 ? (
        <div className="empty-state glass-card">
          <span className="material-icons">people</span>
          <p>No teacher profiles registered yet. Select Add Teacher to create one.</p>
        </div>
      ) : (
        <div className="teachers-dashboard-grid">
          {teachers.map((t) => (
            <div key={t._id} className="teacher-admin-card glass-card">
              <div className="teacher-admin-avatar-wrap">
                <img 
                  src={t.photoUrl || 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=200'} 
                  alt={t.name}
                  onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=200'; }}
                />
              </div>
              <div className="teacher-admin-body">
                <h3 className="teacher-admin-name">{t.name}</h3>
                <span className="teacher-admin-designation">{t.designation}</span>
                <span className="teacher-admin-subject text-xs font-bold text-primary block mt-1">{t.subject}</span>
                
                <div className="teacher-admin-meta text-xs text-muted mt-3">
                  <p><strong>Experience:</strong> {t.experience}</p>
                  <p><strong>Qualifications:</strong> {t.qualification}</p>
                  <p><strong>Display Order:</strong> {t.displayOrder}</p>
                </div>
                
                <div className="teacher-admin-actions mt-4">
                  <button onClick={() => openEditModal(t)} className="btn btn-secondary btn-xsmall flex-1">
                    <span className="material-icons text-sm">edit</span> Edit
                  </button>
                  <button onClick={() => handleDeleteTeacher(t._id)} className="btn-delete-asset" title="Delete Profile">
                    <span className="material-icons">delete</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Add / Edit modal */}
      {modalOpen && (
        <div className="modal-overlay" onClick={() => setModalOpen(false)}>
          <div className="modal-box glass-panel" style={{ maxWidth: '600px' }} onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3 className="modal-title">{editingTeacher ? 'Edit Faculty Member' : 'Register Faculty Member'}</h3>
              <button className="modal-close-btn" onClick={() => setModalOpen(false)}>&times;</button>
            </div>
            
            <form onSubmit={handleSubmit} className="modal-form">
              {/* Photo Upload area */}
              <div className="form-photo-upload-row">
                <div className="photo-preview-box">
                  {photoPreview ? (
                    <img src={photoPreview} alt="Teacher Profile" className="photo-preview-img" />
                  ) : (
                    <span className="material-icons placeholder-icon">account_circle</span>
                  )}
                </div>
                <div className="photo-upload-actions">
                  <input
                    type="file"
                    ref={fileInputRef}
                    onChange={handlePhotoChange}
                    accept="image/*"
                    className="hidden-file-input"
                  />
                  <button type="button" onClick={triggerPhotoSelect} className="btn btn-secondary btn-xsmall">
                    Choose Profile Photo
                  </button>
                  <p className="text-xs text-muted mt-1">Accepts PNG, JPG, or WEBP. Max size 10MB.</p>
                </div>
              </div>

              <div className="grid-2">
                <div className="form-group">
                  <label className="form-label" htmlFor="name">Teacher Full Name *</label>
                  <input
                    type="text"
                    name="name"
                    id="name"
                    className="form-input"
                    placeholder="e.g. Mrs. Sarah Jenkins"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="subject">Subject *</label>
                  <input
                    type="text"
                    name="subject"
                    id="subject"
                    className="form-input"
                    placeholder="e.g. Mathematics, Science"
                    value={formData.subject}
                    onChange={handleInputChange}
                    required
                  />
                </div>
              </div>

              <div className="grid-2">
                <div className="form-group">
                  <label className="form-label" htmlFor="designation">Designation</label>
                  <input
                    type="text"
                    name="designation"
                    id="designation"
                    className="form-input"
                    placeholder="e.g. Head of Department, TGT"
                    value={formData.designation}
                    onChange={handleInputChange}
                  />
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="displayOrder">Display Order (Sorting)</label>
                  <input
                    type="number"
                    name="displayOrder"
                    id="displayOrder"
                    className="form-input"
                    placeholder="e.g. 0, 1, 2"
                    value={formData.displayOrder}
                    onChange={handleInputChange}
                  />
                </div>
              </div>

              <div className="grid-2">
                <div className="form-group">
                  <label className="form-label" htmlFor="experience">Years of Experience</label>
                  <input
                    type="text"
                    name="experience"
                    id="experience"
                    className="form-input"
                    placeholder="e.g. 8+ Years"
                    value={formData.experience}
                    onChange={handleInputChange}
                  />
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="qualification">Qualifications</label>
                  <input
                    type="text"
                    name="qualification"
                    id="qualification"
                    className="form-input"
                    placeholder="e.g. M.Sc, B.Ed"
                    value={formData.qualification}
                    onChange={handleInputChange}
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="description">Profile Description (Optional)</label>
                <textarea
                  name="description"
                  id="description"
                  className="form-input"
                  placeholder="Brief biography or learning philosophies..."
                  value={formData.description}
                  onChange={handleInputChange}
                ></textarea>
              </div>

              <button 
                type="submit" 
                className="btn btn-primary w-full"
                disabled={submitting}
              >
                {submitting ? 'Saving Profile...' : editingTeacher ? 'Save Profile Changes' : 'Register Profile'}
              </button>
            </form>
          </div>
        </div>
      )}

      <style>{`
        .teachers-dashboard-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
          gap: 28px;
        }
        .teacher-admin-card {
          overflow: hidden;
          padding: 0;
          display: flex;
          flex-direction: column;
        }
        .teacher-admin-avatar-wrap {
          aspect-ratio: 1/1;
          width: 100%;
          overflow: hidden;
          background: #0f172a;
        }
        .teacher-admin-avatar-wrap img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }
        .teacher-admin-body {
          padding: 24px;
          flex: 1;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
        }
        .teacher-admin-name {
          font-size: 16px;
          font-weight: 800;
          color: var(--text-main);
        }
        .teacher-admin-designation {
          font-size: 11px;
          color: var(--text-muted);
          font-weight: 700;
          text-transform: uppercase;
        }
        .teacher-admin-actions {
          display: flex;
          gap: 12px;
          align-items: center;
        }
        
        /* Modal Photo Layout */
        .form-photo-upload-row {
          display: flex;
          align-items: center;
          gap: 24px;
          margin-bottom: 8px;
        }
        .photo-preview-box {
          width: 80px;
          height: 80px;
          border-radius: 50%;
          overflow: hidden;
          background: var(--border-light);
          display: flex;
          align-items: center;
          justify-content: center;
          border: 2px solid var(--border-light);
        }
        .photo-preview-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }
        .placeholder-icon {
          font-size: 80px;
          color: var(--text-muted);
          opacity: 0.6;
        }
        .photo-upload-actions {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
        }
      `}</style>
    </div>
  );
}
