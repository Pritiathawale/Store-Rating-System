const { Rating, Store, User } = require('../models');

exports.dashboard = async (req, res) => {
  try {
    const store = await Store.findOne({ where: { ownerId: req.user.id } });
    if (!store) return res.status(404).json({ message: 'No store is assigned to this account yet' });

    const ratings = await Rating.findAll({
      where: { storeId: store.id },
      include: [{ model: User, attributes: ['id', 'name', 'email'] }],
    });

    const avg = ratings.length
      ? (ratings.reduce((sum, r) => sum + r.rating, 0) / ratings.length).toFixed(1)
      : 'No ratings yet';

    res.json({
      store: store.name,
      averageRating: avg,
      raters: ratings.map((r) => ({ user: r.User, rating: r.rating })),
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
