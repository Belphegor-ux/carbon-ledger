import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Navigation.css';

const Navigation = () => {
  const location = useLocation();

  const isActive = (path) => {
    return location.pathname === path ? 'active' : '';
  };

  return (
    <nav className="glass-nav">
      <div className="container flex-between">
        <Link to="/" className="brand" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <span className="text-gradient" style={{ background: 'linear-gradient(135deg, var(--primary-accent) 0%, var(--secondary-accent) 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>CarbonLedger</span>
          <span className="trae-badge">✨ Built with Trae</span>
        </Link>
        <div className="nav-links">
          <Link to="/dashboard" className={`nav-link ${isActive('/dashboard')}`}>Dashboard</Link>
          <Link to="/wallet" className={`nav-link ${isActive('/wallet')}`}>Wallet</Link>
          <Link to="/marketplace" className={`nav-link ${isActive('/marketplace')}`}>Marketplace</Link>
          <Link to="/register" className={`btn btn-primary`}>Register Land</Link>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
