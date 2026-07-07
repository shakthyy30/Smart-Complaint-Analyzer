import React from 'react';

const Spinner = ({ size = 24 }) => (
  <div style={{
    width: size, height: size,
    border: `3px solid #e5e7eb`,
    borderTop: `3px solid #6366f1`,
    borderRadius: '50%',
    animation: 'spin 0.8s linear infinite',
    display: 'inline-block',
  }} />
);

export const LoadingOverlay = ({ message = 'Loading...' }) => (
  <div style={{
    display: 'flex', flexDirection: 'column', alignItems: 'center',
    justifyContent: 'center', padding: '60px', gap: '16px', color: '#6b7280',
  }}>
    <Spinner size={40} />
    <span>{message}</span>
    <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
  </div>
);

export const Toast = ({ message, type = 'success', onClose }) => {
  const colors = { success: '#22c55e', error: '#ef4444', info: '#3b82f6' };
  return (
    <div style={{
      position: 'fixed', bottom: '24px', right: '24px', zIndex: 1000,
      background: '#fff', border: `1px solid ${colors[type]}`,
      borderLeft: `4px solid ${colors[type]}`,
      padding: '14px 20px', borderRadius: '8px',
      boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
      display: 'flex', alignItems: 'center', gap: '12px',
      maxWidth: '360px', animation: 'slideIn 0.3s ease',
    }}>
      <span style={{ color: colors[type], fontSize: '18px' }}>
        {type === 'success' ? '✅' : type === 'error' ? '❌' : 'ℹ️'}
      </span>
      <span style={{ flex: 1, fontSize: '14px', color: '#374151' }}>{message}</span>
      <button onClick={onClose} style={{
        background: 'none', border: 'none', cursor: 'pointer',
        color: '#9ca3af', fontSize: '18px', lineHeight: 1,
      }}>×</button>
      <style>{`@keyframes slideIn { from { transform: translateX(100%); opacity: 0; } to { transform: translateX(0); opacity: 1; } }`}</style>
    </div>
  );
};

export default Spinner;
