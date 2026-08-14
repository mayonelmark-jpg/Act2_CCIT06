/**
 * Middleware to validate weather request query params.
 */
export function validateWeatherParams(req, res, next) {
  const { city, lat, lon } = req.query;

  if (!city && (lat === undefined || lon === undefined)) {
    return res.status(400).json({
      success: false,
      message: 'Validation Error: Please provide a city parameter (?city=London) or latitude/longitude (?lat=...&lon=...).'
    });
  }

  next();
}
