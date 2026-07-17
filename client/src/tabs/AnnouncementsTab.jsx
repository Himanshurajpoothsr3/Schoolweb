import React, { useState } from 'react';

export default function AnnouncementsTab({ 
  announcements, 
  handleSaveAnnouncement, 
  handleDeleteAnnouncement,
  handleTogglePin
}) {
  const [modalOpen, setModalOpen] = useState(false);
  const [editingAnn, setEditingAnn] = useState(null);

  const [formData, setFormData] = useState({
    title: '',
    desc: '',
    cat: 'General',
    link: '',
    linkText: 'Read More',
    priority: 0,
    pinned: false,
    date: '',
    time: ''
  });

  const openAddModal = () => {
    setEditingAnn(null);
    setFormData({
      title: '',
      desc: '',
      cat: 'General',
      link: '',
      linkText: 'Read More',
      priority: 0,
      pinned: false,
      date: '',
      time: ''
    });
    setModalOpen(true);
  };

  const openEditModal = (ann) => {
    setEditingAnn(ann);
    setFormData({
      title: ann.title || '',
      desc: ann.desc || '',
      cat: ann.cat || 'General',
      link: ann.link || '',
      linkText: ann.linkText || 'Read More',
      priority: ann.priority || 0,
      pinned: ann.pinned || false,
      date: ann.date || '',
      time: ann.time || ''
    });
    setModalOpen(true);
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const success = await handleSaveAnnouncement(editingAnn?._id, formData);
    if (success) {
      setModalOpen(false);
    }
  };

  return (
    <div className="tab-wrapper animate-fade">
      <div className="tab-header-actions">
        <div>
          <h2 className="tab-title">Announcements &amp; Notices</h2>
          <p className="tab-subtitle">Post notifications, examination schedules, or event alerts to the home notice board.</p>
        </div>
        <button onClick={openAddModal} className="btn btn-primary">
          <span className="material-icons">add</span> Add Announcement
        </button>
      </div>

      {/* Grid of Announcements */}
      <div className="announcements-admin-list">
        {announcements.length === 0 ? (
          <div className="empty-state glass-card">
            <span className="material-icons">campaign</span>
            <p>No announcements published yet. Click Add Announcement to publish one.</p>
          </div>
        ) : (
          <div className="admin-table-card glass-card">
            <div className="table-responsive">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Category</th>
                    <th>Notice Details</th>
                    <th>Date &amp; Time</th>
                    <th>Priority</th>
                    <th className="text-center">Pin</th>
                    <th className="text-right">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {announcements.map((ann) => (
                    <tr key={ann._id}>
                      <td>
                        <span className={`badge-cat badge-cat-${ann.cat?.toLowerCase() || 'general'}`}>
                          {ann.cat || 'General'}
                        </span>
                      </td>
                      <td>
                        <div className="ann-title-text">{ann.title}</div>
                        <div className="ann-desc-text truncate-width">{ann.desc}</div>
                      </td>
                      <td>
                        <span className="time-text">{ann.date || 'Auto-generated'} {ann.time}</span>
                      </td>
                      <td>
                        <span className="priority-number">{ann.priority || 0}</span>
                      </td>
                      <td className="text-center">
                        <button 
                          onClick={() => handleTogglePin(ann._id, ann.pinned)}
                          className={`pin-btn ${ann.pinned ? 'pinned' : ''}`}
                          title={ann.pinned ? 'Unpin Notice' : 'Pin Notice'}
                        >
                          <span className="material-icons">
                            {ann.pinned ? 'push_pin' : 'push_pin_outlined'}
                          </span>
                        </button>
                      </td>
                      <td className="text-right">
                        <div className="actions-btn-group">
                          <button onClick={() => openEditModal(ann)} className="action-btn btn-edit" title="Edit">
                            <span className="material-icons">edit</span>
                          </button>
                          <button onClick={() => handleDeleteAnnouncement(ann._id)} className="action-btn btn-delete" title="Delete">
                            <span className="material-icons">delete</span>
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>

      {/* modal */}
      {modalOpen && (
        <div className="modal-overlay" onClick={() => setModalOpen(false)}>
          <div className="modal-box glass-panel" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3 className="modal-title">{editingAnn ? 'Edit Notice' : 'Add New Notice'}</h3>
              <button className="modal-close-btn" onClick={() => setModalOpen(false)}>&times;</button>
            </div>
            
            <form onSubmit={handleSubmit} className="modal-form">
              <div className="grid-2">
                <div className="form-group">
                  <label className="form-label" htmlFor="cat">Category</label>
                  <input
                    type="text"
                    name="cat"
                    id="cat"
                    className="form-input"
                    placeholder="e.g. Admissions, Exam, Event"
                    value={formData.cat}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="priority">Priority Order</label>
                  <input
                    type="number"
                    name="priority"
                    id="priority"
                    className="form-input"
                    placeholder="Higher priority displays first"
                    value={formData.priority}
                    onChange={handleInputChange}
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="title">Notice Title *</label>
                <input
                  type="text"
                  name="title"
                  id="title"
                  className="form-input"
                  placeholder="Notice header heading"
                  value={formData.title}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="desc">Notice Description *</label>
                <textarea
                  name="desc"
                  id="desc"
                  className="form-input"
                  placeholder="Details of the announcement..."
                  value={formData.desc}
                  onChange={handleInputChange}
                  required
                ></textarea>
              </div>

              <div className="grid-2">
                <div className="form-group">
                  <label className="form-label" htmlFor="link">URL Redirect Link (Optional)</label>
                  <input
                    type="text"
                    name="link"
                    id="link"
                    className="form-input"
                    placeholder="e.g., /contact or external link"
                    value={formData.link}
                    onChange={handleInputChange}
                  />
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="linkText">Button Label</label>
                  <input
                    type="text"
                    name="linkText"
                    id="linkText"
                    className="form-input"
                    placeholder="e.g., Read More, Register"
                    value={formData.linkText}
                    onChange={handleInputChange}
                  />
                </div>
              </div>

              <div className="grid-2">
                <div className="form-group">
                  <label className="form-label" htmlFor="date">Custom Date (Optional)</label>
                  <input
                    type="text"
                    name="date"
                    id="date"
                    className="form-input"
                    placeholder="e.g. July 2026"
                    value={formData.date}
                    onChange={handleInputChange}
                  />
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="time">Custom Time (Optional)</label>
                  <input
                    type="text"
                    name="time"
                    id="time"
                    className="form-input"
                    placeholder="e.g. 10:00 AM"
                    value={formData.time}
                    onChange={handleInputChange}
                  />
                </div>
              </div>

              <div className="form-group flex-row">
                <label className="checkbox-wrap">
                  <input
                    type="checkbox"
                    name="pinned"
                    checked={formData.pinned}
                    onChange={handleInputChange}
                  />
                  <span className="text-sm font-bold">Pin Notice to the Top</span>
                </label>
              </div>

              <button type="submit" className="btn btn-primary w-full">
                {editingAnn ? 'Save Notice Changes' : 'Publish Notice'}
              </button>
            </form>
          </div>
        </div>
      )}

      <style>{`
        .tab-header-actions {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 32px;
          flex-wrap: wrap;
          gap: 16px;
        }
        .tab-title {
          font-size: 24px;
          font-weight: 800;
        }
        .tab-subtitle {
          font-size: 13px;
          color: var(--text-muted);
        }
        
        .admin-table-card {
          padding: 0;
          overflow: hidden;
        }
        .table-responsive {
          width: 100%;
          overflow-x: auto;
        }
        .admin-table {
          width: 100%;
          border-collapse: collapse;
        }
        .admin-table th {
          background: rgba(255, 255, 255, 0.02);
          padding: 16px 24px;
          border-bottom: 1.5px solid var(--border-light);
          font-size: 12px;
          font-weight: 700;
          color: var(--text-muted);
          text-transform: uppercase;
        }
        .admin-table td {
          padding: 20px 24px;
          border-bottom: 1px solid var(--border-light);
          vertical-align: middle;
        }
        .badge-cat {
          display: inline-block;
          padding: 4px 10px;
          border-radius: var(--radius-full);
          font-size: 10px;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }
        .badge-cat-admissions { background: rgba(16, 185, 129, 0.15); color: #10b981; }
        .badge-cat-exam { background: rgba(245, 158, 11, 0.15); color: #f59e0b; }
        .badge-cat-event { background: rgba(59, 130, 246, 0.15); color: #3b82f6; }
        .badge-cat-general { background: rgba(148, 163, 184, 0.15); color: #94a3b8; }
        
        .ann-title-text {
          font-weight: 750;
          font-size: 14px;
          color: var(--text-main);
        }
        .ann-desc-text {
          font-size: 12px;
          color: var(--text-muted);
          margin-top: 2px;
        }
        .truncate-width {
          max-width: 320px;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }
        
        .time-text {
          font-size: 13px;
          color: var(--text-secondary);
        }
        .priority-number {
          font-weight: 700;
          color: var(--text-main);
        }
        
        .pin-btn {
          background: transparent;
          color: var(--text-muted);
          cursor: pointer;
        }
        .pin-btn.pinned {
          color: #f59e0b;
        }
        
        .actions-btn-group {
          display: flex;
          justify-content: flex-end;
          gap: 10px;
        }
        .action-btn {
          width: 34px;
          height: 34px;
          border-radius: var(--radius-sm);
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all var(--transition-fast);
        }
        .btn-edit {
          background: rgba(59, 130, 246, 0.1);
          color: #3b82f6;
        }
        .btn-edit:hover {
          background: #3b82f6;
          color: white;
        }
        .btn-delete {
          background: rgba(239, 68, 68, 0.1);
          color: #ef4444;
        }
        .btn-delete:hover {
          background: #ef4444;
          color: white;
        }
        
        /* Modal form details */
        .modal-form {
          display: flex;
          flex-direction: column;
          gap: 20px;
        }
        .flex-row {
          flex-direction: row;
        }
      `}</style>
    </div>
  );
}
