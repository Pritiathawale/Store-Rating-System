const bcrypt = require('bcryptjs');
const { Op } = require('sequelize');
const { User, Store, Rating, sequelize } = require('../models');
const { isValidName, isValidAddress, isValidEmail, isValidPassword } = require('../utils/validators');

exports.dashboard = async (req, res) => {
  try {
    const totalUsers = await User.count();
    const totalStores = await Store.count();
    const totalRatings = await Rating.count();
    res.json({ totalUsers, totalStores, totalRatings });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Admin can create normal users, admin users, AND store_owner users (role is passed in)
exports.addUser = async (req, res) => {
  try {
    const { name, email, password, address, role } = req.body;

    if (!isValidName(name)) return res.status(400).json({ message: 'Name must be 20-60 characters' });
    if (!isValidEmail(email)) return res.status(400).json({ message: 'Invalid email format' });
    if (!isValidPassword(password)) return res.status(400).json({ message: 'Password must be 8-16 chars, 1 uppercase, 1 special char' });
    if (!isValidAddress(address)) return res.status(400).json({ message: 'Address must be at most 400 characters' });
    if (!['admin', 'normal', 'store_owner'].includes(role)) return res.status(400).json({ message: 'Role must be admin, normal, or store_owner' });

    const existing = await User.findOne({ where: { email } });
    if (existing) return res.status(400).json({ message: 'Email already exists' });

    const hashed = await bcrypt.hash(password, 10);
    const user = await User.create({ name, email, password: hashed, address, role });

    res.status(201).json({ message: 'User created', userId: user.id });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ownerId must reference an existing user with role = 'store_owner'
exports.addStore = async (req, res) => {
  try {
    const { name, email, address, ownerId } = req.body;
    if (!name || !email) return res.status(400).json({ message: 'Name and email are required' });
    if (!isValidAddress(address)) return res.status(400).json({ message: 'Address must be at most 400 characters' });

    if (ownerId) {
      const owner = await User.findOne({ where: { id: ownerId, role: 'store_owner' } });
      if (!owner) return res.status(400).json({ message: 'ownerId must belong to an existing user with role store_owner' });
    }

    const store = await Store.create({ name, email, address, ownerId: ownerId || null });
    res.status(201).json({ message: 'Store created', storeId: store.id });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.listUsers = async (req, res) => {
  try {
    const { name, email, address, role, sortBy = 'name', order = 'ASC' } = req.query;
    const where = {};
    if (name) where.name = { [Op.like]: `%${name}%` };
    if (email) where.email = { [Op.like]: `%${email}%` };
    if (address) where.address = { [Op.like]: `%${address}%` };
    if (role) where.role = role;

    const allowedSort = ['name', 'email', 'role', 'createdAt'];
    const sortField = allowedSort.includes(sortBy) ? sortBy : 'name';
    const sortOrder = order.toUpperCase() === 'DESC' ? 'DESC' : 'ASC';

    const users = await User.findAll({
      where,
      order: [[sortField, sortOrder]],
      attributes: { exclude: ['password'] },
    });

    res.json(users);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.listStores = async (req, res) => {
  try {
    const { name, email, address, sortBy = 'name', order = 'ASC' } = req.query;
    const where = {};
    if (name) where.name = { [Op.like]: `%${name}%` };
    if (email) where.email = { [Op.like]: `%${email}%` };
    if (address) where.address = { [Op.like]: `%${address}%` };

    const allowedSort = ['name', 'email', 'createdAt'];
    const sortField = allowedSort.includes(sortBy) ? sortBy : 'name';
    const sortOrder = order.toUpperCase() === 'DESC' ? 'DESC' : 'ASC';

    const stores = await Store.findAll({ where, order: [[sortField, sortOrder]] });

    const result = await Promise.all(stores.map(async (store) => {
      const avg = await Rating.findOne({
        where: { storeId: store.id },
        attributes: [[sequelize.fn('AVG', sequelize.col('rating')), 'avgRating']],
        raw: true,
      });
      return {
        ...store.toJSON(),
        avgRating: avg.avgRating ? parseFloat(avg.avgRating).toFixed(1) : 'No ratings yet',
      };
    }));

    res.json(result);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getUserDetails = async (req, res) => {
  try {
    const user = await User.findByPk(req.params.id, { attributes: { exclude: ['password'] } });
    if (!user) return res.status(404).json({ message: 'User not found' });

    const result = user.toJSON();

    // If this user is a store owner, also surface their store's rating
    if (user.role === 'store_owner') {
      const store = await Store.findOne({ where: { ownerId: user.id } });
      if (store) {
        const avg = await Rating.findOne({
          where: { storeId: store.id },
          attributes: [[sequelize.fn('AVG', sequelize.col('rating')), 'avgRating']],
          raw: true,
        });
        result.rating = avg.avgRating ? parseFloat(avg.avgRating).toFixed(1) : 'No ratings yet';
      }
    }

    res.json(result);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
