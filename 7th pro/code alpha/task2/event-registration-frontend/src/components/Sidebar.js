import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import API from '../api';

const navOptions = [
  { to: '/', label: 'Events', icon: <svg width="22" height="22" fill="none" stroke="#555" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="14" height="13" rx="2"/><path d="M16 2v4M8 2v4M3 10h14"/></svg> },
  { to: '/create-event', label: 'Create Event', icon: <svg width="22" height="22" fill="none" stroke="#27ae60" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="10" cy="10" r="8"/><path d="M10 6v8M6 10h8"/></svg> },
  { to: '/my-events', label: 'My Events', icon: <svg width="22" height="22" fill="none" stroke="#f39c12" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M10 2l2.39 4.84L18 7.27l-4 3.89L14.78 18 10 15.27 5.22 18 6 11.16l-4-3.89 5.61-.43z"/></svg> },
  { to: '/my-registrations', label: 'My Registrations', icon: <svg width="22" height="22" fill="none" stroke="#8e44ad" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="7" width="14" height="10" rx="2"/><path d="M16 3v4M8 3v4M3 11h14"/></svg> },
];
const guestOptions = [
  {
    to: '/login',
    label: 'Login',
    icon: (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="3" y="9" width="16" height="10" rx="4" fill="#222"/>
        <rect x="7" y="5" width="8" height="8" rx="4" fill="#888"/>
        <rect x="9" y="13" width="4" height="4" rx="2" fill="#fff"/>
        <rect x="10.25" y="15" width="1.5" height="3" rx="0.75" fill="#888"/>
      </svg>
    ),
  },
  {
    to: '/register',
    label: 'Sign Up',
    icon: (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="11" cy="8" r="4" fill="#27ae60"/>
        <rect x="4" y="16" width="14" height="4" rx="2" fill="#27ae60"/>
        <rect x="16" y="2" width="2" height="8" rx="1" fill="#27ae60"/>
        <rect x="13" y="5" width="8" height="2" rx="1" fill="#27ae60"/>
      </svg>
    ),
  },
];

export default function Sidebar() {
  const navigate = useNavigate();
  const loggedIn = !!localStorage.getItem('token');
  const [username, setUsername] = useState('User');

  useEffect(() => {
    if (loggedIn) {
      // Try to get name from localStorage first
      const storedName = localStorage.getItem('name');
      if (storedName) {
        setUsername(storedName);
      } else {
        // Fallback: fetch from API
        API.get('/auth/me').then(res => {
          if (res.data && res.data.name) {
            setUsername(res.data.name);
            localStorage.setItem('name', res.data.name);
          }
        }).catch(() => setUsername('User'));
      }
    } else {
      setUsername('Guest');
    }
  }, [loggedIn]);

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('name');
    navigate('/login');
  };

  return (
    <aside className="best-sidebar" aria-label="Sidebar Navigation">
      <div className="best-sidebar-logo">
        <svg width="38" height="38" viewBox="0 0 40 40" fill="none"><circle cx="20" cy="20" r="20" fill="#222"/><text x="50%" y="55%" textAnchor="middle" fill="#fff" fontSize="18" fontWeight="bold" dy=".3em">E</text></svg>
        <span className="best-sidebar-appname">Eventify</span>
      </div>
      <div className="best-sidebar-user">
        <div className="best-sidebar-avatar">
          <svg width="36" height="36" viewBox="0 0 40 40" fill="none"><circle cx="20" cy="20" r="18" fill="#e0e7ef"/><circle cx="20" cy="16" r="7" fill="#888"/><ellipse cx="20" cy="29" rx="10" ry="6" fill="#888" opacity=".2"/></svg>
        </div>
        <div className="best-sidebar-username">Welcome, {username}!</div>
      </div>
      <nav className="best-sidebar-nav" aria-label="Main Navigation">
        {loggedIn ? navOptions.map(opt => (
          <Link key={opt.to} to={opt.to} className="best-sidebar-link" tabIndex={0} aria-label={opt.label}>
            <span className="best-sidebar-link-icon">{opt.icon}</span>
            <span className="best-sidebar-link-label">{opt.label}</span>
          </Link>
        )) : guestOptions.map(opt => (
          <Link key={opt.to} to={opt.to} className="best-sidebar-link" tabIndex={0} aria-label={opt.label}>
            <span className="best-sidebar-link-icon">{opt.icon}</span>
            <span className="best-sidebar-link-label">{opt.label}</span>
          </Link>
        ))}
      </nav>
      {loggedIn && (
        <button className="best-sidebar-logout" onClick={logout} aria-label="Logout">Logout</button>
      )}
    </aside>
  );
} 