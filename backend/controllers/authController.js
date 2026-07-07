const jwt = require('jsonwebtoken');
const Admin = require('../models/Admin');

// POST /api/auth/login
const login = async (req, res) => {
  const { username, password } = req.body;
  if (!username || !password)
    return res.status(400).json({ success: false, message: 'Username and password required' });

  const admin = await Admin.findOne({ username });
  if (!admin || !(await admin.comparePassword(password)))
    return res.status(401).json({ success: false, message: 'Invalid credentials' });

  const token = jwt.sign({ id: admin._id, username: admin.username }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN,
  });

  res.json({ success: true, token, admin: { username: admin.username } });
};

// POST /api/auth/setup  (one-time admin creation)
const setup = async (req, res) => {
  const count = await Admin.countDocuments();
  if (count > 0) return res.status(403).json({ success: false, message: 'Admin already exists' });
  const { username, password } = req.body;
  const admin = await Admin.create({ username, password });
  res.status(201).json({ success: true, message: 'Admin created', username: admin.username });
};

module.exports = { login, setup };
