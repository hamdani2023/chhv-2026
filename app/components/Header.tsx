import React from 'react';
 
const Header: React.FC = () => {
  return (
    <header className="header">
      <div className="header-container">
        <div className="header-left">
          <div className="logo-wrapper">
            <div className="logo-icon">
              <svg width="50" height="50" viewBox="0 0 50 50" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="25" cy="25" r="23" stroke="#22c55e" strokeWidth="2" fill="#f0fdf4"/>
                <path d="M25 10 L25 25 L35 30" stroke="#22c55e" strokeWidth="2.5" strokeLinecap="round"/>
                <circle cx="25" cy="25" r="3" fill="#16a34a"/>
                <path d="M15 35 Q20 30 25 35 Q30 40 35 35" stroke="#22c55e" strokeWidth="2" fill="none"/>
              </svg>
            </div>
            <div className="logo-text">
              <h1 className="logo-title">GCGH 2026</h1>
              <p className="logo-subtitle">Green Chemistry & Hydrogen</p>
            </div>
          </div>
        </div>
        
        <div className="header-right">
          <div className="header-info">
            <div className="info-item">
              <svg className="info-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
                <line x1="16" y1="2" x2="16" y2="6"/>
                <line x1="8" y1="2" x2="8" y2="6"/>
                <line x1="3" y1="10" x2="21" y2="10"/>
              </svg>
              <span>June 7, 2026</span>
            </div>
            <div className="info-item">
              <svg className="info-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                <circle cx="12" cy="10" r="3"/>
              </svg>
              <span>Tissemsilt, Algeria</span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;