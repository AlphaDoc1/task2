import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

export default function Header() {
  const navigate = useNavigate();
  const logout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };
  const loggedIn = !!localStorage.getItem('token');

  return (
    <nav className="main-nav">
      <span className="header-icon" role="img" aria-label="calendar" style={{ fontSize: 28, marginRight: 16 }}>📆</span>
      <div className="nav-links" style={{ display: 'flex', alignItems: 'center', gap: '1.2rem' }}>
        <Link to="/">Events</Link>
        {loggedIn && <Link to="/create-event">Create Event</Link>}
        {loggedIn && <Link to="/my-events">My Events</Link>}
        {loggedIn ? (
          <>
            <Link to="/my-registrations">My Registrations</Link>
            <button onClick={logout}>Logout</button>
          </>
        ) : (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register">Sign Up</Link>
          </>
        )}
      </div>
    </nav>
  );
}
