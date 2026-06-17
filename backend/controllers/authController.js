const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { User } = require('../models');
const { isValidName, isValidAddress, isValidEmail, isValidPassword } = require('../utils/validators');

// Public signup -> always creates a 'normal' user (admins are created via the admin panel)
exports.signup = async (req, res) => {
  try {
    const { name, email, password, address } = req.body;

    if (!isValidName(name)) return res.status(400).json({ message: 'Name must be 20-60 characters' });
    if (!isValidEmail(email)) return res.status(400).json({ message: 'Invalid email format' });
    if (!isValidPassword(password)) return res.status(400).json({ message: 'Password must be 8-16 chars with at least 1 uppercase letter and 1 special character' });
    if (!isValidAddress(address)) return res.status(400).json({ message: 'Address must be at most 400 characters' });

    const existing = await User.findOne({ where: { email } });
    if (existing) return res.status(400).json({ message: 'Email already registered' });

    const hashed = await bcrypt.hash(password, 10);
    const user = await User.create({ name, email, password: hashed, address, role: 'normal' });

    res.status(201).json({ message: 'Signup successful', userId: user.id });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ where: { email } });
    if (!user) return res.status(400).json({ message: 'Invalid email or password' });

    const match = await bcrypt.compare(password, user.password);
    if (!match) return res.status(400).json({ message: 'Invalid email or password' });

    const token = jwt.sign(
      { id: user.id, role: user.role, name: user.name },
      process.env.JWT_SECRET,
      { expiresIn: '1d' }
    );

    res.json({ token, role: user.role, name: user.name, id: user.id });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Logged-in user changes their own password
exports.updatePassword = async (req, res) => {
  try {
    const { oldPassword, newPassword } = req.body;
    if (!isValidPassword(newPassword)) {
      return res.status(400).json({ message: 'New password must be 8-16 chars with 1 uppercase letter and 1 special character' });
    }

    const user = await User.findByPk(req.user.id);
    const match = await bcrypt.compare(oldPassword, user.password);
    if (!match) return res.status(400).json({ message: 'Old password is incorrect' });

    user.password = await bcrypt.hash(newPassword, 10);
    await user.save();

    res.json({ message: 'Password updated successfully' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
