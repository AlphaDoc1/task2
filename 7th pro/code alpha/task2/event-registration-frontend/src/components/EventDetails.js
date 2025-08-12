import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import API from '../api';

export default function EventDetails() {
  const { id } = useParams();
  const [ev, setEv] = useState({});
  const [msg, setMsg] = useState('');

  useEffect(() => {
    API.get(`/events/${id}`)
      .then(res => setEv(res.data))
      .catch(console.error);
  }, [id]);

  const register = async () => {
    try {
      await API.post('/registrations', { eventId: id });
      setMsg('Registered successfully!');
    } catch (err) {
      setMsg('Please log in first.');
    }
  };

  return (
    <div className="login-split-layout fade-in">
      <div className="login-panel">
        <div className="card fade-in" style={{ animationDelay: '0.2s' }}>
          <h2 className="event-title" style={{ color: 'var(--color3)', fontWeight: 700 }}>{ev.title}</h2>
          <p className="event-description">{ev.description}</p>
          <button onClick={register}>Register</button>
          {msg && <p style={{marginTop: '1rem'}}>{msg}</p>}
        </div>
      </div>
      <div className="login-side-panel">
        <div className="login-side-content">
          <span role="img" aria-label="party" style={{ fontSize: 48, marginBottom: 16 }}>🎉</span>
          <h2>Event Details</h2>
          <p>See the details and register to join this event!</p>
        </div>
      </div>
    </div>
  );
}
