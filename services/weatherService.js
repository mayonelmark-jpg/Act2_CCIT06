import axios from 'axios';

const OPENWEATHER_BASE_URL = 'https://api.openweathermap.org/data/2.5';

/**
 * Helper message when student has not set their API key in backend/.env yet.
 */
function getApiKeyMissingMessage(serviceName = 'OpenWeatherMap') {
  return {
    city: 'API Key Required',
    country: 'NOTICE',
    temp: 0,
    feelsLike: 0,
    tempMin: 0,
    tempMax: 0,
    humidity: 0,
    windSpeed: 0,
    pressure: 0,
    condition: 'Notice: Add API Key',
    description: `TODO: Add your ${serviceName} API Key in backend/.env file to view live weather data!`,
    icon: '',
    dt: Math.floor(Date.now() / 1000)
  };
}

/**
 * Fetch current weather from OpenWeatherMap API
 * TODO FOR STUDENTS: Inspect this service function to see how axios calls OpenWeatherMap.
 */
export async function getCurrentWeatherService({ city, lat, lon, units = 'metric' }) {
  // TODO FOR STUDENTS: Set OPENWEATHER_API_KEY in your backend/.env file
  const apiKey = process.env.OPENWEATHER_API_KEY;

  if (!apiKey || apiKey.trim() === '' || apiKey.includes('YOUR_OPENWEATHER_API_KEY')) {
    console.warn('[WeatherService Warning] OPENWEATHER_API_KEY is not set in backend/.env file.');
    return getApiKeyMissingMessage('OpenWeatherMap');
  }

  try {
    let url = `${OPENWEATHER_BASE_URL}/weather?units=${units}&appid=${apiKey}`;
    if (city) {
      url += `&q=${encodeURIComponent(city)}`;
    } else if (lat !== undefined && lon !== undefined) {
      url += `&lat=${lat}&lon=${lon}`;
    }

    const response = await axios.get(url);
    const data = response.data;

    return {
      city: data.name,
      country: data.sys?.country || '',
      temp: Math.round(data.main.temp),
      feelsLike: Math.round(data.main.feels_like),
      tempMin: Math.round(data.main.temp_min),
      tempMax: Math.round(data.main.temp_max),
      humidity: data.main.humidity,
      pressure: data.main.pressure,
      windSpeed: data.wind?.speed || 0,
      condition: data.weather?.[0]?.main || 'Clear',
      description: data.weather?.[0]?.description || '',
      icon: data.weather?.[0]?.icon || ''
    };
  } catch (error) {
    console.error('[WeatherService Error]', error.response?.data?.message || error.message);
    throw new Error(error.response?.data?.message || 'Error fetching current weather from OpenWeatherMap API');
  }
}

/**
 * Fetch 5-day forecast from OpenWeatherMap API
 * TODO FOR STUDENTS: Inspect this service function to see how daily forecast data is grouped.
 */
export async function getForecastService({ city, lat, lon, units = 'metric' }) {
  const apiKey = process.env.OPENWEATHER_API_KEY;

  if (!apiKey || apiKey.trim() === '' || apiKey.includes('YOUR_OPENWEATHER_API_KEY')) {
    return {
      city: 'API Key Required',
      daily: [
        {
          dayOfWeek: 'Notice',
          date: 'TODO',
          condition: 'Add API Key',
          description: 'TODO: Add your OpenWeatherMap API key in backend/.env',
          tempMax: 0,
          tempMin: 0
        }
      ]
    };
  }

  try {
    let url = `${OPENWEATHER_BASE_URL}/forecast?units=${units}&appid=${apiKey}`;
    if (city) {
      url += `&q=${encodeURIComponent(city)}`;
    } else if (lat !== undefined && lon !== undefined) {
      url += `&lat=${lat}&lon=${lon}`;
    }

    const response = await axios.get(url);
    const data = response.data;

    // Group 3-hour forecasts by date string
    const dailyMap = {};
    data.list.forEach(item => {
      const dateStr = item.dt_txt.split(' ')[0];
      if (!dailyMap[dateStr]) {
        dailyMap[dateStr] = {
          date: dateStr,
          dayOfWeek: new Date(dateStr).toLocaleDateString('en-US', { weekday: 'short' }),
          temps: [],
          conditions: []
        };
      }
      dailyMap[dateStr].temps.push(item.main.temp);
      dailyMap[dateStr].conditions.push(item.weather[0]?.main);
    });

    const dailyList = Object.values(dailyMap).slice(0, 5).map(day => ({
      date: day.date,
      dayOfWeek: day.dayOfWeek,
      tempMin: Math.round(Math.min(...day.temps)),
      tempMax: Math.round(Math.max(...day.temps)),
      condition: day.conditions[0] || 'Clear'
    }));

    return {
      city: data.city?.name || city,
      daily: dailyList
    };
  } catch (error) {
    console.error('[ForecastService Error]', error.response?.data?.message || error.message);
    throw new Error(error.response?.data?.message || 'Error fetching 5-day forecast');
  }
}
