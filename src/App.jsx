import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import CurrentWeather from './components/CurrentWeather';
import ForecastList from './components/ForecastList';
import GeminiTipCard from './components/GeminiTipCard';
import FavoritesDrawer from './components/FavoritesDrawer';
import HourlyForecast from './components/HourlyForecast';
import {
  fetchCurrentWeather,
  fetchForecast,
  fetchGeminiTip
} from './api/weatherApi';

export default function App() {
  const [city, setCity] = useState('Manila');
  const [unit, setUnit] = useState('metric');
  const [darkMode, setDarkMode] = useState(false);
  const [currentWeather, setCurrentWeather] = useState(null);
  const [forecast, setForecast] = useState(null);
  const [aiTip, setAiTip] = useState(null);
  const [loading, setLoading] = useState(false);
  const [aiLoading, setAiLoading] = useState(false);
  const [error, setError] = useState(null);

  // State for Favorites and Drawer visibility
  const [favorites, setFavorites] = useState(['Manila', 'Cebu', 'Tokyo']);
  const [isFavoritesOpen, setIsFavoritesOpen] = useState(false);

  useEffect(() => {
    async function loadData() {
      setLoading(true);
      setError(null);
      try {
        const currentData = await fetchCurrentWeather(city, null, unit);
        const forecastData = await fetchForecast(city, null, unit);
        
        // Map and normalize hourly data to fit HourlyItem requirements
        const rawList = forecastData?.list || forecastData?.hourly || [];
        const formattedHourly = rawList.slice(0, 8).map(item => ({
          time: item.dt_txt 
            ? new Date(item.dt_txt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: true }) 
            : item.time,
          temp: item.main?.temp ?? item.temp,
          icon: item.weather?.[0]?.icon ?? item.icon,
          condition: item.weather?.[0]?.description ?? item.condition
        }));

        setCurrentWeather(currentData);
        setForecast({
          ...forecastData,
          hourly: formattedHourly
        });

        setAiLoading(true);
        fetchGeminiTip(currentData)
          .then(setAiTip)
          .catch((err) => console.warn('AI Tip error:', err.message))
          .finally(() => setAiLoading(false));

      } catch (err) {
        setError(err.message || 'Error fetching weather data.');
      } finally {
        setLoading(false);
      }
    }

    loadData();
  }, [city, unit]);

  const handleRemoveFavorite = (cityToRemove) => {
    setFavorites(favorites.filter(c => c !== cityToRemove));
  };

  // Dynamic theme variables based on darkMode state
  const theme = darkMode ? darkTheme : lightTheme;

  return (
    <div style={{ ...appStyles.layoutContainer, backgroundColor: theme.bg, color: theme.text }}>
      <Navbar 
        onSearch={setCity} 
        unit={unit} 
        setUnit={setUnit} 
        darkMode={darkMode} 
        setDarkMode={setDarkMode} 
        theme={theme}
        onOpenFavorites={() => setIsFavoritesOpen(true)}
      />
      
      <main style={appStyles.mainContent}>
        {error && <div style={{ ...appStyles.errorBanner, backgroundColor: theme.errorBg, color: theme.errorText }}>{error}</div>}

        {loading ? (
          <div style={{ ...appStyles.loadingState, color: theme.textMuted }}>
            <p>Loading weather insights...</p>
          </div>
        ) : (
          <div style={appStyles.dashboardGrid}>
            <div style={appStyles.topRow}>
              <div style={{ ...appStyles.cardWrapper, backgroundColor: theme.cardBg, borderColor: theme.border }}>
                <CurrentWeather weather={currentWeather} unit={unit} theme={theme} />
              </div>
              <div style={{ ...appStyles.cardWrapper, backgroundColor: theme.cardBg, borderColor: theme.border }}>
                <GeminiTipCard aiTip={aiTip} loading={aiLoading} theme={theme} />
              </div>
            </div>

            {/* Hourly Forecast Row */}
            <div style={appStyles.middleRow}>
              <div style={{ ...appStyles.cardWrapper, backgroundColor: theme.cardBg, borderColor: theme.border }}>
                <HourlyForecast hourly={forecast?.hourly} unit={unit} theme={theme} />
              </div>
            </div>

            <div style={appStyles.bottomRow}>
              <div style={{ ...appStyles.cardWrapper, backgroundColor: theme.cardBg, borderColor: theme.border }}>
                <ForecastList daily={forecast?.daily} unit={unit} theme={theme} />
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Rendered Favorites Drawer */}
      <FavoritesDrawer 
        favorites={favorites} 
        isOpen={isFavoritesOpen} 
        onClose={() => setIsFavoritesOpen(false)} 
        onSelectCity={(selected) => {
          setCity(selected);
          setIsFavoritesOpen(false);
        }} 
        onRemoveFavorite={handleRemoveFavorite} 
        theme={theme}
      />
    </div>
  );
}

// Color palettes for Light and Dark modes
const lightTheme = {
  bg: '#f8fafc',
  cardBg: '#ffffff',
  text: '#334155',          
  textMuted: '#64748b',      
  border: '#e2e8f0',
  inputBg: '#f8fafc',
  inputBorder: '#cbd5e1',
  buttonBg: '#f1f5f9',
  buttonText: '#334155',
  errorBg: '#fef2f2',
  errorText: '#991b1b',
};

const darkTheme = {
  bg: '#0f172a',            
  cardBg: '#1e293b',        
  text: '#f8fafc',
  textMuted: '#94a3b8',
  border: '#334155',
  inputBg: '#0f172a',
  inputBorder: '#475569',
  buttonBg: '#334155',
  buttonText: '#cbd5e1',
  errorBg: '#7f1d1d',
  errorText: '#fee2e2',
};

const appStyles = {
  layoutContainer: {
    display: 'flex',
    minHeight: '100vh',
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    transition: 'background-color 0.3s ease, color 0.3s ease',
  },
  mainContent: {
    flex: 1,
    padding: '2.5rem',
    overflowY: 'auto',
    boxSizing: 'border-box',
    maxWidth: '1200px',
  },
  dashboardGrid: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1.5rem',
  },
  topRow: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
    gap: '1.5rem',
  },
  middleRow: {
    width: '100%',
  },
  bottomRow: {
    width: '100%',
  },
  cardWrapper: {
    borderRadius: '12px',
    border: '1px solid',
    padding: '1.5rem',
    boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.05)',
    transition: 'background-color 0.3s ease, border-color 0.3s ease',
  },
  errorBanner: {
    padding: '1rem',
    marginBottom: '1.5rem',
    border: '1px solid',
    borderRadius: '8px',
    fontSize: '0.925rem',
  },
  loadingState: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    height: '60vh',
    fontSize: '1.1rem',
    fontWeight: '500',
  },
};