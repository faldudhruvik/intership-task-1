import React from 'react';

export default function ErrorBanner({ error, onDismiss, onRetry }) {
  if (!error) return null;

  return (
    <div class="error-banner">
      <div class="error-banner-content">
        <span style={{ fontSize: '1.2rem' }}>⚠️</span>
        <div>
          <div class="error-banner-title">API Connection or Server Error</div>
          <div>{error}</div>
        </div>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
        {onRetry && (
          <button class="btn btn-outline-sm" onClick={onRetry}>
            ↻ Retry API
          </button>
        )}
        <button class="dismiss-btn" onClick={onDismiss}>
          &times;
        </button>
      </div>
    </div>
  );
}
