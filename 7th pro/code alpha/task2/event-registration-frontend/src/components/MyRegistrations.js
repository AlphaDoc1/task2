import React, { useEffect, useState } from 'react';
import API from '../api';

export default function MyRegistrations() {
  const [regs, setRegs] = useState([]);

  useEffect(() => {
    API.get('/registrations')
      .then(res => setRegs(res.data))
      .catch(console.error);
  }, []);

  const cancel = async id => {
    try {
      await API.delete(`/registrations/${id}`);
      const { data } = await API.get('/registrations');
      setRegs(data);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="login-split-layout fade-in">
      <div className="login-panel">
        <div>
          <h2 style={{ textAlign: 'center', color: 'var(--color4)', fontWeight: 800, letterSpacing: 1 }}>My Registrations</h2>
          {regs.map((r, i) => (
            <div key={r._id} className="card fade-in" style={{ animationDelay: `${0.2 + i * 0.1}s` }}>
              <p>
                <span className="event-title">{r.event.title}</span> on{' '}
                <span className="event-date">{new Date(r.event.date).toLocaleDateString()}</span>
              </p>
              <button onClick={() => cancel(r._id)}>Cancel</button>
            </div>
          ))}
        </div>
      </div>
      <div className="login-side-panel">
        <div className="login-side-content">
          <span role="img" aria-label="ticket" style={{ fontSize: 48, marginBottom: 16 }}>🎟️</span>
          <h2>Your Tickets</h2>
          <p>Manage your event registrations and never miss out!</p>
        </div>
      </div>
    </div>
  );
}
