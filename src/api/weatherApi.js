/**
 * Weather Dashboard Frontend API Client
 * Routes all API calls directly to the Express backend.
 */

const BASE_URL = '/api';

export async function fetchCurrentWeather(city, coords = null, units = 'metric') {
  let url = `${BASE_URL}/weather/current?units=${units}`;
  if (city) {
    url += `&city=${encodeURIComponent(city)}`;
  } else if (coords) {
    url += `&lat=${coords.lat}&lon=${coords.lon}`;
  }

  const response = await fetch(url);
  const json = await response.json();

  if (!response.ok || !json.success) {
    throw new Error(json.message || 'Failed to fetch current weather data');
  }

  return json.data;
}

export async function fetchForecast(city, coords = null, units = 'metric') {
  let url = `${BASE_URL}/weather/forecast?units=${units}`;
  if (city) {
    url += `&city=${encodeURIComponent(city)}`;
  } else if (coords) {
    url += `&lat=${coords.lat}&lon=${coords.lon}`;
  }

  const response = await fetch(url);
  const json = await response.json();

  if (!response.ok || !json.success) {
    throw new Error(json.message || 'Failed to fetch forecast weather data');
  }

  return json.data;
}

export async function fetchGeminiTip(weatherData) {
  const response = await fetch(`${BASE_URL}/weather/ai-tip`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ weatherData })
  });

  const json = await response.json();
  if (!response.ok || !json.success) {
    throw new Error(json.message || 'Failed to generate Gemini AI weather tip');
  }

  return json.data;
}
