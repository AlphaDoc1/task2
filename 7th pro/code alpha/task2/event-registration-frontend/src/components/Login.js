import React, { useState } from 'react';
import API from '../api';
import { useNavigate } from 'react-router-dom';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const submit = async e => {
    e.preventDefault();
    try {
      const { data } = await API.post('/auth/login', { email, password });
      localStorage.setItem('token', data.token);
      navigate('/');
    } catch (err) {
      alert('Invalid credentials');
    }
  };

  return (
    <div className="login-split-layout fade-in">
      <div className="login-panel">
        <form className="login-form card fade-in" onSubmit={submit} style={{ animationDelay: '0.2s' }}>
          <h2 style={{ color: 'var(--color4)', fontWeight: 700 }}>Login</h2>
          <input
            placeholder="Email"
            value={email}
            onChange={e => setEmail(e.target.value)}
          />
          <div style={{ position: 'relative' }}>
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              style={{ paddingRight: 40 }}
            />
            <button
              type="button"
              aria-label={showPassword ? "Hide password" : "Show password"}
              onClick={() => setShowPassword(v => !v)}
              style={{
                position: 'absolute',
                right: 10,
                top: '50%',
                transform: 'translateY(-50%)',
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                padding: 0,
                margin: 0
              }}
              tabIndex={-1}
            >
              {showPassword ? (
                <svg width="22" height="22" fill="none" stroke="#888" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24"><path d="M1 1l22 22"/><path d="M17.94 17.94A10.94 10.94 0 0 1 12 19C7 19 2.73 15.11 1 12c.74-1.32 2.1-3.36 4.06-5.06M9.5 9.5a3 3 0 0 1 4.5 4.5"/><path d="M14.12 14.12A3 3 0 0 1 9.88 9.88"/></svg>
              ) : (
                <svg width="22" height="22" fill="none" stroke="#888" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24"><ellipse cx="12" cy="12" rx="10" ry="6"/><circle cx="12" cy="12" r="3"/></svg>
              )}
            </button>
          </div>
          <button type="submit">Login</button>
        </form>
      </div>
      <div className="login-side-panel">
        <div className="login-side-content">
          <span style={{ display: 'block', marginBottom: 16 }}>
            <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect x="8" y="20" width="32" height="20" rx="6" fill="#222"/>
              <rect x="16" y="12" width="16" height="16" rx="8" fill="#888"/>
              <rect x="20" y="28" width="8" height="8" rx="4" fill="#fff"/>
              <rect x="22.5" y="32" width="3" height="6" rx="1.5" fill="#888"/>
            </svg>
          </span>
          <h2>Welcome Back!</h2>
          <p>Sign in to access your events and manage your registrations.</p>
        </div>
      </div>
    </div>
  );
}
