// controllers/eventController.js
const Event = require('../models/Event');

// Fetch all events
exports.getAll = async (req, res) => {
  try {
    const events = await Event.find().populate('creator', 'name email');
    res.json(events);
  } catch (err) {
    console.error('Error fetching all events:', err);
    res.status(500).json({ msg: 'Server error' });
  }
};

// Fetch a single event by ID
exports.getById = async (req, res) => {
  try {
    const ev = await Event.findById(req.params.id).populate('creator', 'name email');
    if (!ev) return res.status(404).json({ msg: 'Event not found' });
    res.json(ev);
  } catch (err) {
    console.error('Error fetching event by ID:', err);
    res.status(500).json({ msg: 'Server error' });
  }
};

// Create a new event
exports.create = async (req, res) => {
  try {
    const { title, description, date, location } = req.body;
    const creator = req.user && req.user.id;
    if (!creator) return res.status(401).json({ msg: 'Not authenticated' });

    const newEvent = new Event({
      title,
      description,
      date: new Date(date),
      location,
      creator
    });

    const saved = await newEvent.save();
    res.status(201).json(saved);
  } catch (err) {
    console.error('Error creating event:', err);
    res.status(500).json({ msg: 'Server error' });
  }
};

// Fetch only the events created by the current user
exports.getMine = async (req, res) => {
  try {
    const myEvents = await Event.find({ creator: req.user.id }).sort({ date: 1 });
    res.json(myEvents);
  } catch (err) {
    console.error('Error fetching my events:', err);
    res.status(500).json({ msg: 'Server error' });
  }
};

// Update an existing event (only its creator can)
exports.update = async (req, res) => {
  try {
    const { title, description, date, location } = req.body;
    const ev = await Event.findById(req.params.id);
    if (!ev) return res.status(404).json({ msg: 'Event not found' });

    if (ev.creator.toString() !== req.user.id) {
      return res.status(403).json({ msg: 'Not authorized' });
    }

    // Apply changes
    ev.title       = title       || ev.title;
    ev.description = description || ev.description;
    ev.date        = date        ? new Date(date) : ev.date;
    ev.location    = location    || ev.location;

    const updated = await ev.save();
    res.json(updated);
  } catch (err) {
    console.error('Error updating event:', err);
    res.status(500).json({ msg: 'Server error' });
  }
};

// Delete an event (only its creator can)
exports.delete = async (req, res) => {
  try {
    const ev = await Event.findById(req.params.id);
    if (!ev) return res.status(404).json({ msg: 'Event not found' });

    if (ev.creator.toString() !== req.user.id) {
      return res.status(403).json({ msg: 'Not authorized' });
    }

    await ev.deleteOne();
    res.json({ msg: 'Event deleted' });
  } catch (err) {
    console.error('Error deleting event:', err);
    res.status(500).json({ msg: 'Server error' });
  }
};
