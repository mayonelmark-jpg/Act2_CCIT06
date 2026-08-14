import express from 'express';
import { History } from '../models/History.js';
import { memoryHistory } from './weatherRoutes.js';

const router = express.Router();

/**
 * GET /api/history
 * Get recent search history
 */
router.get('/', async (req, res, next) => {
  try {
    if (History.db?.readyState === 1) {
      const historyItems = await History.find().sort({ searchedAt: -1 }).limit(10);
      return res.json({ success: true, data: historyItems });
    }

    // In-memory fallback
    return res.json({ success: true, data: memoryHistory.slice(0, 10) });
  } catch (error) {
    next(error);
  }
});

/**
 * DELETE /api/history
 * Clear search history
 */
router.delete('/', async (req, res, next) => {
  try {
    if (History.db?.readyState === 1) {
      await History.deleteMany({});
    }
    memoryHistory.length = 0;

    res.json({ success: true, message: 'Search history cleared.' });
  } catch (error) {
    next(error);
  }
});

export default router;
