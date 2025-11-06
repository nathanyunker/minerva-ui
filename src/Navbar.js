import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from './AuthContext';
import './Navbar.css';

function Navbar() {
  const { user, isAuthenticated, logout } = useContext(AuthContext);

  const handleLogout = () => {
    logout();
  };

  return (
    <nav className="navbar">
      <div className="nav-buttons">
        <Link to="/wishlist">
          <button className="nav-button">Wishlist</button>
        </Link>
        <Link to="/sibling-shuffle">
          <button className="nav-button">Shuffle</button>
        </Link>
      </div>
      {isAuthenticated && (
        <div className="navbar-right">
          <div className="user-icon-container">
            <div className="user-icon">
              <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="20" cy="20" r="20" fill="#ccc" />
                <path d="M20 10C17.24 10 15 12.24 15 15C15 17.76 17.24 20 20 20C22.76 20 25 17.76 25 15C25 12.24 22.76 10 20 10ZM20 22C16.14 22 9 23.92 9 27V30H31V30H31V27C31 23.92 23.86 22 20 22Z" fill="#1A3C5A" />
              </svg>
            </div>
            <span className="user-email-tooltip">{user.email}</span>
          </div>
          <button onClick={handleLogout} className="logout-button">
            Logout
          </button>
        </div>
      )}
    </nav>
  );
}

export default Navbar;