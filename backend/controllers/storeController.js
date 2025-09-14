// snippet for getStores
import { Store, Rating, User } from '../models/index.js';
import { Sequelize } from 'sequelize';

export const getStores = async (req, res) => {
  try {
    const stores = await Store.findAll({
      attributes: {
        include: [
          [Sequelize.fn('AVG', Sequelize.col('Ratings.rating')), 'avgRating'],
          [Sequelize.fn('COUNT', Sequelize.col('Ratings.id')), 'ratingCount']
        ]
      },
      include: [
        { model: Rating, attributes: [] },
        { model: User, as: 'owner', attributes: ['id','name','email'] }
      ],
      group: ['Store.id']
    });
    res.json(stores);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};
