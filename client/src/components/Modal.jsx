import React, { useEffect } from 'react';

/**
 * Universal premium glassmorphic modal
 */
export default function Modal({ isOpen, onClose, title, children, size = 'md' }) {
  // Prevent body scrolling when modal is active
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const maxWidth = size === 'sm' ? '400px' : size === 'lg' ? '800px' : '550px';

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div 
        className="modal-box glass-panel" 
        style={{ maxWidth }} 
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal-header">
          <h3 className="modal-title">{title}</h3>
          <button className="modal-close-btn" onClick={onClose} aria-label="Close modal">
            <span className="material-icons">close</span>
          </button>
        </div>
        <div className="modal-body">
          {children}
        </div>
      </div>

      <style>{`
        .modal-overlay {
          position: fixed;
          inset: 0;
          z-index: 9999;
          background: rgba(11, 15, 25, 0.8);
          backdrop-filter: blur(8px);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 24px;
          animation: modal-fade-in 0.25s ease-out forwards;
        }
        .modal-box {
          width: 100%;
          border-radius: var(--radius-lg);
          overflow: hidden;
          animation: modal-slide-up 0.4s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
          max-height: 90vh;
          display: flex;
          flex-direction: column;
        }
        .modal-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 24px;
          border-bottom: 1px solid var(--border-light);
        }
        .modal-title {
          font-size: 20px;
          font-weight: 800;
          color: var(--text-main);
        }
        .modal-close-btn {
          background: transparent;
          color: var(--text-muted);
          cursor: pointer;
          transition: color var(--transition-fast), transform var(--transition-fast);
        }
        .modal-close-btn:hover {
          color: #ef4444;
          transform: rotate(90deg);
        }
        .modal-body {
          padding: 24px;
          overflow-y: auto;
          flex: 1;
        }
        @keyframes modal-fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes modal-slide-up {
          from { transform: translateY(30px) scale(0.96); }
          to { transform: translateY(0) scale(1); }
        }
      `}</style>
    </div>
  );
}
