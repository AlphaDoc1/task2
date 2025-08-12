import React, { useEffect, useState } from 'react';
import API from '../api';

export default function MyEvents() {
  const [events, setEvents] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState({
    title: '',
    description: '',
    date: '',
    location: '',
  });

  useEffect(() => {
    API.get('/events/mine')
      .then(res => setEvents(res.data))
      .catch(console.error);
  }, []);

  const startEdit = ev => {
    setEditingId(ev._id);
    setForm({
      title: ev.title,
      description: ev.description,
      date: ev.date.slice(0,16),
      location: ev.location,
    });
  };

  const cancelEdit = () => {
    setEditingId(null);
    setForm({ title:'', description:'', date:'', location:'' });
  };

  const saveEdit = async e => {
    e.preventDefault();
    try {
      await API.put(`/events/${editingId}`, form);
      const { data } = await API.get('/events/mine');
      setEvents(data);
      cancelEdit();
    } catch (err) {
      console.error(err);
      alert('Update failed');
    }
  };

  const deleteEvent = async id => {
    if (!window.confirm('Delete this event?')) return;
    try {
      await API.delete(`/events/${id}`);
      setEvents(events.filter(ev => ev._id !== id));
    } catch (err) {
      console.error(err);
    }
  };

  const onChange = e =>
    setForm({ ...form, [e.target.name]: e.target.value });

  return (
    <div className="login-split-layout fade-in">
      <div className="login-panel">
        <div>
          <h2 style={{ textAlign: 'center', color: 'var(--color1)', fontWeight: 800, letterSpacing: 1 }}>My Events</h2>
          {events.length === 0 && <p>No events created yet.</p>}
          {events.map((ev, i) => (
            <div key={ev._id} className="card fade-in" style={{ animationDelay: `${0.2 + i * 0.1}s` }}>
              {editingId === ev._id ? (
                <form onSubmit={saveEdit} className="edit-event-form fade-in" style={{ animationDelay: `${0.3 + i * 0.1}s` }}>
                  <input
                    name="title"
                    value={form.title}
                    onChange={onChange}
                  />
                  <textarea
                    name="description"
                    value={form.description}
                    onChange={onChange}
                  />
                  <input
                    name="date"
                    type="datetime-local"
                    value={form.date}
                    onChange={onChange}
                  />
                  <input
                    name="location"
                    value={form.location}
                    onChange={onChange}
                  />
                  <button type="submit">Save</button>
                  <button type="button" onClick={cancelEdit}>Cancel</button>
                </form>
              ) : (
                <>
                  <h3 className="event-title">{ev.title}</h3>
                  <p className="event-date">{new Date(ev.date).toLocaleString()}</p>
                  <p className="event-location">{ev.location}</p>
                  <p className="event-description">{ev.description}</p>
                  <button onClick={() => startEdit(ev)}>Edit</button>
                  <button onClick={() => deleteEvent(ev._id)}>Delete</button>
                </>
              )}
            </div>
          ))}
        </div>
      </div>
      <div className="login-side-panel">
        <div className="login-side-content">
          <span role="img" aria-label="star" style={{ fontSize: 48, marginBottom: 16 }}>⭐</span>
          <h2>Your Events</h2>
          <p>View and manage all the events you have created.</p>
        </div>
      </div>
    </div>
  );
}
