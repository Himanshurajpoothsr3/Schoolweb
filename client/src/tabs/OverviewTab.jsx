import React from 'react';

export default function OverviewTab({ stats, switchTab, recentEnquiries, handleUpdateEnquiryStatus }) {
  return (
    <div className="overview-container animate-fade">
      {/* Dynamic widgets grid */}
      <div className="stats-widgets-grid">
        <div className="widget-card glass-card">
          <div className="widget-icon bg-blue">
            <span className="material-icons">contact_support</span>
          </div>
          <div className="widget-texts">
            <span className="widget-value">{stats.enquiries}</span>
            <span className="widget-label">Parent Enquiries</span>
          </div>
        </div>

        <div className="widget-card glass-card">
          <div className="widget-icon bg-emerald">
            <span className="material-icons">campaign</span>
          </div>
          <div className="widget-texts">
            <span className="widget-value">{stats.announcements}</span>
            <span className="widget-label">Announcements</span>
          </div>
        </div>

        <div className="widget-card glass-card">
          <div className="widget-icon bg-amber">
            <span className="material-icons">people</span>
          </div>
          <div className="widget-texts">
            <span className="widget-value">{stats.teachers}</span>
            <span className="widget-label">Active Teachers</span>
          </div>
        </div>

        <div className="widget-card glass-card">
          <div className="widget-icon bg-indigo">
            <span className="material-icons">photo_library</span>
          </div>
          <div className="widget-texts">
            <span className="widget-value">{stats.gallery}</span>
            <span className="widget-label">Gallery Photos</span>
          </div>
        </div>
      </div>

      {/* Quick shortcuts and Recent actions */}
      <div className="overview-action-grid">
        {/* Quick actions */}
        <div className="actions-card admin-card">
          <h3 className="card-title">Quick Actions</h3>
          <div className="actions-button-grid">
            <button onClick={() => switchTab('announcements')} className="action-item glass-card">
              <span className="material-icons text-emerald">add_circle</span>
              <span className="action-name">New Announcement</span>
              <span className="action-sub">Post notice board updates</span>
            </button>
            <button onClick={() => switchTab('gallery')} className="action-item glass-card">
              <span className="material-icons text-blue">cloud_upload</span>
              <span className="action-name">Upload Photos</span>
              <span className="action-sub">Upload campus pictures</span>
            </button>
            <button onClick={() => switchTab('teachers')} className="action-item glass-card">
              <span className="material-icons text-amber">person_add</span>
              <span className="action-name">Add Teacher</span>
              <span className="action-sub">Register senior faculty</span>
            </button>
            <button onClick={() => switchTab('settings')} className="action-item glass-card">
              <span className="material-icons text-indigo">manage_accounts</span>
              <span className="action-name">School Config</span>
              <span className="action-sub">Change colors &amp; logos</span>
            </button>
          </div>
        </div>

        {/* Recent enquiries */}
        <div className="recent-enquiries-card admin-card">
          <div className="card-header-row">
            <h3 className="card-title">Recent Parent Enquiries</h3>
            <button onClick={() => switchTab('enquiries')} className="card-link">View All</button>
          </div>

          <div className="enquiries-mini-list">
            {recentEnquiries.length === 0 ? (
              <p className="no-data-msg">No enquiries received yet.</p>
            ) : (
              recentEnquiries.slice(0, 3).map((enq) => (
                <div key={enq._id} className="enq-mini-item glass-card">
                  <div className="enq-mini-header">
                    <div>
                      <span className="student-tag">{enq.studentName}</span>
                      <span className="parent-tag">({enq.parentName})</span>
                    </div>
                    <span className={`badge ${
                      enq.status === 'New' ? 'badge-danger' : 
                      enq.status === 'Contacted' ? 'badge-warning' : 'badge-success'
                    }`}>
                      {enq.status}
                    </span>
                  </div>
                  <p className="enq-mini-msg">&ldquo;{enq.message}&rdquo;</p>
                  <div className="enq-mini-footer">
                    <span className="enq-time text-xs text-muted">
                      {new Date(enq.createdAt).toLocaleDateString()}
                    </span>
                    {enq.status === 'New' && (
                      <button 
                        onClick={() => handleUpdateEnquiryStatus(enq._id, 'Contacted', 'Auto-contacted via overview')} 
                        className="btn-text-action"
                      >
                        Mark Contacted
                      </button>
                    )}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      <style>{`
        .overview-container {
          display: flex;
          flex-direction: column;
          gap: 40px;
        }
        .stats-widgets-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 24px;
        }
        @media (max-width: 1024px) {
          .stats-widgets-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }
        @media (max-width: 580px) {
          .stats-widgets-grid {
            grid-template-columns: 1fr;
          }
        }
        .widget-card {
          display: flex;
          align-items: center;
          gap: 20px;
          padding: 24px;
        }
        .widget-icon {
          width: 52px;
          height: 52px;
          border-radius: var(--radius-md);
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
        }
        .widget-icon .material-icons {
          font-size: 24px;
        }
        .bg-blue { background: #3b82f6; box-shadow: 0 4px 14px rgba(59, 130, 246, 0.4); }
        .bg-emerald { background: #10b981; box-shadow: 0 4px 14px rgba(16, 185, 129, 0.4); }
        .bg-amber { background: #f59e0b; box-shadow: 0 4px 14px rgba(245, 158, 11, 0.4); }
        .bg-indigo { background: #6366f1; box-shadow: 0 4px 14px rgba(99, 102, 241, 0.4); }
        
        .widget-texts {
          display: flex;
          flex-direction: column;
        }
        .widget-value {
          font-size: 32px;
          font-weight: 900;
          font-family: var(--font-display);
          color: var(--text-main);
          line-height: 1.1;
        }
        .widget-label {
          font-size: 11px;
          font-weight: 700;
          text-transform: uppercase;
          color: var(--text-muted);
          margin-top: 4px;
          letter-spacing: 0.05em;
        }

        .overview-action-grid {
          display: grid;
          grid-template-columns: 1.1fr 0.9fr;
          gap: 32px;
          align-items: start;
        }
        @media (max-width: 968px) {
          .overview-action-grid {
            grid-template-columns: 1fr;
          }
        }
        .card-title {
          font-size: 18px;
          font-weight: 800;
          margin-bottom: 24px;
          color: var(--text-main);
        }
        .actions-button-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 16px;
        }
        @media (max-width: 480px) {
          .actions-button-grid {
            grid-template-columns: 1fr;
          }
        }
        .action-item {
          padding: 20px;
          text-align: left;
          cursor: pointer;
          display: flex;
          flex-direction: column;
          gap: 6px;
        }
        .action-item .material-icons {
          font-size: 24px;
          margin-bottom: 4px;
        }
        .action-name {
          font-weight: 750;
          font-size: 14px;
          color: var(--text-main);
        }
        .action-sub {
          font-size: 11px;
          color: var(--text-muted);
          line-height: 1.3;
        }

        .card-header-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 24px;
        }
        .card-link {
          font-size: 12px;
          font-weight: 700;
          text-transform: uppercase;
          color: var(--primary);
        }
        .enquiries-mini-list {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }
        .enq-mini-item {
          padding: 20px;
        }
        .enq-mini-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          margin-bottom: 8px;
        }
        .student-tag {
          font-weight: 750;
          font-size: 14px;
          color: var(--text-main);
        }
        .parent-tag {
          font-size: 12px;
          color: var(--text-muted);
          margin-left: 4px;
        }
        .enq-mini-msg {
          font-size: 13px;
          color: var(--text-secondary);
          line-height: 1.4;
          font-style: italic;
          margin-bottom: 12px;
        }
        .enq-mini-footer {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        .btn-text-action {
          background: transparent;
          color: var(--primary);
          font-size: 12px;
          font-weight: 700;
          text-transform: uppercase;
          cursor: pointer;
        }
        .no-data-msg {
          text-align: center;
          color: var(--text-muted);
          padding: 40px 20px;
          font-size: 14px;
        }
      `}</style>
    </div>
  );
}
