// middleware/auth.js

const jwt = require('jsonwebtoken');

module.exports = function (req, res, next) {
  // Get token from header
  const header = req.headers.authorization;
  if (!header) {
    return res.status(401).json({ msg: 'No token, authorization denied' });
  }

  // Bearer <token>
  const token = header.split(' ')[1];
  if (!token) {
    return res.status(401).json({ msg: 'Malformed token' });
  }

  try {
    // Verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    // Attach user id to request
    req.user = { id: decoded.id };
    next();
  } catch (err) {
    res.status(401).json({ msg: 'Token is not valid' });
  }
};
