import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import API from '../api';

export default function EventList() {
  const [events, setEvents] = useState([]);

  useEffect(() => {
    API.get('/events')
      .then(res => setEvents(res.data))
      .catch(console.error);
  }, []);

  return (
    <div className="fade-in" style={{ maxWidth: 700, margin: '2.5rem auto' }}>
      <h2 style={{ textAlign: 'center', color: 'var(--color2)', fontWeight: 800, letterSpacing: 1 }}>Upcoming Events</h2>
      {events.map((ev, i) => (
        <div key={ev._id} className="card fade-in" style={{ animationDelay: `${0.2 + i * 0.1}s` }}>
          <h3 className="event-title">
            <Link to={`/events/${ev._id}`}>{ev.title}</Link>
          </h3>
          <p className="event-date">{new Date(ev.date).toLocaleDateString()}</p>
        </div>
      ))}
    </div>
  );
}
