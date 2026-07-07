import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { admin, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = () => { logout(); navigate('/'); };

  const navLink = (to, label) => (
    <Link
      to={to}
      style={{
        color: location.pathname === to ? '#6366f1' : '#6b7280',
        textDecoration: 'none',
        fontWeight: location.pathname === to ? '600' : '400',
        padding: '6px 12px',
        borderRadius: '6px',
        background: location.pathname === to ? '#eef2ff' : 'transparent',
        transition: 'all 0.2s',
      }}
    >
      {label}
    </Link>
  );

  return (
    <nav style={{
      background: '#fff',
      borderBottom: '1px solid #e5e7eb',
      padding: '0 24px',
      height: '64px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      position: 'sticky',
      top: 0,
      zIndex: 100,
      boxShadow: '0 1px 3px rgba(0,0,0,0.05)',
    }}>
      <Link to="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '10px' }}>
        <span style={{ fontSize: '24px' }}>🧠</span>
        <span style={{ fontWeight: '700', fontSize: '18px', color: '#1f2937' }}>
          Smart Complaint Analyzer
        </span>
      </Link>

      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
        {navLink('/', 'Submit Complaint')}
        {navLink('/dashboard', 'Dashboard')}
        {admin ? (
          <button onClick={handleLogout} style={{
            background: '#fee2e2', color: '#ef4444', border: 'none',
            padding: '6px 14px', borderRadius: '6px', cursor: 'pointer', fontWeight: '500',
          }}>
            Logout
          </button>
        ) : (
          navLink('/login', 'Admin Login')
        )}
      </div>
    </nav>
  );
};

export default Navbar;
