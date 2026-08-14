import React, { useState } from 'react';
import { X, Wind, Droplets, Compass, Gauge } from 'lucide-react';

export default function ForecastList({ daily, unit, theme }) {
  const [selectedIndex, setSelectedIndex] = useState(null);

  if (!daily || daily.length === 0) return null;

  const tempSymbol = unit === 'imperial' ? '°F' : '°C';

  // Helper to get matching icon for each condition
  const getWeatherIcon = (conditionText) => {
    const cond = (conditionText || '').toLowerCase();
    if (cond.includes('rain') || cond.includes('drizzle')) return '🌧️';
    if (cond.includes('clear') || cond.includes('sun')) return '☀️';
    if (cond.includes('snow')) return '❄️';
    if (cond.includes('thunder') || cond.includes('storm')) return '⚡';
    return '☁️';
  };

  const selectedDay = selectedIndex !== null ? daily[selectedIndex] : null;

  return (
    <div style={styles.container}>
      <div style={styles.headerContainer}>
        <div style={styles.titleGroup}>
          <h3 style={{ ...styles.title, color: theme?.text || '#ececec' }}>5-Day Forecast</h3>
          <span style={{ ...styles.subtitle, color: theme?.textMuted || '#737373' }}>Interactive Outlook</span>
        </div>
        <span style={{ ...styles.hintText, color: theme?.textMuted || '#737373' }}>
          Tap card for details
        </span>
      </div>
      
      <div style={styles.forecastGrid}>
        {daily.map((day, index) => {
          const popPercentage = day.pop !== undefined ? Math.round(day.pop > 1 ? day.pop : day.pop * 100) : null;
          const isSelected = selectedIndex === index;

          return (
            <div 
              key={index} 
              role="button"
              tabIndex={0}
              className={`forecast-item ${isSelected ? 'selected' : ''}`}
              onClick={() => setSelectedIndex(selectedIndex === index ? null : index)}
              style={{ 
                ...styles.forecastItem, 
                backgroundColor: isSelected 
                  ? (theme?.buttonBg ? 'rgba(14, 165, 233, 0.15)' : 'rgba(14, 165, 233, 0.1)') 
                  : (theme?.buttonBg || 'transparent'),
                borderColor: isSelected ? '#0ea5e9' : 'transparent',
                '--hover-bg': theme?.buttonBg || '#212121',
                animationDelay: `${index * 0.1}s`
              }}
            >
              <div style={styles.dateHeader}>
                <span style={{ ...styles.dayOfWeek, color: theme?.text || '#ececec' }}>{day.dayOfWeek}</span>
                <span style={{ ...styles.dateText, color: theme?.textMuted || '#737373' }}>{day.date}</span>
              </div>

              <div style={styles.iconAndCondition}>
                <span style={styles.weatherIcon}>{getWeatherIcon(day.condition)}</span>
                <span style={{ ...styles.conditionText, color: theme?.textMuted || '#737373' }}>{day.condition}</span>
              </div>

              {popPercentage !== null && popPercentage > 0 && (
                <div style={styles.popBadge}>
                  💧 {popPercentage}%
                </div>
              )}

              <div style={styles.tempContainer}>
                <div style={styles.tempTextRow}>
                  <span style={{ ...styles.tempMax, color: theme?.text || '#ececec' }}>
                    {Math.round(day.tempMax)}<span style={styles.tempSymbol}>{tempSymbol}</span>
                  </span>
                  <span style={{ ...styles.tempDivider, color: theme?.textMuted || '#737373' }}>/</span>
                  <span style={{ ...styles.tempMin, color: theme?.textMuted || '#737373' }}>
                    {Math.round(day.tempMin)}<span style={styles.tempSymbol}>{tempSymbol}</span>
                  </span>
                </div>

                <div style={{ ...styles.tempBarBg, backgroundColor: theme?.border || '#262626' }}>
                  <div 
                    style={{ 
                      ...styles.tempBarFill, 
                      width: `${Math.min(Math.max(((day.tempMax - day.tempMin) / 15) * 100, 30), 100)}%` 
                    }} 
                  />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Selected Day Deep-Dive Drawer */}
      {selectedDay && (
        <div
          className="forecast-details-drawer"
          style={{
            ...styles.drawerContainer,
            backgroundColor: theme?.buttonBg || '#1c1c1c',
            borderColor: theme?.border || '#262626',
          }}
        >
          <div style={styles.drawerHeader}>
            <div style={styles.drawerTitleGroup}>
              <span style={styles.drawerBadge}>Selected Day</span>
              <h4 style={{ ...styles.drawerTitle, color: theme?.text || '#ececec' }}>
                {selectedDay.dayOfWeek} ({selectedDay.date}) — {selectedDay.condition}
              </h4>
            </div>

            <button
              onClick={() => setSelectedIndex(null)}
              style={{
                ...styles.closeButton,
                color: theme?.textMuted || '#737373',
              }}
              title="Close details"
            >
              <X size={16} />
            </button>
          </div>

          <div style={styles.metricsGrid}>
            <div style={styles.metricItem}>
              <Droplets size={14} style={{ color: '#0ea5e9' }} />
              <div>
                <span style={{ ...styles.metricLabel, color: theme?.textMuted || '#737373' }}>Humidity</span>
                <span style={{ ...styles.metricValue, color: theme?.text || '#ececec' }}>
                  {selectedDay.humidity !== undefined ? `${selectedDay.humidity}%` : 'N/A'}
                </span>
              </div>
            </div>

            <div style={styles.metricItem}>
              <Wind size={14} style={{ color: '#0ea5e9' }} />
              <div>
                <span style={{ ...styles.metricLabel, color: theme?.textMuted || '#737373' }}>Wind Speed</span>
                <span style={{ ...styles.metricValue, color: theme?.text || '#ececec' }}>
                  {selectedDay.windSpeed !== undefined ? `${selectedDay.windSpeed} ${unit === 'imperial' ? 'mph' : 'm/s'}` : 'N/A'}
                </span>
              </div>
            </div>

            <div style={styles.metricItem}>
              <Compass size={14} style={{ color: '#0ea5e9' }} />
              <div>
                <span style={{ ...styles.metricLabel, color: theme?.textMuted || '#737373' }}>Direction</span>
                <span style={{ ...styles.metricValue, color: theme?.text || '#ececec' }}>
                  {selectedDay.windDir || 'N/A'}
                </span>
              </div>
            </div>

            <div style={styles.metricItem}>
              <Gauge size={14} style={{ color: '#0ea5e9' }} />
              <div>
                <span style={{ ...styles.metricLabel, color: theme?.textMuted || '#737373' }}>Pressure</span>
                <span style={{ ...styles.metricValue, color: theme?.text || '#ececec' }}>
                  {selectedDay.pressure ? `${selectedDay.pressure} hPa` : 'N/A'}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Keyframe Animations & CSS Pseudo-Classes */}
      <style>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(15px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes slideDown {
          from {
            opacity: 0;
            transform: translateY(-8px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .forecast-item {
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          padding: 0.85rem 0.75rem;
          border-radius: 8px;
          border: 1px solid transparent;
          box-sizing: border-box;
          cursor: pointer;
          animation: fadeInUp 0.5s ease forwards;
          opacity: 0;
          transition: background-color 0.15s ease, transform 0.15s ease, border-color 0.15s ease;
        }

        .forecast-item:hover {
          background-color: var(--hover-bg, #212121);
          border-color: #0ea5e9 !important;
        }

        .forecast-item:active {
          transform: scale(0.98);
        }

        .forecast-details-drawer {
          animation: slideDown 0.3s ease forwards;
        }
      `}</style>
    </div>
  );
}

const styles = {
  container: {
    width: '100%',
    boxSizing: 'border-box',
    display: 'flex',
    flexDirection: 'column',
    gap: '0.5rem',
  },
  headerContainer: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '0.2rem',
    padding: '0 0.5rem',
  },
  titleGroup: {
    display: 'flex',
    alignItems: 'baseline',
    gap: '0.75rem',
  },
  title: {
    fontSize: '1rem',
    fontWeight: '600',
    margin: 0,
    letterSpacing: '-0.01em',
  },
  subtitle: {
    fontSize: '0.75rem',
    fontWeight: '500',
  },
  hintText: {
    fontSize: '0.72rem',
    fontWeight: '500',
  },
  forecastGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))',
    gap: '0.5rem',
  },
  forecastItem: {
    // Structural layout handled by CSS class for pseudo-states
  },
  dateHeader: {
    display: 'flex',
    flexDirection: 'column',
    marginBottom: '0.6rem',
  },
  dayOfWeek: {
    fontSize: '0.875rem',
    fontWeight: '600',
    letterSpacing: '-0.01em',
  },
  dateText: {
    fontSize: '0.7rem',
    marginTop: '0.1rem',
  },
  iconAndCondition: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.4rem',
    marginBottom: '0.7rem',
  },
  weatherIcon: {
    fontSize: '1.2rem',
  },
  conditionText: {
    fontSize: '0.8rem',
    fontWeight: '500',
    textTransform: 'capitalize',
    lineHeight: 1.2,
  },
  popBadge: {
    fontSize: '0.68rem',
    fontWeight: '600',
    padding: '0.15rem 0.4rem',
    borderRadius: '10px',
    backgroundColor: 'rgba(14, 165, 233, 0.1)',
    color: '#0ea5e9',
    alignSelf: 'flex-start',
    marginBottom: '0.6rem',
  },
  tempContainer: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.35rem',
  },
  tempTextRow: {
    display: 'flex',
    alignItems: 'baseline',
    gap: '0.3rem',
  },
  tempMax: {
    fontSize: '0.95rem',
    fontWeight: '700',
  },
  tempMin: {
    fontSize: '0.85rem',
    fontWeight: '500',
  },
  tempSymbol: {
    fontSize: '0.7rem',
    verticalAlign: 'super',
  },
  tempDivider: {
    fontSize: '0.8rem',
    fontWeight: '300',
  },
  tempBarBg: {
    height: '3px',
    width: '100%',
    borderRadius: '2px',
    overflow: 'hidden',
  },
  tempBarFill: {
    height: '100%',
    backgroundColor: '#0ea5e9',
    borderRadius: '2px',
  },
  drawerContainer: {
    width: '100%',
    boxSizing: 'border-box',
    marginTop: '0.5rem',
    padding: '1rem',
    borderRadius: '10px',
    border: '1px solid transparent',
  },
  drawerHeader: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: '0.75rem',
  },
  drawerTitleGroup: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.75rem',
    flexWrap: 'wrap',
  },
  drawerBadge: {
    fontSize: '0.65rem',
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: '0.05em',
    backgroundColor: 'rgba(14, 165, 233, 0.15)',
    color: '#0ea5e9',
    padding: '0.2rem 0.5rem',
    borderRadius: '12px',
  },
  drawerTitle: {
    fontSize: '0.9rem',
    fontWeight: '600',
    margin: 0,
  },
  closeButton: {
    background: 'none',
    border: 'none',
    cursor: 'pointer',
    padding: '4px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: '4px',
    transition: 'background-color 0.2s',
  },
  metricsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))',
    gap: '0.75rem',
  },
  metricItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.6rem',
    padding: '0.5rem 0.7rem',
    borderRadius: '6px',
    backgroundColor: 'rgba(255, 255, 255, 0.02)',
  },
  metricLabel: {
    display: 'block',
    fontSize: '0.68rem',
    fontWeight: '500',
    textTransform: 'uppercase',
    letterSpacing: '0.04em',
  },
  metricValue: {
    display: 'block',
    fontSize: '0.85rem',
    fontWeight: '600',
  },
};