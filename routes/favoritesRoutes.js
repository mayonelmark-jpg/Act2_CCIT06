import express from 'express';
import { Favorite } from '../models/Favorite.js';

const router = express.Router();
const memoryFavorites = [];

/**
 * GET /api/favorites
 * List saved favorite cities
 */
router.get('/', async (req, res, next) => {
  try {
    if (Favorite.db?.readyState === 1) {
      const favorites = await Favorite.find().sort({ addedAt: -1 });
      return res.json({ success: true, data: favorites });
    }

    return res.json({ success: true, data: memoryFavorites });
  } catch (error) {
    next(error);
  }
});

/**
 * POST /api/favorites
 * Add a city to favorites
 */
router.post('/', async (req, res, next) => {
  try {
    const { city, country, lat, lon } = req.body;

    if (!city) {
      return res.status(400).json({ success: false, message: 'City name is required.' });
    }

    if (Favorite.db?.readyState === 1) {
      const existing = await Favorite.findOne({ city: new RegExp(`^${city}$`, 'i') });
      if (existing) {
        return res.status(400).json({ success: false, message: `${city} is already in your favorites.` });
      }

      const newFav = await Favorite.create({ city, country, lat, lon });
      return res.status(201).json({ success: true, data: newFav });
    }

    // In-memory fallback
    const existsInMemory = memoryFavorites.some(f => f.city.toLowerCase() === city.toLowerCase());
    if (existsInMemory) {
      return res.status(400).json({ success: false, message: `${city} is already in your favorites.` });
    }

    const item = { _id: Date.now().toString(), city, country, lat, lon, addedAt: new Date() };
    memoryFavorites.unshift(item);
    return res.status(201).json({ success: true, data: item });

  } catch (error) {
    next(error);
  }
});

/**
 * DELETE /api/favorites/:idOrCity
 * Remove city from favorites
 */
router.delete('/:identifier', async (req, res, next) => {
  try {
    const { identifier } = req.params;

    if (Favorite.db?.readyState === 1) {
      await Favorite.deleteOne({
        $or: [{ _id: identifier }, { city: new RegExp(`^${identifier}$`, 'i') }]
      });
    }

    const idx = memoryFavorites.findIndex(
      f => f._id === identifier || f.city.toLowerCase() === identifier.toLowerCase()
    );
    if (idx !== -1) {
      memoryFavorites.splice(idx, 1);
    }

    res.json({ success: true, message: 'Favorite city removed.' });
  } catch (error) {
    next(error);
  }
});

export default router;
