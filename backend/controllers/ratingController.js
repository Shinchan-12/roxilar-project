// backend/controllers/ratingController.js
import { Rating, Store, User } from '../models/index.js';
import { Sequelize } from 'sequelize';

export const submitRating = async (req, res) => {
  try {
    const userId = req.user.id;              // from protect middleware
    const { storeId, rating, comment } = req.body;

    if (!storeId || rating == null) return res.status(400).json({ message: 'storeId and rating required' });
    if (rating < 1 || rating > 5) return res.status(400).json({ message: 'rating must be 1-5' });

    // ensure store exists
    const store = await Store.findByPk(storeId);
    if (!store) return res.status(404).json({ message: 'Store not found' });

    // update existing or create new
    const existing = await Rating.findOne({ where: { userId, storeId } });
    if (existing) {
      existing.rating = rating;
      existing.comment = comment ?? existing.comment;
      await existing.save();
      return res.json({ message: 'Rating updated', rating: existing });
    }

    const newRating = await Rating.create({ userId, storeId, rating, comment: comment ?? null });
    return res.status(201).json({ message: 'Rating created', rating: newRating });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Server error' });
  }
};

export const getRatingsByStore = async (req, res) => {
  try {
    const storeId = Number(req.params.storeId);
    const ratings = await Rating.findAll({
      where: { storeId },
      include: [{ model: User, attributes: ['id','name'] }],
      order: [['createdAt','DESC']]
    });

    const stats = await Rating.findAll({
      where: { storeId },
      attributes: [
        [Sequelize.fn('AVG', Sequelize.col('rating')), 'avgRating'],
        [Sequelize.fn('COUNT', Sequelize.col('id')), 'ratingCount']
      ],
      raw: true
    });

    const { avgRating, ratingCount } = stats[0] || { avgRating: null, ratingCount: 0 };
    return res.json({ ratings, stats: { avgRating: avgRating ? parseFloat(avgRating) : null, ratingCount } });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Server error' });
  }
};

export const updateRating = async (req, res) => {
  try {
    const id = Number(req.params.id);
    const { rating, comment } = req.body;
    const r = await Rating.findByPk(id);
    if (!r) return res.status(404).json({ message: 'Rating not found' });
    if (r.userId !== req.user.id) return res.status(403).json({ message: 'Not allowed' });

    if (rating != null) {
      if (rating < 1 || rating > 5) return res.status(400).json({ message: 'rating 1-5 allowed' });
      r.rating = rating;
    }
    if (comment != null) r.comment = comment;
    await r.save();
    res.json({ message: 'Rating updated', rating: r });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Server error' });
  }
};

export const deleteRating = async (req, res) => {
  try {
    const id = Number(req.params.id);
    const r = await Rating.findByPk(id);
    if (!r) return res.status(404).json({ message: 'Rating not found' });
    // allow rating owner or admin to delete
    if (r.userId !== req.user.id && req.user.role !== 'admin') return res.status(403).json({ message: 'Not allowed' });
    await r.destroy();
    res.json({ message: 'Rating deleted' });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Server error' });
  }
};
