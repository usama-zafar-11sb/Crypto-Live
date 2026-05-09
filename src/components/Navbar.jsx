import React from 'react';
import './Navbar.css';

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="navbar-logo">💹 CryptoTracker</div>
      <div className="navbar-links">
        <a href="https://www.coingecko.com" target="_blank" rel="noopener noreferrer">
          CoinGecko API
        </a>
      </div>
    </nav>
  );
};

export default Navbar;
