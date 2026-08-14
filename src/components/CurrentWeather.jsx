import React, { useState } from 'react';
import { Sun, Cloud, CloudRain, CloudSnow, Zap, Thermometer, Droplets, Wind, Gauge, Eye, TrendingUp } from 'lucide-react';

export default function CurrentWeather({ weather, unit, theme }) {
  if (!weather) return null;

  const tempSymbol = unit === 'imperial' ? '°F' : '°C';
  const speedUnit = unit === 'imperial' ? 'mph' : 'm/s';
  const condition = (weather.condition || '').toLowerCase();

  const [hoveredMetric, setHoveredMetric] = useState(null);
  const [activeMetric, setActiveMetric] = useState(null);

  // Helper to render matching icon for current condition
  const renderWeatherIcon = () => {
    if (condition.includes('rain') || condition.includes('drizzle')) {
      return <CloudRain size={36} style={{ color: '#0284c7' }} />;
    } else if (condition.includes('clear') || condition.includes('sun')) {
      return <Sun size={36} style={{ color: '#f59e0b' }} />;
    } else if (condition.includes('snow')) {
      return <CloudSnow size={36} style={{ color: '#38bdf8' }} />;
    } else if (condition.includes('thunder') || condition.includes('storm')) {
      return <Zap size={36} style={{ color: '#eab308' }} />;
    } else {
      return <Cloud size={36} style={{ color: '#64748b' }} />;
    }
  };

  const renderMetricCard = (key, label, value, icon) => {
    const isHovered = hoveredMetric === key;
    const isActive = activeMetric === key;

    return (
      <div 
        key={key}
        role="button"
        tabIndex={0}
        onMouseEnter={() => setHoveredMetric(key)}
        onMouseLeave={() => setHoveredMetric(null)}
        onMouseDown={() => setActiveMetric(key)}
        onMouseUp={() => setActiveMetric(null)}
        style={{ 
          ...styles.metricItem, 
          backgroundColor: theme?.inputBg || '#f8fafc', 
          borderColor: isHovered ? '#0284c7' : (theme?.border || '#e2e8f0'),
          transform: isActive ? 'scale(0.97)' : isHovered ? 'translateY(-3px)' : 'translateY(0)',
          boxShadow: isHovered ? '0 8px 20px rgba(0, 0, 0, 0.08)' : 'none',
        }}
      >
        <div style={styles.metricHeader}>
          {icon}
          <span style={{ ...styles.metricLabel, color: theme?.textMuted || '#64748b' }}>{label}</span>
        </div>
        <span style={{ ...styles.metricValue, color: theme?.text || '#1e293b' }}>{value}</span>
      </div>
    );
  };

  return (
    <div style={{ ...styles.container, color: theme?.text || '#1e293b' }}>
      <div style={styles.headerRow}>
        <div style={styles.leftSection}>
          <div style={styles.iconWrapper}>
            {renderWeatherIcon()}
          </div>
          <div>
            <h2 style={{ ...styles.cityName, color: theme?.text || '#1e293b' }}>
              {weather.city} <span style={{ color: theme?.textMuted || '#64748b', fontWeight: '400', fontSize: '1.2rem' }}>{weather.country}</span>
            </h2>
            <p style={{ ...styles.conditionText, color: theme?.textMuted || '#64748b' }}>
              {weather.description || weather.condition}
            </p>
          </div>
        </div>

        <div style={styles.tempBadge}>
          <span style={{ ...styles.tempValue, color: theme?.text || '#1e293b' }}>
            {Math.round(weather.temp)}<span style={styles.tempSymbol}>{tempSymbol}</span>
          </span>
        </div>
      </div>

      <div style={{ ...styles.divider, backgroundColor: theme?.border || '#e2e8f0' }} />

      <div style={styles.metricsGrid}>
        {renderMetricCard('feelsLike', 'Feels Like', `${Math.round(weather.feelsLike)}${tempSymbol}`, <Thermometer size={16} color="#0284c7" />)}
        {renderMetricCard('humidity', 'Humidity', `${weather.humidity}%`, <Droplets size={16} color="#0284c7" />)}
        {renderMetricCard('windSpeed', 'Wind Speed', `${weather.windSpeed} ${speedUnit}`, <Wind size={16} color="#0284c7" />)}
        
        {weather.tempMax !== undefined && weather.tempMin !== undefined && 
          renderMetricCard('highLow', 'High / Low', `${Math.round(weather.tempMax)}° / ${Math.round(weather.tempMin)}°`, <TrendingUp size={16} color="#0284c7" />)
        }

        {weather.pressure !== undefined && 
          renderMetricCard('pressure', 'Pressure', `${weather.pressure} hPa`, <Gauge size={16} color="#0284c7" />)
        }

        {weather.visibility !== undefined && 
          renderMetricCard('visibility', 'Visibility', `${(weather.visibility / 1000).toFixed(1)} km`, <Eye size={16} color="#0284c7" />)
        }
      </div>

      {/* Entrance Animation */}
      <style>{`
        @keyframes fadeInContent {
          from {
            opacity: 0;
            transform: translateY(15px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  );
}

const styles = {
  container: {
    width: '100%',
    boxSizing: 'border-box',
    animation: 'fadeInContent 0.5s ease forwards',
  },
  headerRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: '1rem',
  },
  leftSection: {
    display: 'flex',
    alignItems: 'center',
    gap: '1rem',
  },
  iconWrapper: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: '54px',
    height: '54px',
    borderRadius: '12px',
    backgroundColor: 'rgba(2, 132, 199, 0.08)',
  },
  cityName: {
    fontSize: '1.5rem',
    fontWeight: '600',
    margin: '0 0 0.15rem 0',
    letterSpacing: '-0.025em',
  },
  conditionText: {
    fontSize: '0.925rem',
    fontWeight: '500',
    margin: 0,
    textTransform: 'capitalize',
  },
  tempBadge: {
    display: 'flex',
    alignItems: 'flex-start',
  },
  tempValue: {
    fontSize: '2.75rem',
    fontWeight: '700',
    lineHeight: 1,
    letterSpacing: '-0.03em',
  },
  tempSymbol: {
    fontSize: '1.25rem',
    fontWeight: '500',
    verticalAlign: 'top',
    marginLeft: '2px',
  },
  divider: {
    height: '1px',
    width: '100%',
    margin: '1.5rem 0',
  },
  metricsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))',
    gap: '1rem',
  },
  metricItem: {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    gap: '0.65rem',
    padding: '1.15rem 1rem',
    borderRadius: '10px',
    border: '1px solid',
    cursor: 'pointer',
    boxSizing: 'border-box',
    transition: 'transform 0.2s cubic-bezier(0.4, 0, 0.2, 1), box-shadow 0.2s cubic-bezier(0.4, 0, 0.2, 1), border-color 0.2s ease, background-color 0.3s ease',
  },
  metricHeader: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
  },
  metricLabel: {
    fontSize: '0.78rem',
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: '-0.01em',
  },
  metricValue: {
    fontSize: '1.15rem',
    fontWeight: '700',
    paddingLeft: '1.75rem',
  },
};