import React from 'react';

/**
 * Skeleton loaders to support lazy loading and content split visual rendering
 */
export function CardSkeleton() {
  return (
    <div className="skeleton-card">
      <div className="skeleton-image skeleton-box"></div>
      <div className="skeleton-content">
        <div className="skeleton-line skeleton-title skeleton-box"></div>
        <div className="skeleton-line skeleton-body skeleton-box"></div>
        <div className="skeleton-line skeleton-body-short skeleton-box"></div>
      </div>
      <style>{`
        .skeleton-card {
          border-radius: var(--radius-lg);
          border: 1px solid var(--border-light);
          background: var(--bg-surface);
          overflow: hidden;
          padding-bottom: 24px;
        }
        .skeleton-image {
          width: 100%;
          aspect-ratio: 16/10;
        }
        .skeleton-content {
          padding: 24px 20px 0;
          display: flex;
          flex-direction: column;
          gap: 12px;
        }
        .skeleton-line {
          height: 14px;
          border-radius: var(--radius-sm);
        }
        .skeleton-title {
          height: 20px;
          width: 60%;
          margin-bottom: 8px;
        }
        .skeleton-body {
          width: 90%;
        }
        .skeleton-body-short {
          width: 40%;
        }
      `}</style>
    </div>
  );
}

export function GridSkeleton({ count = 3 }) {
  return (
    <div className="grid-3">
      {Array.from({ length: count }).map((_, i) => (
        <CardSkeleton key={i} />
      ))}
    </div>
  );
}
