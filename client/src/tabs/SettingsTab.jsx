import React, { useState, useRef, useEffect } from 'react';
import axios from 'axios';
import { useSettings } from '../context/SettingsContext';
import { useAuth } from '../context/AuthContext';

export default function SettingsTab() {
  const { settings, refreshSettings } = useSettings();
  const { admin, updateCredentials } = useAuth();
  
  const logoInputRef = useRef(null);
  const principalInputRef = useRef(null);

  // Forms state
  const [generalData, setGeneralData] = useState({
    schoolName: '',
    shortName: '',
    address: '',
    phone: '',
    email: '',
    emergencyNumber: '',
    mapsUrl: '',
    workingHours: '',
    themePrimaryColor: '#0f172a',
    themeSecondaryColor: '#2563eb',
    admissionsOpen: true
  });

  const [aboutData, setAboutData] = useState({
    aboutUs: '',
    history: '',
    vision: '',
    mission: ''
  });

  const [principalData, setPrincipalData] = useState({
    principalName: '',
    principalMessage: ''
  });

  const [socialData, setSocialData] = useState({
    facebookUrl: '',
    instagramUrl: '',
    twitterUrl: '',
    youtubeUrl: ''
  });

  // Admin login credentials
  const [adminUsername, setAdminUsername] = useState('');
  const [adminPassword, setAdminPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  // Upload/Save loaders
  const [savingGeneral, setSavingGeneral] = useState(false);
  const [savingAbout, setSavingAbout] = useState(false);
  const [savingPrincipal, setSavingPrincipal] = useState(false);
  const [savingSocial, setSavingSocial] = useState(false);
  const [savingAdmin, setSavingAdmin] = useState(false);
  
  const [logoUploading, setLogoUploading] = useState(false);
  const [principalPhotoUploading, setPrincipalPhotoUploading] = useState(false);

  // Sync settings parameters to states on load
  useEffect(() => {
    if (settings) {
      setGeneralData({
        schoolName: settings.schoolName || '',
        shortName: settings.shortName || '',
        address: settings.address || '',
        phone: settings.phone || '',
        email: settings.email || '',
        emergencyNumber: settings.emergencyNumber || '',
        mapsUrl: settings.mapsUrl || '',
        workingHours: settings.workingHours || '',
        themePrimaryColor: settings.themePrimaryColor || '#0f172a',
        themeSecondaryColor: settings.themeSecondaryColor || '#2563eb',
        admissionsOpen: settings.admissionsOpen !== undefined ? settings.admissionsOpen : true
      });

      setAboutData({
        aboutUs: settings.aboutUs || '',
        history: settings.history || '',
        vision: settings.vision || '',
        mission: settings.mission || ''
      });

      setPrincipalData({
        principalName: settings.principalName || '',
        principalMessage: settings.principalMessage || ''
      });

      setSocialData({
        facebookUrl: settings.facebookUrl || '',
        instagramUrl: settings.instagramUrl || '',
        twitterUrl: settings.twitterUrl || '',
        youtubeUrl: settings.youtubeUrl || ''
      });
    }
  }, [settings]);

  // Sync admin username state when admin state changes
  useEffect(() => {
    if (admin) {
      setAdminUsername(admin.username || '');
    }
  }, [admin]);

  const handleGeneralSubmit = async (e) => {
    e.preventDefault();
    try {
      setSavingGeneral(true);
      const res = await axios.put('/api/settings', generalData, { withCredentials: true });
      if (res.data.success) {
        alert('General settings saved successfully.');
        refreshSettings();
      }
    } catch (err) {
      alert('Failed to save settings.');
    } finally {
      setSavingGeneral(false);
    }
  };

  const handleAboutSubmit = async (e) => {
    e.preventDefault();
    try {
      setSavingAbout(true);
      const res = await axios.put('/api/settings', aboutData, { withCredentials: true });
      if (res.data.success) {
        alert('Academic descriptions saved.');
        refreshSettings();
      }
    } catch (err) {
      alert('Failed to save about details.');
    } finally {
      setSavingAbout(false);
    }
  };

  const handlePrincipalSubmit = async (e) => {
    e.preventDefault();
    try {
      setSavingPrincipal(true);
      const res = await axios.put('/api/settings', principalData, { withCredentials: true });
      if (res.data.success) {
        alert('Leadership message saved.');
        refreshSettings();
      }
    } catch (err) {
      alert('Failed to save principal message.');
    } finally {
      setSavingPrincipal(false);
    }
  };

  const handleSocialSubmit = async (e) => {
    e.preventDefault();
    try {
      setSavingSocial(true);
      const res = await axios.put('/api/settings', socialData, { withCredentials: true });
      if (res.data.success) {
        alert('Social links updated.');
        refreshSettings();
      }
    } catch (err) {
      alert('Failed to save social links.');
    } finally {
      setSavingSocial(false);
    }
  };

  const handleAdminSubmit = async (e) => {
    e.preventDefault();
    if (!adminUsername) {
      alert('Username is required.');
      return;
    }
    if (adminPassword && adminPassword !== confirmPassword) {
      alert('Passwords do not match.');
      return;
    }

    try {
      setSavingAdmin(true);
      const res = await updateCredentials(adminUsername, adminPassword);
      if (res.success) {
        alert('Admin credentials updated successfully!');
        setAdminPassword('');
        setConfirmPassword('');
      } else {
        alert(res.message);
      }
    } catch (err) {
      alert('Could not update admin login.');
    } finally {
      setSavingAdmin(false);
    }
  };

  // Logo file upload
  const handleLogoUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const formData = new FormData();
    formData.append('logo', file);

    try {
      setLogoUploading(true);
      const res = await axios.post('/api/settings/logo', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
        withCredentials: true
      });
      if (res.data.success) {
        refreshSettings();
        alert('School logo updated.');
      }
    } catch (err) {
      alert('Logo upload failed.');
    } finally {
      setLogoUploading(false);
      if (logoInputRef.current) logoInputRef.current.value = '';
    }
  };

  // Principal photo upload
  const handlePrincipalPhotoUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const formData = new FormData();
    formData.append('principalPhoto', file);

    try {
      setPrincipalPhotoUploading(true);
      const res = await axios.post('/api/settings/principal-photo', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
        withCredentials: true
      });
      if (res.data.success) {
        refreshSettings();
        alert('Principal photo updated.');
      }
    } catch (err) {
      alert('Principal photo upload failed.');
    } finally {
      setPrincipalPhotoUploading(false);
      if (principalInputRef.current) principalInputRef.current.value = '';
    }
  };

  return (
    <div className="tab-wrapper animate-fade">
      <div className="tab-header-actions">
        <div>
          <h2 className="tab-title">CMS System Configurations</h2>
          <p className="tab-subtitle">Configure school names, address contact coordinates, primary color themes, and media logos.</p>
        </div>
      </div>

      <div className="settings-tab-layout">
        {/* Left column: Brand Photos */}
        <div className="settings-left-col">
          {/* Logo card */}
          <div className="settings-photo-card admin-card">
            <h3 className="card-title">School Brand Logo</h3>
            <div className="logo-preview-box-large">
              {settings?.logoUrl ? (
                <img src={settings.logoUrl} alt="Logo Preview" />
              ) : (
                <span className="material-icons placeholder-icon-large">school</span>
              )}
            </div>
            <input
              type="file"
              ref={logoInputRef}
              onChange={handleLogoUpload}
              accept="image/*"
              className="hidden-file-input"
            />
            <button 
              onClick={() => logoInputRef.current.click()} 
              className="btn btn-secondary w-full"
              disabled={logoUploading}
            >
              {logoUploading ? 'Uploading Logo...' : 'Upload New Logo'}
            </button>
          </div>

          {/* Principal photo card */}
          <div className="settings-photo-card admin-card mt-24">
            <h3 className="card-title">Principal Photo</h3>
            <div className="principal-preview-box-large">
              {settings?.principalPhotoUrl ? (
                <img src={settings.principalPhotoUrl} alt="Principal Preview" />
              ) : (
                <span className="material-icons placeholder-icon-large">account_box</span>
              )}
            </div>
            <input
              type="file"
              ref={principalInputRef}
              onChange={handlePrincipalPhotoUpload}
              accept="image/*"
              className="hidden-file-input"
            />
            <button 
              onClick={() => principalInputRef.current.click()} 
              className="btn btn-secondary w-full"
              disabled={principalPhotoUploading}
            >
              {principalPhotoUploading ? 'Uploading Photo...' : 'Upload Photo'}
            </button>
          </div>
        </div>

        {/* Right column: Forms */}
        <div className="settings-right-col">
          
          {/* 1. General particulars form */}
          <div className="admin-card">
            <h3 className="card-title">General Particulars</h3>
            <form onSubmit={handleGeneralSubmit} className="settings-form-block">
              <div className="grid-2">
                <div className="form-group">
                  <label className="form-label">School Name</label>
                  <input
                    type="text"
                    className="form-input"
                    value={generalData.schoolName}
                    onChange={(e) => setGeneralData(prev => ({ ...prev, schoolName: e.target.value }))}
                    required
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Short Name (Shorthand)</label>
                  <input
                    type="text"
                    className="form-input"
                    value={generalData.shortName}
                    onChange={(e) => setGeneralData(prev => ({ ...prev, shortName: e.target.value }))}
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Physical Address</label>
                <input
                  type="text"
                  className="form-input"
                  value={generalData.address}
                  onChange={(e) => setGeneralData(prev => ({ ...prev, address: e.target.value }))}
                  required
                />
              </div>

              <div className="grid-2">
                <div className="form-group">
                  <label className="form-label">Phone Line</label>
                  <input
                    type="text"
                    className="form-input"
                    value={generalData.phone}
                    onChange={(e) => setGeneralData(prev => ({ ...prev, phone: e.target.value }))}
                    required
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Office Email</label>
                  <input
                    type="email"
                    className="form-input"
                    value={generalData.email}
                    onChange={(e) => setGeneralData(prev => ({ ...prev, email: e.target.value }))}
                    required
                  />
                </div>
              </div>

              <div className="grid-2">
                <div className="form-group">
                  <label className="form-label">Emergency Phone (Optional)</label>
                  <input
                    type="text"
                    className="form-input"
                    value={generalData.emergencyNumber}
                    onChange={(e) => setGeneralData(prev => ({ ...prev, emergencyNumber: e.target.value }))}
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Working Hours Description</label>
                  <input
                    type="text"
                    className="form-input"
                    value={generalData.workingHours}
                    onChange={(e) => setGeneralData(prev => ({ ...prev, workingHours: e.target.value }))}
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Google Maps Embed URL</label>
                <input
                  type="text"
                  className="form-input"
                  value={generalData.mapsUrl}
                  onChange={(e) => setGeneralData(prev => ({ ...prev, mapsUrl: e.target.value }))}
                  placeholder="https://www.google.com/maps/embed?pb=..."
                />
              </div>

              <div className="grid-2">
                <div className="form-group">
                  <label className="form-label">Primary Color Theme</label>
                  <div className="color-picker-wrap">
                    <input
                      type="color"
                      className="color-input"
                      value={generalData.themePrimaryColor}
                      onChange={(e) => setGeneralData(prev => ({ ...prev, themePrimaryColor: e.target.value }))}
                    />
                    <input
                      type="text"
                      className="form-input color-text"
                      value={generalData.themePrimaryColor}
                      onChange={(e) => setGeneralData(prev => ({ ...prev, themePrimaryColor: e.target.value }))}
                    />
                  </div>
                </div>
                <div className="form-group">
                  <label className="form-label">Secondary Color Theme</label>
                  <div className="color-picker-wrap">
                    <input
                      type="color"
                      className="color-input"
                      value={generalData.themeSecondaryColor}
                      onChange={(e) => setGeneralData(prev => ({ ...prev, themeSecondaryColor: e.target.value }))}
                    />
                    <input
                      type="text"
                      className="form-input color-text"
                      value={generalData.themeSecondaryColor}
                      onChange={(e) => setGeneralData(prev => ({ ...prev, themeSecondaryColor: e.target.value }))}
                    />
                  </div>
                </div>
              </div>

              <div className="form-group flex-row">
                <label className="checkbox-wrap">
                  <input
                    type="checkbox"
                    checked={generalData.admissionsOpen}
                    onChange={(e) => setGeneralData(prev => ({ ...prev, admissionsOpen: e.target.checked }))}
                  />
                  <span className="text-sm font-bold">Open Online Admissions banner</span>
                </label>
              </div>

              <button type="submit" className="btn btn-primary" disabled={savingGeneral}>
                {savingGeneral ? 'Saving Particulars...' : 'Save General Info'}
              </button>
            </form>
          </div>

          {/* 2. School Message / About section */}
          <div className="admin-card mt-24">
            <h3 className="card-title">Academic Descriptions</h3>
            <form onSubmit={handleAboutSubmit} className="settings-form-block">
              <div className="form-group">
                <label className="form-label">About the School</label>
                <textarea
                  className="form-input"
                  value={aboutData.aboutUs}
                  onChange={(e) => setAboutData(prev => ({ ...prev, aboutUs: e.target.value }))}
                  rows="4"
                ></textarea>
              </div>

              <div className="form-group">
                <label className="form-label">School History / Milestones</label>
                <textarea
                  className="form-input"
                  value={aboutData.history}
                  onChange={(e) => setAboutData(prev => ({ ...prev, history: e.target.value }))}
                  rows="4"
                ></textarea>
              </div>

              <div className="grid-2">
                <div className="form-group">
                  <label className="form-label">Our Vision</label>
                  <textarea
                    className="form-input"
                    value={aboutData.vision}
                    onChange={(e) => setAboutData(prev => ({ ...prev, vision: e.target.value }))}
                    rows="3"
                  ></textarea>
                </div>
                <div className="form-group">
                  <label className="form-label">Our Mission</label>
                  <textarea
                    className="form-input"
                    value={aboutData.mission}
                    onChange={(e) => setAboutData(prev => ({ ...prev, mission: e.target.value }))}
                    rows="3"
                  ></textarea>
                </div>
              </div>

              <button type="submit" className="btn btn-primary" disabled={savingAbout}>
                {savingAbout ? 'Saving Details...' : 'Save Details'}
              </button>
            </form>
          </div>

          {/* 3. Principal's Message */}
          <div className="admin-card mt-24">
            <h3 className="card-title">Principal Message Panel</h3>
            <form onSubmit={handlePrincipalSubmit} className="settings-form-block">
              <div className="form-group">
                <label className="form-label">Principal Full Name</label>
                <input
                  type="text"
                  className="form-input"
                  value={principalData.principalName}
                  onChange={(e) => setPrincipalData(prev => ({ ...prev, principalName: e.target.value }))}
                />
              </div>

              <div className="form-group">
                <label className="form-label">Principal Welcome Address</label>
                <textarea
                  className="form-input"
                  value={principalData.principalMessage}
                  onChange={(e) => setPrincipalData(prev => ({ ...prev, principalMessage: e.target.value }))}
                  rows="5"
                ></textarea>
              </div>

              <button type="submit" className="btn btn-primary" disabled={savingPrincipal}>
                {savingPrincipal ? 'Saving Message...' : 'Save Message'}
              </button>
            </form>
          </div>

          {/* 4. Social Links */}
          <div className="admin-card mt-24">
            <h3 className="card-title">Social Media Links</h3>
            <form onSubmit={handleSocialSubmit} className="settings-form-block">
              <div className="grid-2">
                <div className="form-group">
                  <label className="form-label">Facebook Profile URL</label>
                  <input
                    type="text"
                    className="form-input"
                    value={socialData.facebookUrl}
                    onChange={(e) => setSocialData(prev => ({ ...prev, facebookUrl: e.target.value }))}
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Instagram Handle URL</label>
                  <input
                    type="text"
                    className="form-input"
                    value={socialData.instagramUrl}
                    onChange={(e) => setSocialData(prev => ({ ...prev, instagramUrl: e.target.value }))}
                  />
                </div>
              </div>

              <div className="grid-2">
                <div className="form-group">
                  <label className="form-label">Twitter / X URL</label>
                  <input
                    type="text"
                    className="form-input"
                    value={socialData.twitterUrl}
                    onChange={(e) => setSocialData(prev => ({ ...prev, twitterUrl: e.target.value }))}
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">YouTube Channel URL</label>
                  <input
                    type="text"
                    className="form-input"
                    value={socialData.youtubeUrl}
                    onChange={(e) => setSocialData(prev => ({ ...prev, youtubeUrl: e.target.value }))}
                  />
                </div>
              </div>

              <button type="submit" className="btn btn-primary" disabled={savingSocial}>
                {savingSocial ? 'Saving Socials...' : 'Save Social Links'}
              </button>
            </form>
          </div>

          {/* 5. Admin Login credentials modification */}
          <div className="admin-card mt-24">
            <h3 className="card-title">Modify Security Credentials</h3>
            <p className="text-xs text-muted mb-20">Change the main administrator login name and account password.</p>
            
            <form onSubmit={handleAdminSubmit} className="settings-form-block">
              <div className="form-group">
                <label className="form-label">Admin ID (Username)</label>
                <input
                  type="text"
                  className="form-input"
                  value={adminUsername}
                  onChange={(e) => setAdminUsername(e.target.value)}
                  required
                />
              </div>

              <div className="grid-2">
                <div className="form-group">
                  <label className="form-label">New Password (Optional)</label>
                  <input
                    type="password"
                    className="form-input"
                    placeholder="Leave blank to keep current"
                    value={adminPassword}
                    onChange={(e) => setAdminPassword(e.target.value)}
                    autoComplete="new-password"
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Confirm New Password</label>
                  <input
                    type="password"
                    className="form-input"
                    placeholder="Re-enter new password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    autoComplete="new-password"
                  />
                </div>
              </div>

              <button type="submit" className="btn btn-primary" disabled={savingAdmin}>
                {savingAdmin ? 'Saving Login Details...' : 'Change Credentials'}
              </button>
            </form>
          </div>

        </div>
      </div>

      <style>{`
        .settings-tab-layout {
          display: grid;
          grid-template-columns: 0.8fr 1.2fr;
          gap: 32px;
          align-items: start;
        }
        @media (max-width: 968px) {
          .settings-tab-layout {
            grid-template-columns: 1fr;
          }
        }
        
        .settings-photo-card {
          text-align: center;
        }
        
        .logo-preview-box-large,
        .principal-preview-box-large {
          width: 140px;
          height: 140px;
          border-radius: var(--radius-md);
          overflow: hidden;
          background: var(--bg-app);
          border: 2px dashed var(--border-light);
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto 20px;
        }
        .principal-preview-box-large {
          width: 130px;
          height: 170px;
        }
        
        .logo-preview-box-large img,
        .principal-preview-box-large img {
          width: 100%;
          height: 100%;
          object-fit: contain;
        }
        .principal-preview-box-large img {
          object-fit: cover;
        }
        .placeholder-icon-large {
          font-size: 54px;
          color: var(--text-muted);
          opacity: 0.4;
        }
        
        .settings-form-block {
          display: flex;
          flex-direction: column;
          gap: 20px;
        }
        .color-picker-wrap {
          display: flex;
          gap: 12px;
        }
        .color-input {
          width: 50px;
          height: 48px;
          border-radius: var(--radius-md);
          border: 1.5px solid var(--border-light);
          cursor: pointer;
        }
        .color-text {
          flex: 1;
        }
        .mt-24 {
          margin-top: 24px;
        }
        .mb-20 {
          margin-bottom: 20px;
        }
      `}</style>
    </div>
  );
}
