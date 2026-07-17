import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { useSettings } from '../context/SettingsContext';
import Loader from '../components/Loader';
import SEO from '../components/SEO';

// Import Tabs
import OverviewTab from '../tabs/OverviewTab';
import AnnouncementsTab from '../tabs/AnnouncementsTab';
import GalleryTab from '../tabs/GalleryTab';
import TeachersTab from '../tabs/TeachersTab';
import EnquiriesTab from '../tabs/EnquiriesTab';
import SettingsTab from '../tabs/SettingsTab';

export default function AdminDashboard() {
  const { admin, loading: authLoading, logout } = useAuth();
  const { settings } = useSettings();
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState('dashboard');
  const [loadingData, setLoadingData] = useState(true);

  // Core CMS states
  const [announcements, setAnnouncements] = useState([]);
  const [teachers, setTeachers] = useState([]);
  const [gallery, setGallery] = useState([]);
  const [enquiries, setEnquiries] = useState([]);

  // Dashboard Stats overview
  const [stats, setStats] = useState({
    enquiries: 0,
    announcements: 0,
    teachers: 0,
    gallery: 0
  });

  // Guard: if not authenticated, redirect to login
  useEffect(() => {
    if (!authLoading && !admin) {
      navigate('/admin/login');
    }
  }, [admin, authLoading, navigate]);

  const fetchDashboardData = useCallback(async () => {
    if (!admin) return;
    try {
      setLoadingData(true);
      const [annRes, teachRes, galRes, enqRes] = await Promise.all([
        axios.get('/api/announcements'),
        axios.get('/api/teachers'),
        axios.get('/api/gallery'),
        axios.get('/api/enquiries', { withCredentials: true })
      ]);

      if (annRes.data.success) setAnnouncements(annRes.data.data);
      if (teachRes.data.success) setTeachers(teachRes.data.data);
      if (galRes.data.success) setGallery(galRes.data.data);
      if (enqRes.data.success) setEnquiries(enqRes.data.data);

      setStats({
        announcements: annRes.data.success ? annRes.data.count : 0,
        teachers: teachRes.data.success ? teachRes.data.count : 0,
        gallery: galRes.data.success ? galRes.data.count : 0,
        enquiries: enqRes.data.success ? enqRes.data.count : 0
      });
    } catch (err) {
      console.error('Failed to load dashboard data:', err);
    } finally {
      setLoadingData(false);
    }
  }, [admin]);

  useEffect(() => {
    fetchDashboardData();
  }, [fetchDashboardData]);

  const handleLogout = async () => {
    if (!window.confirm('Are you sure you want to exit the administration console?')) return;
    const res = await logout();
    if (res.success) {
      navigate('/admin/login');
    } else {
      alert(res.message);
    }
  };

  // =========================================================================
  // Announcements actions
  // =========================================================================
  const handleSaveAnnouncement = async (id, data) => {
    try {
      let res;
      if (id) {
        res = await axios.put(`/api/announcements/${id}`, data, { withCredentials: true });
      } else {
        res = await axios.post('/api/announcements', data, { withCredentials: true });
      }
      if (res.data.success) {
        fetchDashboardData();
        return true;
      }
      return false;
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to save announcement');
      return false;
    }
  };

  const handleDeleteAnnouncement = async (id) => {
    if (!window.confirm('Wipe out this notice permanently?')) return;
    try {
      const res = await axios.delete(`/api/announcements/${id}`, { withCredentials: true });
      if (res.data.success) {
        fetchDashboardData();
      }
    } catch (err) {
      alert('Delete failed.');
    }
  };

  const handleTogglePin = async (id, currentPinned) => {
    try {
      const res = await axios.put(`/api/announcements/${id}`, { pinned: !currentPinned }, { withCredentials: true });
      if (res.data.success) {
        fetchDashboardData();
      }
    } catch (err) {
      alert('Failed to pin.');
    }
  };

  // =========================================================================
  // Gallery actions
  // =========================================================================
  const handleRenameImage = async (id, data) => {
    try {
      const res = await axios.put(`/api/gallery/${id}`, data, { withCredentials: true });
      if (res.data.success) {
        fetchDashboardData();
        return true;
      }
      return false;
    } catch (err) {
      alert('Rename failed.');
      return false;
    }
  };

  const handleDeleteImage = async (id) => {
    if (!window.confirm('Delete photo permanently from Cloudinary?')) return;
    try {
      const res = await axios.delete(`/api/gallery/${id}`, { withCredentials: true });
      if (res.data.success) {
        fetchDashboardData();
      }
    } catch (err) {
      alert('Failed to delete photo.');
    }
  };

  // =========================================================================
  // Teachers actions
  // =========================================================================
  const handleSaveTeacher = async (id, formData) => {
    try {
      let res;
      if (id) {
        res = await axios.put(`/api/teachers/${id}`, formData, {
          headers: { 'Content-Type': 'multipart/form-data' },
          withCredentials: true
        });
      } else {
        res = await axios.post('/api/teachers', formData, {
          headers: { 'Content-Type': 'multipart/form-data' },
          withCredentials: true
        });
      }
      if (res.data.success) {
        fetchDashboardData();
        return true;
      }
      return false;
    } catch (err) {
      alert('Failed to save profile.');
      return false;
    }
  };

  const handleDeleteTeacher = async (id) => {
    if (!window.confirm('Remove this teacher profile from directory?')) return;
    try {
      const res = await axios.delete(`/api/teachers/${id}`, { withCredentials: true });
      if (res.data.success) {
        fetchDashboardData();
      }
    } catch (err) {
      alert('Failed to delete teacher.');
    }
  };

  // =========================================================================
  // Enquiries actions
  // =========================================================================
  const handleUpdateEnquiryStatus = async (id, status, notes) => {
    try {
      const res = await axios.put(`/api/enquiries/${id}`, { status, notes }, { withCredentials: true });
      if (res.data.success) {
        fetchDashboardData();
        return true;
      }
      return false;
    } catch (err) {
      alert('Failed to update enquiry.');
      return false;
    }
  };

  const handleDeleteEnquiry = async (id) => {
    if (!window.confirm('Delete enquiry history entry?')) return;
    try {
      const res = await axios.delete(`/api/enquiries/${id}`, { withCredentials: true });
      if (res.data.success) {
        fetchDashboardData();
      }
    } catch (err) {
      alert('Delete failed.');
    }
  };

  if (authLoading || !admin) {
    return <Loader message="Authenticating Workspace Security..." />;
  }

  const schoolName = settings?.schoolName || 'School CMS';

  return (
    <>
      <SEO title="Administration Workspace Console" description="Administrative control panel for CMS." />

      <div className="admin-container">
        {/* Sidebar */}
        <aside className="admin-sidebar">
          <div className="sidebar-brand-block">
            <span className="material-icons brand-icon">admin_panel_settings</span>
            <div className="brand-texts">
              <span className="brand-title">CMS Console</span>
              <span className="brand-subtitle">{settings?.shortName || 'Pinecrest'}</span>
            </div>
          </div>

          <nav className="sidebar-nav">
            <button 
              onClick={() => setActiveTab('dashboard')} 
              className={`admin-nav-item ${activeTab === 'dashboard' ? 'active' : ''}`}
            >
              <span className="material-icons">dashboard</span> Overview
            </button>
            <button 
              onClick={() => setActiveTab('announcements')} 
              className={`admin-nav-item ${activeTab === 'announcements' ? 'active' : ''}`}
            >
              <span className="material-icons">campaign</span> Announcements
            </button>
            <button 
              onClick={() => setActiveTab('gallery')} 
              className={`admin-nav-item ${activeTab === 'gallery' ? 'active' : ''}`}
            >
              <span className="material-icons">photo_library</span> Photo Gallery
            </button>
            <button 
              onClick={() => setActiveTab('teachers')} 
              className={`admin-nav-item ${activeTab === 'teachers' ? 'active' : ''}`}
            >
              <span className="material-icons">people</span> Teachers Directory
            </button>
            <button 
              onClick={() => setActiveTab('enquiries')} 
              className={`admin-nav-item ${activeTab === 'enquiries' ? 'active' : ''}`}
            >
              <span className="material-icons">contact_support</span> Parent Enquiries
            </button>
            <button 
              onClick={() => setActiveTab('settings')} 
              className={`admin-nav-item ${activeTab === 'settings' ? 'active' : ''}`}
            >
              <span className="material-icons">settings</span> School Config
            </button>
          </nav>

          <div className="sidebar-footer">
            <a href="/" target="_blank" rel="noopener noreferrer" className="btn btn-secondary btn-xsmall w-full mb-10 flex-center">
              <span className="material-icons text-sm mr-1">open_in_new</span> Visit Home Page
            </a>
            <button onClick={handleLogout} className="btn-logout w-full">
              <span className="material-icons text-sm">logout</span> Exit Dashboard
            </button>
          </div>
        </aside>

        {/* Workspace content area */}
        <main className="admin-content">
          <header className="admin-header-strip">
            <div className="user-greeting">
              <span className="text-muted">Logged in as:</span>
              <strong className="text-main ml-4">{admin?.username}</strong>
            </div>
            <div className="nav-actions">
              <span className="badge badge-success">Online</span>
            </div>
          </header>

          <div className="admin-main-section">
            {loadingData ? (
              <div className="loader-block">
                <div className="loader-spinner"></div>
                <p className="mt-16 text-muted">Retrieving Database Parameters...</p>
              </div>
            ) : (
              <>
                {activeTab === 'dashboard' && (
                  <OverviewTab 
                    stats={stats} 
                    switchTab={setActiveTab} 
                    recentEnquiries={enquiries}
                    handleUpdateEnquiryStatus={handleUpdateEnquiryStatus}
                  />
                )}
                {activeTab === 'announcements' && (
                  <AnnouncementsTab 
                    announcements={announcements} 
                    handleSaveAnnouncement={handleSaveAnnouncement}
                    handleDeleteAnnouncement={handleDeleteAnnouncement}
                    handleTogglePin={handleTogglePin}
                  />
                )}
                {activeTab === 'gallery' && (
                  <GalleryTab 
                    images={gallery} 
                    handleRenameImage={handleRenameImage}
                    handleDeleteImage={handleDeleteImage}
                    refreshGallery={fetchDashboardData}
                  />
                )}
                {activeTab === 'teachers' && (
                  <TeachersTab 
                    teachers={teachers} 
                    handleSaveTeacher={handleSaveTeacher}
                    handleDeleteTeacher={handleDeleteTeacher}
                  />
                )}
                {activeTab === 'enquiries' && (
                  <EnquiriesTab 
                    enquiries={enquiries} 
                    handleUpdateEnquiryStatus={handleUpdateEnquiryStatus}
                    handleDeleteEnquiry={handleDeleteEnquiry}
                  />
                )}
                {activeTab === 'settings' && (
                  <SettingsTab />
                )}
              </>
            )}
          </div>
        </main>
      </div>

      <style>{`
        .sidebar-brand-block {
          padding: 24px 20px;
          border-bottom: 1px solid #1e293b;
          display: flex;
          align-items: center;
          gap: 12px;
        }
        .brand-icon {
          font-size: 32px;
          color: var(--primary);
        }
        .brand-texts {
          display: flex;
          flex-direction: column;
        }
        .brand-title {
          font-family: var(--font-display);
          font-weight: 800;
          font-size: 16px;
          color: white;
          line-height: 1.1;
        }
        .brand-subtitle {
          font-size: 10px;
          text-transform: uppercase;
          letter-spacing: 0.1em;
          color: #64748b;
          margin-top: 2px;
        }
        
        .sidebar-nav {
          flex: 1;
          padding: 20px 0;
          display: flex;
          flex-direction: column;
          gap: 4px;
        }
        .sidebar-footer {
          padding: 20px;
          border-top: 1px solid #1e293b;
        }
        
        .btn-logout {
          background: rgba(239, 68, 68, 0.08);
          border: 1px solid rgba(239, 68, 68, 0.2);
          color: #f87171;
          padding: 10px 18px;
          border-radius: var(--radius-full);
          font-size: 12px;
          font-weight: 700;
          text-transform: uppercase;
          cursor: pointer;
          transition: all var(--transition-fast);
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 6px;
        }
        .btn-logout:hover {
          background: #ef4444;
          color: white;
          border-color: #ef4444;
        }
        
        .admin-header-strip {
          background: var(--bg-surface-glass);
          border-bottom: 1px solid var(--border-glass);
          margin: -40px -40px 32px;
          padding: 16px 40px;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        @media (max-width: 968px) {
          .admin-header-strip {
            margin: -24px -24px 24px;
            padding: 16px 24px;
          }
        }
        .ml-4 {
          margin-left: 6px;
        }
        
        .loader-block {
          padding: 80px 0;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
        }
        .mt-16 {
          margin-top: 16px;
        }
      `}</style>
    </>
  );
}
