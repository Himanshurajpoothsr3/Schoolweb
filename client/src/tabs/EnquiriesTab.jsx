import React, { useState } from 'react';

export default function EnquiriesTab({ 
  enquiries, 
  handleUpdateEnquiryStatus, 
  handleDeleteEnquiry 
}) {
  const [selectedStatus, setSelectedStatus] = useState('All');
  const [selectedClass, setSelectedClass] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  
  const [noteModalOpen, setNoteModalOpen] = useState(false);
  const [activeEnq, setActiveEnq] = useState(null);
  const [noteText, setNoteText] = useState('');

  // 1. Client-side Search and Filter logic
  const filteredEnquiries = enquiries.filter(enq => {
    const matchesStatus = selectedStatus === 'All' || enq.status === selectedStatus;
    const matchesClass = selectedClass === 'All' || enq.targetClass === selectedClass;
    
    const searchLower = searchQuery.toLowerCase();
    const matchesSearch = !searchQuery || 
      enq.studentName.toLowerCase().includes(searchLower) ||
      enq.parentName.toLowerCase().includes(searchLower) ||
      enq.fatherName.toLowerCase().includes(searchLower) ||
      (enq.motherName && enq.motherName.toLowerCase().includes(searchLower)) ||
      enq.phone.includes(searchLower) ||
      enq.whatsappNumber.includes(searchLower) ||
      (enq.email && enq.email.toLowerCase().includes(searchLower)) ||
      enq.city.toLowerCase().includes(searchLower) ||
      enq.state.toLowerCase().includes(searchLower);

    return matchesStatus && matchesClass && matchesSearch;
  });

  // Extract unique classes from enquiries for the filter dropdown
  const classesList = ['All', ...new Set(enquiries.map(e => e.targetClass).filter(Boolean))];

  const openNoteModal = (enq) => {
    setActiveEnq(enq);
    setNoteText(enq.notes || '');
    setNoteModalOpen(true);
  };

  const handleNoteSubmit = async (e) => {
    e.preventDefault();
    const success = await handleUpdateEnquiryStatus(activeEnq._id, activeEnq.status, noteText);
    if (success) {
      setNoteModalOpen(false);
    }
  };

  // =========================================================================
  // Export to CSV Function
  // =========================================================================
  const exportToCSV = () => {
    const headers = [
      'Student Name', 
      'Parent Name', 
      'Father Name', 
      'Mother Name', 
      'Mobile Number', 
      'WhatsApp Number', 
      'Email Address', 
      'Class Applying For', 
      'City', 
      'State', 
      'Previous School', 
      'Message', 
      'Preferred Contact Time', 
      'IP Address', 
      'Status', 
      'Follow-up Notes', 
      'Submission Date'
    ];

    const rows = filteredEnquiries.map(enq => [
      enq.studentName,
      enq.parentName,
      enq.fatherName,
      enq.motherName || '',
      enq.phone,
      enq.whatsappNumber,
      enq.email || '',
      enq.targetClass,
      enq.city,
      enq.state,
      enq.previousSchool || '',
      enq.message.replace(/\n/g, ' '),
      enq.preferredContactTime || '',
      enq.ipAddress || '',
      enq.status,
      (enq.notes || '').replace(/\n/g, ' '),
      new Date(enq.createdAt).toLocaleString('en-IN')
    ]);

    const csvContent = "\uFEFF" + [
      headers.join(','), 
      ...rows.map(e => e.map(val => `"${String(val).replace(/"/g, '""')}"`).join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", `Admissions_Enquiries_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // =========================================================================
  // Export to Excel (.xls HTML table format)
  // =========================================================================
  const exportToExcel = () => {
    let table = `
      <html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:x="urn:schemas-microsoft-com:office:excel" xmlns="http://www.w3.org/TR/REC-html40">
      <head><meta charset="UTF-8"></head>
      <body>
      <table border="1">
        <tr style="background-color: #2563eb; color: white; font-weight: bold; font-family: sans-serif;">
          <th>Student Name</th>
          <th>Parent Name</th>
          <th>Father Name</th>
          <th>Mother Name</th>
          <th>Mobile Number</th>
          <th>WhatsApp Number</th>
          <th>Email Address</th>
          <th>Class Applying For</th>
          <th>City</th>
          <th>State</th>
          <th>Previous School</th>
          <th>Message</th>
          <th>Preferred Contact Time</th>
          <th>IP Address</th>
          <th>Status</th>
          <th>Follow-up Notes</th>
          <th>Submission Date</th>
        </tr>
    `;

    filteredEnquiries.forEach(enq => {
      table += `
        <tr style="font-family: sans-serif;">
          <td>${enq.studentName}</td>
          <td>${enq.parentName}</td>
          <td>${enq.fatherName}</td>
          <td>${enq.motherName || ''}</td>
          <td>'${enq.phone}</td>
          <td>'${enq.whatsappNumber}</td>
          <td>${enq.email || ''}</td>
          <td>${enq.targetClass}</td>
          <td>${enq.city}</td>
          <td>${enq.state}</td>
          <td>${enq.previousSchool || ''}</td>
          <td>${enq.message}</td>
          <td>${enq.preferredContactTime || ''}</td>
          <td>${enq.ipAddress || ''}</td>
          <td>${enq.status}</td>
          <td>${enq.notes || ''}</td>
          <td>${new Date(enq.createdAt).toLocaleString('en-IN')}</td>
        </tr>
      `;
    });

    table += `</body></html>`;

    const blob = new Blob([table], { type: 'application/vnd.ms-excel' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", `Admissions_Enquiries_${new Date().toISOString().slice(0, 10)}.xlsx`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="tab-wrapper animate-fade">
      
      {/* Title Header */}
      <div className="tab-header-actions flex-col-header">
        <div>
          <h2 className="tab-title">Admissions &amp; Enquiries Hub</h2>
          <p className="tab-subtitle">Manage queries submitted by parents. Filter status, search entries, add resolution follow-up logs, and export records.</p>
        </div>
      </div>

      {/* Filter and Export Toolbar Card */}
      <div className="toolbar-card glass-card">
        
        {/* Row 1: Search & Class Filters */}
        <div className="toolbar-search-row">
          <div className="form-group flex-1">
            <label className="form-label text-xs">Search records</label>
            <div className="search-input-wrap">
              <span className="material-icons search-icon">search</span>
              <input
                type="text"
                placeholder="Search by student, parent, phone, email, city..."
                className="form-input search-input-pad"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>

          <div className="form-group select-filter-group">
            <label className="form-label text-xs">Filter by Grade</label>
            <select
              className="form-input select-styled"
              value={selectedClass}
              onChange={(e) => setSelectedClass(e.target.value)}
            >
              {classesList.map(cls => (
                <option key={cls} value={cls}>{cls}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Row 2: Status & Export Buttons */}
        <div className="toolbar-actions-row">
          
          {/* Status Tabs */}
          <div className="status-tabs-container">
            {['All', 'New', 'Contacted', 'Admission Confirmed', 'Rejected', 'Closed'].map((status) => (
              <button
                key={status}
                className={`status-filter-btn ${selectedStatus === status ? 'active' : ''}`}
                onClick={() => setSelectedStatus(status)}
              >
                {status}
              </button>
            ))}
          </div>

          {/* Export Group */}
          <div className="export-btn-group">
            <button onClick={exportToCSV} className="btn btn-secondary btn-xsmall flex-center">
              <span className="material-icons text-sm mr-1">download</span> Export CSV
            </button>
            <button onClick={exportToExcel} className="btn btn-primary btn-xsmall flex-center">
              <span className="material-icons text-sm mr-1">grid_on</span> Export Excel (.xlsx)
            </button>
          </div>

        </div>
      </div>

      {/* Enquiries Grid */}
      {filteredEnquiries.length === 0 ? (
        <div className="empty-state glass-card mt-20">
          <span className="material-icons">contact_support</span>
          <p>No enquiries found matching search criteria.</p>
        </div>
      ) : (
        <div className="enquiries-admin-list mt-20">
          {filteredEnquiries.map((enq) => (
            <div 
              key={enq._id} 
              className={`enquiry-admin-card glass-card ${
                enq.status === 'New' ? 'enq-new-border' : 
                enq.status === 'Admission Confirmed' ? 'enq-confirmed-border' : 
                enq.status === 'Rejected' ? 'enq-rejected-border' : ''
              }`}
            >
              
              {/* Header block with Name, Target Class & Status Dropdown */}
              <div className="enq-header-strip">
                <div>
                  <div className="title-wrapper-row">
                    <h3 className="student-name-text">{enq.studentName}</h3>
                    <span className="class-badge-pill">{enq.targetClass}</span>
                  </div>
                  
                  <p className="parent-sub-text">
                    Parent: <strong>{enq.parentName}</strong> (Father: <strong>{enq.fatherName}</strong>{enq.motherName ? `, Mother: ${enq.motherName}` : ''})
                  </p>
                </div>
                
                {/* Status select dropdown */}
                <div className="status-dropdown-wrap">
                  <select
                    className={`status-select-badge select-badge-${enq.status.toLowerCase().replace(/ /g, '-')}`}
                    value={enq.status}
                    onChange={(e) => handleUpdateEnquiryStatus(enq._id, e.target.value, enq.notes)}
                  >
                    <option value="New">New</option>
                    <option value="Contacted">Contacted</option>
                    <option value="Admission Confirmed">Admission Confirmed</option>
                    <option value="Rejected">Rejected</option>
                    <option value="Closed">Closed</option>
                  </select>
                </div>
              </div>

              {/* Grid of contact coordinates */}
              <div className="enq-metadata-grid">
                <div className="meta-info-item">
                  <span className="material-icons meta-icon">location_on</span>
                  <span><strong>City:</strong> {enq.city}, {enq.state}</span>
                </div>
                <div className="meta-info-item">
                  <span className="material-icons meta-icon">chat</span>
                  <span><strong>WhatsApp:</strong> {enq.whatsappNumber}</span>
                </div>
                <div className="meta-info-item">
                  <span className="material-icons meta-icon">history_edu</span>
                  <span><strong>Prev School:</strong> {enq.previousSchool || 'None'}</span>
                </div>
                <div className="meta-info-item">
                  <span className="material-icons meta-icon">schedule</span>
                  <span><strong>Contact Time:</strong> {enq.preferredContactTime || 'Anytime'}</span>
                </div>
              </div>

              {/* Message block */}
              <div className="enq-message-content">
                <span className="text-xs font-bold uppercase text-muted block mb-1">Parent Message:</span>
                <p className="message-text">&ldquo;{enq.message}&rdquo;</p>
              </div>

              {/* Follow-up notes */}
              {enq.notes && (
                <div className="enq-notes-content">
                  <span className="text-xs font-bold uppercase text-primary block mb-1">Follow-up Notes:</span>
                  <p className="notes-text">{enq.notes}</p>
                </div>
              )}

              {/* Footer row */}
              <div className="enq-footer-row">
                <div className="enq-contact-info-row text-xs text-muted">
                  <span className="flex-center"><span className="material-icons text-sm mr-1">phone</span> {enq.phone}</span>
                  {enq.email && <span className="flex-center"><span className="material-icons text-sm mr-1">email</span> {enq.email}</span>}
                  <span className="flex-center"><span className="material-icons text-sm mr-1">calendar_today</span> Submitted: {new Date(enq.createdAt).toLocaleString()}</span>
                  {enq.ipAddress && <span className="flex-center"><span className="material-icons text-sm mr-1">computer</span> IP: {enq.ipAddress}</span>}
                </div>
                
                <div className="enq-action-buttons">
                  <button onClick={() => openNoteModal(enq)} className="btn btn-secondary btn-xsmall">
                    <span className="material-icons text-sm">edit_note</span> {enq.notes ? 'Edit Notes' : 'Add Notes'}
                  </button>
                  <button onClick={() => handleDeleteEnquiry(enq._id)} className="btn-delete-asset" title="Delete enquiry record">
                    <span className="material-icons">delete</span>
                  </button>
                </div>
              </div>

            </div>
          ))}
        </div>
      )}

      {/* Add note modal */}
      {noteModalOpen && (
        <div className="modal-overlay" onClick={() => setNoteModalOpen(false)}>
          <div className="modal-box glass-panel" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3 className="modal-title">Follow-up Resolution Notes</h3>
              <button className="modal-close-btn" onClick={() => setNoteModalOpen(false)}>&times;</button>
            </div>
            
            <form onSubmit={handleNoteSubmit} className="modal-form">
              <div className="form-group">
                <label className="form-label" htmlFor="notes">Notes for {activeEnq?.studentName}'s Inquiry</label>
                <textarea
                  name="notes"
                  id="notes"
                  className="form-input"
                  placeholder="Record what was discussed with the parents, scheduled interviews, resolutions, etc."
                  value={noteText}
                  onChange={(e) => setNoteText(e.target.value)}
                  style={{ minHeight: '150px' }}
                ></textarea>
              </div>

              <button type="submit" className="btn btn-primary w-full">
                Save Notes
              </button>
            </form>
          </div>
        </div>
      )}

      <style>{`
        .toolbar-card {
          padding: 24px;
          margin-top: 24px;
          display: flex;
          flex-direction: column;
          gap: 20px;
        }
        
        .toolbar-search-row {
          display: flex;
          gap: 20px;
          align-items: flex-end;
          flex-wrap: wrap;
        }
        
        .search-input-wrap {
          position: relative;
          display: flex;
          align-items: center;
        }
        .search-icon {
          position: absolute;
          left: 16px;
          color: var(--text-muted);
          pointer-events: none;
        }
        .search-input-pad {
          padding-left: 48px !important;
        }
        .select-filter-group {
          min-width: 180px;
        }
        
        .toolbar-actions-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 20px;
          flex-wrap: wrap;
        }
        
        .export-btn-group {
          display: flex;
          gap: 12px;
        }
        
        .flex-1 {
          flex: 1;
        }
        .mt-20 {
          margin-top: 20px;
        }
        
        .enq-new-border { border-left-color: #f59e0b !important; }
        .enq-confirmed-border { border-left-color: #10b981 !important; }
        .enq-rejected-border { border-left-color: #ef4444 !important; }
        
        .title-wrapper-row {
          display: flex;
          align-items: center;
          gap: 12px;
        }
        .class-badge-pill {
          background: var(--primary-glow);
          color: var(--primary);
          font-size: 11px;
          font-weight: 800;
          padding: 4px 12px;
          border-radius: var(--radius-full);
          text-transform: uppercase;
        }
        
        .enq-metadata-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 16px;
          margin-bottom: 16px;
          background: rgba(255, 255, 255, 0.01);
          border: 1px solid var(--border-light);
          padding: 12px 16px;
          border-radius: var(--radius-md);
        }
        @media (max-width: 968px) {
          .enq-metadata-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }
        @media (max-width: 480px) {
          .enq-metadata-grid {
            grid-template-columns: 1fr;
          }
        }
        .meta-info-item {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 12.5px;
          color: var(--text-secondary);
        }
        .meta-icon {
          font-size: 16px;
          color: var(--primary);
        }
        
        /* Status Badge Styling colors */
        .select-badge-admission-confirmed {
          background-color: rgba(16, 185, 129, 0.15) !important;
          color: #10b981 !important;
          background-image: url("data:image/svg+xml;charset=UTF-8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24' fill='none' stroke='%2310b981' stroke-width='3' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpolyline points='6 9 12 15 18 9'%3E%3C/polyline%3E%3C/svg%3E") !important;
        }
        .select-badge-rejected {
          background-color: rgba(239, 68, 68, 0.15) !important;
          color: #ef4444 !important;
          background-image: url("data:image/svg+xml;charset=UTF-8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24' fill='none' stroke='%23ef4444' stroke-width='3' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpolyline points='6 9 12 15 18 9'%3E%3C/polyline%3E%3C/svg%3E") !important;
        }
      `}</style>
    </div>
  );
}
