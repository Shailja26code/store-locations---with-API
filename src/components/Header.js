import React from 'react';

const Header = ({ onLocationsClick }) => {
  return (
    <header style={{ display: 'flex', justifyContent: 'space-between', padding: '1rem' }}>
      <div>
        <img src=".\assets\image\Logo.png" alt="Company Logo" style={{ width: '100px' }} />
      </div>
      <nav>
        <ul style={{ display: 'flex', listStyleType: 'none' }}>
          <li style={{ marginRight: '1rem' }}><a href="/">Home</a></li>
          <li style={{ marginRight: '1rem' }}><a href="/products">Products</a></li>
        </ul>
      </nav>
      <button onClick={onLocationsClick}>Locations</button>
    </header>
  );
};

export default Header;
