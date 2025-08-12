import React, { useState } from 'react';
import API from '../api';
import { useNavigate } from 'react-router-dom';

export default function CreateEvent() {
  const [form, setForm] = useState({
    title: '',
    description: '',
    date: '',
    location: '',
  });
  const navigate = useNavigate();

  const onChange = e =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const onSubmit = async e => {
    e.preventDefault();
    try {
      await API.post('/events', form);
      navigate('/');
    } catch (err) {
      alert('Error creating event');
      console.error(err);
    }
  };

  return (
    <div className="login-split-layout fade-in">
      <div className="login-panel">
        <form className="create-event-form card fade-in" onSubmit={onSubmit} style={{ animationDelay: '0.2s' }}>
          <h2 style={{ color: 'var(--color6)', fontWeight: 700 }}>Create Event</h2>
          <input
            name="title"
            placeholder="Title"
            value={form.title}
            onChange={onChange}
          />
          <textarea
            name="description"
            placeholder="Description"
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
            placeholder="Location"
            value={form.location}
            onChange={onChange}
          />
          <button type="submit">Create</button>
        </form>
      </div>
      <div className="login-side-panel">
        <div className="login-side-content">
          <span role="img" aria-label="calendar" style={{ fontSize: 48, marginBottom: 16 }}>📅</span>
          <h2>Host an Event</h2>
          <p>Fill in the details to create and share your event with the world.</p>
        </div>
      </div>
    </div>
  );
}
