import React, { useState, useRef } from 'react';
import axios from 'axios';

export default function GalleryTab({ 
  images, 
  handleRenameImage, 
  handleDeleteImage,
  refreshGallery 
}) {
  const fileInputRef = useRef(null);
  const [renameModalOpen, setRenameModalOpen] = useState(false);
  const [editingImg, setEditingImg] = useState(null);
  
  // Upload state
  const [uploading, setUploading] = useState(false);
  const [uploadPercent, setUploadPercent] = useState(0);

  const [renameData, setRenameData] = useState({
    caption: '',
    sub: ''
  });

  const openRenameModal = (img) => {
    setEditingImg(img);
    setRenameData({
      caption: img.caption || '',
      sub: img.sub || ''
    });
    setRenameModalOpen(true);
  };

  const handleRenameSubmit = async (e) => {
    e.preventDefault();
    const success = await handleRenameImage(editingImg._id, renameData);
    if (success) {
      setRenameModalOpen(false);
    }
  };

  const triggerFileSelect = () => {
    fileInputRef.current.click();
  };

  const handleFileChange = async (e) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    const formData = new FormData();
    for (let i = 0; i < files.length; i++) {
      formData.append('images', files[i]);
    }
    // Seed default descriptors
    formData.append('caption', 'Campus Snapshot');
    formData.append('sub', 'Campus Life');

    try {
      setUploading(true);
      setUploadPercent(0);

      const res = await axios.post('/api/gallery/upload', formData, {
        headers: {
          'Content-Type': 'multipart/form-data'
        },
        withCredentials: true,
        onUploadProgress: (progressEvent) => {
          const percent = Math.round((progressEvent.loaded * 100) / progressEvent.total);
          setUploadPercent(percent);
        }
      });

      if (res.data.success) {
        refreshGallery();
      }
    } catch (err) {
      console.error('File Upload Failure:', err);
      alert('Failed to upload one or more files. Check server logs.');
    } finally {
      setUploading(false);
      setUploadPercent(0);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  return (
    <div className="tab-wrapper animate-fade">
      <div className="tab-header-actions">
        <div>
          <h2 className="tab-title">Campus Photo Gallery</h2>
          <p className="tab-subtitle">Upload multiple images of campus events, classrooms, or sporting leagues.</p>
        </div>
        <div className="upload-btn-wrap">
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileChange}
            accept="image/*"
            multiple
            className="hidden-file-input"
          />
          <button 
            onClick={triggerFileSelect} 
            className="btn btn-primary"
            disabled={uploading}
          >
            <span className="material-icons">cloud_upload</span> Upload Photos
          </button>
        </div>
      </div>

      {/* Uploading progress bar */}
      {uploading && (
        <div className="upload-progress-box glass-card animate-fade">
          <div className="progress-texts">
            <span className="progress-status">Uploading files to Cloudinary...</span>
            <span className="progress-percent">{uploadPercent}%</span>
          </div>
          <div className="progress-bar-track">
            <div className="progress-bar-fill" style={{ width: `${uploadPercent}%` }}></div>
          </div>
        </div>
      )}

      {/* Grid of gallery files */}
      {images.length === 0 ? (
        <div className="empty-state glass-card">
          <span className="material-icons">photo_library</span>
          <p>No gallery images uploaded yet. Select Upload Photos to begin.</p>
        </div>
      ) : (
        <div className="gallery-dashboard-grid">
          {images.map((img) => (
            <div key={img._id} className="gallery-admin-card glass-card">
              <div className="gallery-thumb-wrap">
                <img 
                  src={img.url} 
                  alt={img.caption} 
                  onError={(e) => { e.target.src = 'https://placehold.co/400x250/1e293b/464d5a?text=Error'; }}
                />
              </div>
              <div className="gallery-card-content">
                <div className="gallery-card-meta">
                  <h4 className="meta-caption" title={img.caption}>{img.caption}</h4>
                  <span className="meta-sub" title={img.sub}>{img.sub || 'No Category'}</span>
                </div>
                <div className="gallery-card-actions">
                  <button onClick={() => openRenameModal(img)} className="btn btn-secondary btn-xsmall">
                    <span className="material-icons text-sm">edit</span> Rename
                  </button>
                  <button onClick={() => handleDeleteImage(img._id)} className="btn-delete-asset" title="Delete Image">
                    <span className="material-icons">delete</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Rename caption modal */}
      {renameModalOpen && (
        <div className="modal-overlay" onClick={() => setRenameModalOpen(false)}>
          <div className="modal-box glass-panel" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3 className="modal-title">Rename Image Details</h3>
              <button className="modal-close-btn" onClick={() => setRenameModalOpen(false)}>&times;</button>
            </div>
            
            <form onSubmit={handleRenameSubmit} className="modal-form">
              <div className="form-group">
                <label className="form-label" htmlFor="caption">Caption Title</label>
                <input
                  type="text"
                  name="caption"
                  id="caption"
                  className="form-input"
                  placeholder="e.g. Science Laboratory"
                  value={renameData.caption}
                  onChange={(e) => setRenameData(prev => ({ ...prev, caption: e.target.value }))}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="sub">Category / Sub-caption</label>
                <input
                  type="text"
                  name="sub"
                  id="sub"
                  className="form-input"
                  placeholder="e.g. Science Lab, Sports, Campus"
                  value={renameData.sub}
                  onChange={(e) => setRenameData(prev => ({ ...prev, sub: e.target.value }))}
                  required
                />
              </div>

              <button type="submit" className="btn btn-primary w-full">
                Save Details
              </button>
            </form>
          </div>
        </div>
      )}

      <style>{`
        .hidden-file-input {
          display: none;
        }
        
        .upload-progress-box {
          padding: 24px;
          margin-bottom: 30px;
          display: flex;
          flex-direction: column;
          gap: 12px;
        }
        .progress-texts {
          display: flex;
          justify-content: space-between;
          font-size: 13px;
          font-weight: 750;
        }
        .progress-status {
          color: var(--text-main);
        }
        .progress-percent {
          color: var(--primary);
        }
        .progress-bar-track {
          width: 100%;
          height: 6px;
          border-radius: var(--radius-full);
          background: var(--border-light);
          overflow: hidden;
        }
        .progress-bar-fill {
          height: 100%;
          background: var(--primary);
          border-radius: var(--radius-full);
          transition: width 0.2s ease;
        }
        
        .gallery-dashboard-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
          gap: 24px;
        }
        .gallery-admin-card {
          overflow: hidden;
          padding: 0;
          display: flex;
          flex-direction: column;
        }
        .gallery-thumb-wrap {
          aspect-ratio: 16/10;
          width: 100%;
          overflow: hidden;
          background: #0f172a;
        }
        .gallery-thumb-wrap img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }
        .gallery-card-content {
          padding: 16px;
          flex: 1;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
        }
        .gallery-card-meta {
          margin-bottom: 12px;
        }
        .meta-caption {
          font-size: 14px;
          font-weight: 800;
          color: var(--text-main);
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }
        .meta-sub {
          font-size: 11px;
          color: var(--text-muted);
          font-weight: 600;
          display: block;
          margin-top: 2px;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }
        .gallery-card-actions {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
        }
        .btn-xsmall {
          padding: 6px 14px;
          font-size: 11px;
          border-radius: var(--radius-sm);
        }
        .btn-delete-asset {
          background: rgba(239, 68, 68, 0.1);
          color: #ef4444;
          width: 28px;
          height: 28px;
          border-radius: var(--radius-sm);
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all var(--transition-fast);
        }
        .btn-delete-asset:hover {
          background: #ef4444;
          color: white;
        }
        .btn-delete-asset .material-icons {
          font-size: 16px;
        }
      `}</style>
    </div>
  );
}
