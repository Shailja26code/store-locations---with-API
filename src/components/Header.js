import React from 'react';

const Header = ({ onLocationsClick }) => {
  return (
    <header style={{
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: '1rem',
      width: '100%',
      boxSizing: 'border-box',
      flexWrap: 'wrap',
      gap: '10px'
    }}>
      <img
        src="/assets/image/Logo.png"
        alt="Store Locations Finder"
        style={{ width: '220px', maxWidth: '100%', height: 'auto' }}
      />

      <nav>
        <a href="/">Home</a>
      </nav>

      <button
  onClick={onLocationsClick}
  style={{
    backgroundColor: '#003366',
    color: 'white',
    padding: '12px 24px',
    border: 'none',
    borderRadius: '6px',
    fontSize: '16px',
    fontWeight: 'bold',
    cursor: 'pointer',
    position: 'relative',
    zIndex: 10
  }}
>
  Locations
</button>
    </header>
  );
};

export default Header;