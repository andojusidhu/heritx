import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const Header = () => {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  const toggleDrawer = () => {
    setIsDrawerOpen(!isDrawerOpen);
  };

  return (
    <header className="header">
      <div className="container header-content">
        <div className="logo">
          <Link to="/" aria-label="Home">
            <span role="img" aria-label="temple">🛕</span>
          </Link>
        </div>
        <nav className="nav-menu">
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/live-crowd">Live</Link></li>
            <li><Link to="/tickets">Tickets</Link></li>
            <li><Link to="/admin">Admin</Link></li>
            <li><Link to="/parking">Parking</Link></li>
            <li><Link to="/help">Help</Link></li>
          </ul>
        </nav>
        <div className="lang-switcher">
          <button className="btn btn-secondary">EN</button>
          <button className="btn btn-secondary">HI</button>
        </div>
        <div className="mobile-menu-icon" onClick={toggleDrawer} aria-expanded={isDrawerOpen}>
          &#9776;
        </div>
      </div>
      {isDrawerOpen && (
        <div className="mobile-drawer">
          <ul>
            <li><Link to="/" onClick={toggleDrawer}>Home</Link></li>
            <li><Link to="/live-crowd" onClick={toggleDrawer}>Live</Link></li>
            <li><Link to="/tickets" onClick={toggleDrawer}>Tickets</Link></li>
            <li><Link to="/admin" onClick={toggleDrawer}>Admin</Link></li>
            <li><Link to="/parking" onClick={toggleDrawer}>Parking</Link></li>
            <li><Link to="/help" onClick={toggleDrawer}>Help</Link></li>
          </ul>
        </div>
      )}
    </header>
  );
};

export default Header;