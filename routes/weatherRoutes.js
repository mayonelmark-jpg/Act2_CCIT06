import express from 'express';
import { getCurrentWeatherService, getForecastService } from '../services/weatherService.js';
import { generateGeminiWeatherTip } from '../services/aiService.js';
import { validateWeatherParams } from '../middleware/validateParams.js';

const router = express.Router();

/**
 * GET /api/weather/current
 * Fetch current weather conditions for a city or lat/lon coordinates.
 */
router.get('/current', validateWeatherParams, async (req, res, next) => {
  try {
    const { city, lat, lon, units } = req.query;
    const weatherData = await getCurrentWeatherService({ city, lat, lon, units });

    res.json({
      success: true,
      data: weatherData
    });
  } catch (error) {
    next(error);
  }
});

/**
 * GET /api/weather/forecast
 * Fetch 5-day weather forecast
 */
router.get('/forecast', validateWeatherParams, async (req, res, next) => {
  try {
    const { city, lat, lon, units } = req.query;
    const forecastData = await getForecastService({ city, lat, lon, units });

    res.json({
      success: true,
      data: forecastData
    });
  } catch (error) {
    next(error);
  }
});

/**
 * POST /api/weather/ai-tip
 * Generate contextual tip via Google Gemini API
 */
router.post('/ai-tip', async (req, res, next) => {
  try {
    const { weatherData } = req.body;

    if (!weatherData || !weatherData.city) {
      return res.status(400).json({
        success: false,
        message: 'Weather data object with city name is required.'
      });
    }

    const aiTip = await generateGeminiWeatherTip(weatherData);

    res.json({
      success: true,
      data: aiTip
    });
  } catch (error) {
    next(error);
  }
});

export default router;
