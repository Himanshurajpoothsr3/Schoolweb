import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useSettings } from '../context/SettingsContext';
import SEO from '../components/SEO';

export default function AdminLogin() {
  const { admin, login, loading: authLoading } = useAuth();
  const { settings } = useSettings();
  const navigate = useNavigate();

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  // Guard: if already logged in, redirect to admin console
  useEffect(() => {
    if (!authLoading && admin) {
      navigate('/admin');
    }
  }, [admin, authLoading, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');

    if (!username || !password) {
      setErrorMsg('Please enter both Admin ID and password.');
      return;
    }

    try {
      setLoading(true);
      const res = await login(username, password, rememberMe);
      if (res.success) {
        navigate('/admin');
      } else {
        setErrorMsg(res.message || 'Invalid username or password.');
      }
    } catch (err) {
      setErrorMsg('Connection failed. Verify server status.');
    } finally {
      setLoading(false);
    }
  };

  const schoolName = settings?.schoolName || 'School CMS';
  const logoUrl = settings?.logoUrl || '';

  return (
    <>
      <SEO title="Administration Workspace Login" description="Access the CMS Administration workspace console." />

      <div className="login-page-bg">
        <div className="login-card-container">
          <div className="login-card glass-panel">
            {/* Header */}
            <div className="login-header">
              {logoUrl ? (
                <img src={logoUrl} alt={schoolName} className="login-logo" />
              ) : (
                <span className="material-icons login-icon">admin_panel_settings</span>
              )}
              <h2 className="login-title">Admin Console</h2>
              <p className="login-subtitle">Configure &amp; Manage {schoolName}</p>
            </div>

            {/* Error Message */}
            {errorMsg && (
              <div className="login-error-alert animate-fade">
                <span className="material-icons">error_outline</span>
                <span>{errorMsg}</span>
              </div>
            )}

            {/* Form */}
            <form onSubmit={handleSubmit} className="login-form">
              <div className="form-group">
                <label className="form-label" htmlFor="username">Admin ID</label>
                <div className="input-with-icon">
                  <span className="material-icons input-icon">person</span>
                  <input
                    type="text"
                    id="username"
                    placeholder="Enter admin ID"
                    className="form-input"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    required
                    autoComplete="off"
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="password">Security Password</label>
                <div className="input-with-icon">
                  <span className="material-icons input-icon">lock</span>
                  <input
                    type={showPassword ? 'text' : 'password'}
                    id="password"
                    placeholder="Enter security password"
                    className="form-input"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    autoComplete="off"
                  />
                  <button 
                    type="button" 
                    className="password-toggle-btn"
                    onClick={() => setShowPassword(prev => !prev)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                  >
                    <span className="material-icons">
                      {showPassword ? 'visibility_off' : 'visibility'}
                    </span>
                  </button>
                </div>
              </div>

              <div className="login-options-row">
                <label className="checkbox-wrap">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                  />
                  <span>Remember Session</span>
                </label>
              </div>

              <button 
                type="submit" 
                className="btn btn-primary login-submit-btn"
                disabled={loading}
              >
                {loading ? 'Authenticating...' : 'Enter Console'}
              </button>
            </form>
          </div>
        </div>
      </div>

      <style>{`
        .login-page-bg {
          min-height: 90vh;
          display: flex;
          align-items: center;
          justify-content: center;
          background: linear-gradient(135deg, var(--bg-app) 0%, #06090f 100%);
          padding: 40px 24px;
        }
        .login-card-container {
          width: 100%;
          max-width: 440px;
        }
        .login-card {
          padding: 44px 40px;
          border-radius: var(--radius-lg);
          box-shadow: 0 32px 80px rgba(0, 0, 0, 0.4);
        }
        .login-header {
          text-align: center;
          margin-bottom: 36px;
        }
        .login-logo {
          height: 60px;
          width: auto;
          object-fit: contain;
          margin-bottom: 16px;
          filter: drop-shadow(0 0 16px var(--primary-glow));
        }
        .login-icon {
          font-size: 54px;
          color: var(--primary);
          display: block;
          margin-bottom: 16px;
          filter: drop-shadow(0 0 16px var(--primary-glow));
        }
        .login-title {
          font-size: 24px;
          font-weight: 800;
          color: var(--text-main);
        }
        .login-subtitle {
          font-size: 12px;
          color: var(--text-muted);
          text-transform: uppercase;
          letter-spacing: 0.08em;
          font-weight: 700;
          margin-top: 6px;
        }

        .input-with-icon {
          position: relative;
          display: flex;
          align-items: center;
        }
        .input-icon {
          position: absolute;
          left: 18px;
          color: var(--text-muted);
          font-size: 20px;
          pointer-events: none;
        }
        .input-with-icon .form-input {
          padding-left: 50px;
          padding-right: 48px;
        }
        .password-toggle-btn {
          position: absolute;
          right: 18px;
          background: transparent;
          color: var(--text-muted);
          cursor: pointer;
          transition: color var(--transition-fast);
        }
        .password-toggle-btn:hover {
          color: var(--primary);
        }

        .login-options-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          font-size: 13px;
          color: var(--text-secondary);
          margin-bottom: 30px;
        }
        .checkbox-wrap {
          display: flex;
          align-items: center;
          gap: 8px;
          cursor: pointer;
        }
        .checkbox-wrap input {
          width: 16px;
          height: 16px;
          accent-color: var(--primary);
        }

        .login-submit-btn {
          width: 100%;
          padding: 14px 28px;
        }

        .login-error-alert {
          display: flex;
          align-items: center;
          gap: 12px;
          background: rgba(239, 68, 68, 0.08);
          border: 1.5px solid rgba(239, 68, 68, 0.2);
          color: #ef4444;
          padding: 14px 20px;
          border-radius: var(--radius-md);
          margin-bottom: 24px;
          font-size: 13px;
          font-weight: 600;
        }
        .login-error-alert .material-icons {
          font-size: 20px;
          flex-shrink: 0;
        }
      `}</style>
    </>
  );
}
