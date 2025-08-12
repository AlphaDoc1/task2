const Registration = require('../models/Registration');

// must protect routes: assume middleware adds req.user = { id: ... }
exports.registerForEvent = async (req, res) => {
  const { eventId } = req.body;
  const reg = new Registration({ user: req.user.id, event: eventId });
  await reg.save();
  res.status(201).json(reg);
};

exports.getUserRegs = async (req, res) => {
  const regs = await Registration.find({ user: req.user.id }).populate('event');
  res.json(regs);
};

exports.cancel = async (req, res) => {
  await Registration.findByIdAndDelete(req.params.id);
  res.json({ msg: 'Registration cancelled' });
};
