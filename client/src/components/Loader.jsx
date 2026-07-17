import React from 'react';

/**
 * Premium glassmorphic page spinner loader
 */
export default function Loader({ message = 'Loading Academy Assets...' }) {
  return (
    <div className="loader-overlay">
      <div className="loader-container">
        <div className="loader-ring">
          <div className="loader-core"></div>
        </div>
        <p className="loader-message">{message}</p>
      </div>

      <style>{`
        .loader-overlay {
          position: fixed;
          inset: 0;
          background: var(--bg-app);
          z-index: 10000;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .loader-container {
          text-align: center;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 20px;
        }
        .loader-ring {
          width: 80px;
          height: 80px;
          border-radius: 50%;
          background: linear-gradient(135deg, var(--primary) 0%, transparent 60%, var(--primary) 100%);
          display: flex;
          align-items: center;
          justify-content: center;
          animation: spin 1.2s cubic-bezier(0.5, 0.1, 0.4, 0.9) infinite;
          padding: 3px;
        }
        .loader-core {
          width: 100%;
          height: 100%;
          border-radius: 50%;
          background: var(--bg-app);
        }
        .loader-message {
          font-family: var(--font-display);
          font-weight: 700;
          font-size: 14px;
          text-transform: uppercase;
          letter-spacing: 0.18em;
          color: var(--text-muted);
          animation: pulse-opacity 2s ease-in-out infinite;
        }
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
        @keyframes pulse-opacity {
          0%, 100% { opacity: 0.5; }
          50% { opacity: 1; }
        }
      `}</style>
    </div>
  );
}
