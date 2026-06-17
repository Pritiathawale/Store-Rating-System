const { Op } = require('sequelize');
const { Store, Rating, sequelize } = require('../models');

// Normal user: browse stores with search + see their own rating alongside the average
exports.listStores = async (req, res) => {
  try {
    const { name, address, sortBy = 'name', order = 'ASC' } = req.query;
    const where = {};
    if (name) where.name = { [Op.iLike]: `%${name}%` };
    if (address) where.address = { [Op.iLike]: `%${address}%` };

    const allowedSort = ['name', 'address', 'createdAt'];
    const sortField = allowedSort.includes(sortBy) ? sortBy : 'name';
    const sortOrder = order.toUpperCase() === 'DESC' ? 'DESC' : 'ASC';

    const stores = await Store.findAll({ where, order: [[sortField, sortOrder]] });

    const result = await Promise.all(stores.map(async (store) => {
      const avg = await Rating.findOne({
        where: { storeId: store.id },
        attributes: [[sequelize.fn('AVG', sequelize.col('rating')), 'avgRating']],
        raw: true,
      });
      const mine = await Rating.findOne({ where: { storeId: store.id, userId: req.user.id } });

      return {
        ...store.toJSON(),
        avgRating: avg.avgRating ? parseFloat(avg.avgRating).toFixed(1) : 'No ratings yet',
        myRating: mine ? mine.rating : null,
      };
    }));

    res.json(result);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
