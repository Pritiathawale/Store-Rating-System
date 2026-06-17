const { Rating, Store } = require('../models');

// Submits a new rating, or updates the existing one if this user already rated this store
exports.submitOrUpdateRating = async (req, res) => {
  try {
    const { storeId, rating } = req.body;
    const ratingNum = Number(rating);

    if (!storeId || ratingNum < 1 || ratingNum > 5) {
      return res.status(400).json({ message: 'storeId and rating (1-5) are required' });
    }

    const store = await Store.findByPk(storeId);
    if (!store) return res.status(404).json({ message: 'Store not found' });

    const existing = await Rating.findOne({ where: { storeId, userId: req.user.id } });
    if (existing) {
      existing.rating = ratingNum;
      await existing.save();
      return res.json({ message: 'Rating updated' });
    }

    await Rating.create({ storeId, userId: req.user.id, rating: ratingNum });
    res.status(201).json({ message: 'Rating submitted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
