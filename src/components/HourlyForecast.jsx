import React, { useState } from 'react';
import { Clock, X, Wind, Droplets, Compass, Gauge } from 'lucide-react';

function HourlyItem({ item, tempSymbol, theme, index, globalMin, globalMax, isSelected, onClick }) {
  const iconUrl = item.icon
    ? `https://openweathermap.org/img/wn/${item.icon}.png`
    : null;

  // Relative temperature bar calculation
  const tempSpan = globalMax - globalMin || 1;
  const tempRatio = Math.max(
    0,
    Math.min(1, (item.temp - globalMin) / tempSpan)
  );

  return (
    <div
      className={`hourly-card ${isSelected ? 'selected' : ''}`}
      onClick={onClick}
      style={{
        ...styles.hourlyCard,
        backgroundColor: isSelected 
          ? (theme?.buttonBg ? 'rgba(14, 165, 233, 0.15)' : 'rgba(14, 165, 233, 0.1)') 
          : (theme?.buttonBg || 'transparent'),
        borderColor: isSelected ? '#0ea5e9' : (theme?.border || '#262626'),
        animationDelay: `${index * 0.05}s`,
        cursor: 'pointer',
      }}
    >
      <span
        style={{
          ...styles.timeText,
          color: theme?.text || '#ececec',
        }}
      >
        {item.time}
      </span>

      <div style={styles.iconContainer}>
        {iconUrl ? (
          <img
            src={iconUrl}
            alt={item.condition || 'Weather icon'}
            style={styles.iconStyle}
          />
        ) : (
          <span style={styles.weatherIconPlaceholder}>☁️</span>
        )}

        <span
          style={{
            ...styles.conditionText,
            color: theme?.textMuted || '#737373',
          }}
        >
          {item.condition}
        </span>
      </div>

      {/* Precipitation Probability */}
      {item.pop !== undefined && item.pop > 0 && (
        <div style={styles.popBadge}>
          💧 {Math.round(item.pop > 1 ? item.pop : item.pop * 100)}%
        </div>
      )}

      <div style={styles.tempContainer}>
        <span
          style={{
            ...styles.tempText,
            color: theme?.text || '#ececec',
          }}
        >
          {Math.round(item.temp)}
          <span style={styles.tempSymbol}>{tempSymbol}</span>
        </span>

        {/* Mini Temperature Gauge */}
        <div
          style={{
            ...styles.tempBarBg,
            backgroundColor: theme?.border || '#262626',
          }}
        >
          <div
            style={{
              ...styles.tempBarFill,
              width: `${Math.max(tempRatio * 100, 15)}%`,
              backgroundColor:
                tempRatio > 0.7
                  ? '#f97316'
                  : tempRatio < 0.3
                  ? '#0ea5e9'
                  : '#10b981',
            }}
          />
        </div>
      </div>
    </div>
  );
}

export default function HourlyForecast({ hourly, unit, theme }) {
  const [selectedIndex, setSelectedIndex] = useState(null);
  const tempSymbol = unit === 'imperial' ? '°F' : '°C';

  const displayData =
    !hourly || hourly.length === 0
      ? [
          {
            time: '12:00 AM',
            temp: 27,
            icon: '01d',
            condition: 'Clear',
            pop: 0,
            humidity: 78,
            windSpeed: 3.5,
            windDir: 'NE',
            pressure: 1012,
          },
          {
            time: '3:00 AM',
            temp: 26,
            icon: '02d',
            condition: 'Clouds',
            pop: 10,
            humidity: 82,
            windSpeed: 2.8,
            windDir: 'N',
            pressure: 1013,
          },
          {
            time: '6:00 AM',
            temp: 26,
            icon: '03d',
            condition: 'Clouds',
            pop: 15,
            humidity: 85,
            windSpeed: 2.1,
            windDir: 'NNE',
            pressure: 1014,
          },
          {
            time: '9:00 AM',
            temp: 28,
            icon: '01d',
            condition: 'Sunny',
            pop: 0,
            humidity: 65,
            windSpeed: 4.2,
            windDir: 'ENE',
            pressure: 1014,
          },
          {
            time: '12:00 PM',
            temp: 30,
            icon: '01d',
            condition: 'Sunny',
            pop: 0,
            humidity: 55,
            windSpeed: 5.1,
            windDir: 'E',
            pressure: 1012,
          },
          {
            time: '3:00 PM',
            temp: 29,
            icon: '10d',
            condition: 'Rain',
            pop: 65,
            humidity: 75,
            windSpeed: 6.0,
            windDir: 'SE',
            pressure: 1010,
          },
          {
            time: '6:00 PM',
            temp: 28,
            icon: '10d',
            condition: 'Rain',
            pop: 70,
            humidity: 80,
            windSpeed: 4.5,
            windDir: 'SE',
            pressure: 1011,
          },
          {
            time: '9:00 PM',
            temp: 27,
            icon: '02d',
            condition: 'Clouds',
            pop: 20,
            humidity: 82,
            windSpeed: 3.0,
            windDir: 'E',
            pressure: 1012,
          },
        ]
      : hourly;

  const allTemps = displayData.map((d) => d.temp);
  const globalMin = Math.min(...allTemps);
  const globalMax = Math.max(...allTemps);

  const selectedItem = selectedIndex !== null ? displayData[selectedIndex] : null;

  return (
    <div style={styles.container}>
      {/* Header */}
      <div style={styles.headerContainer}>
        <div style={styles.titleWrapper}>
          <Clock size={16} style={{ color: '#0ea5e9' }} />

          <h3
            style={{
              ...styles.title,
              color: theme?.text || '#ececec',
            }}
          >
            24-Hour Timeline
          </h3>
        </div>

        <span
          style={{
            ...styles.hintText,
            color: theme?.textMuted || '#737373',
          }}
        >
          Tap card for details
        </span>
      </div>

      {/* Hourly Forecast */}
      <div className="hourly-forecast-row" style={styles.hourlyRow}>
        {displayData.map((item, idx) => (
          <HourlyItem
            key={idx}
            item={item}
            tempSymbol={tempSymbol}
            theme={theme}
            index={idx}
            globalMin={globalMin}
            globalMax={globalMax}
            isSelected={selectedIndex === idx}
            onClick={() => setSelectedIndex(selectedIndex === idx ? null : idx)}
          />
        ))}
      </div>

      {/* Selected Hour Deep-Dive Drawer */}
      {selectedItem && (
        <div
          className="hourly-details-drawer"
          style={{
            ...styles.drawerContainer,
            backgroundColor: theme?.buttonBg || '#1c1c1c',
            borderColor: theme?.border || '#262626',
          }}
        >
          <div style={styles.drawerHeader}>
            <div style={styles.drawerTitleGroup}>
              <span style={styles.drawerBadge}>Selected Hour</span>
              <h4 style={{ ...styles.drawerTitle, color: theme?.text || '#ececec' }}>
                {selectedItem.time} — {selectedItem.condition}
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
                  {selectedItem.humidity !== undefined ? `${selectedItem.humidity}%` : 'N/A'}
                </span>
              </div>
            </div>

            <div style={styles.metricItem}>
              <Wind size={14} style={{ color: '#0ea5e9' }} />
              <div>
                <span style={{ ...styles.metricLabel, color: theme?.textMuted || '#737373' }}>Wind Speed</span>
                <span style={{ ...styles.metricValue, color: theme?.text || '#ececec' }}>
                  {selectedItem.windSpeed !== undefined ? `${selectedItem.windSpeed} ${unit === 'imperial' ? 'mph' : 'm/s'}` : 'N/A'}
                </span>
              </div>
            </div>

            <div style={styles.metricItem}>
              <Compass size={14} style={{ color: '#0ea5e9' }} />
              <div>
                <span style={{ ...styles.metricLabel, color: theme?.textMuted || '#737373' }}>Direction</span>
                <span style={{ ...styles.metricValue, color: theme?.text || '#ececec' }}>
                  {selectedItem.windDir || 'N/A'}
                </span>
              </div>
            </div>

            <div style={styles.metricItem}>
              <Gauge size={14} style={{ color: '#0ea5e9' }} />
              <div>
                <span style={{ ...styles.metricLabel, color: theme?.textMuted || '#737373' }}>Pressure</span>
                <span style={{ ...styles.metricValue, color: theme?.text || '#ececec' }}>
                  {selectedItem.pressure ? `${selectedItem.pressure} hPa` : 'N/A'}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}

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

        .hourly-card {
          border: 1px solid transparent;
          transition: transform 0.2s ease, border-color 0.2s ease, background-color 0.2s ease;
        }

        .hourly-card:hover {
          transform: translateY(-3px);
          border-color: #0ea5e9 !important;
          background-color: rgba(14, 165, 233, 0.04) !important;
        }

        .hourly-details-drawer {
          animation: slideDown 0.3s ease forwards;
        }

        .hourly-forecast-row {
          scrollbar-width: thin;
          scrollbar-color: #262626 transparent;
        }

        .hourly-forecast-row::-webkit-scrollbar {
          height: 6px;
        }

        .hourly-forecast-row::-webkit-scrollbar-track {
          background: transparent;
        }

        .hourly-forecast-row::-webkit-scrollbar-thumb {
          background-color: #262626;
          border-radius: 4px;
        }

        @media (max-width: 768px) {
          .hourly-forecast-row {
            overflow-x: auto !important;
            justify-content: flex-start !important;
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
    display: 'flex',
    flexDirection: 'column',
    gap: '0.5rem',
  },

  headerContainer: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: '0.2rem',
    padding: '0 0.5rem',
  },

  titleWrapper: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
  },

  title: {
    fontSize: '1rem',
    fontWeight: '600',
    margin: 0,
    letterSpacing: '-0.01em',
  },

  hintText: {
    fontSize: '0.72rem',
    fontWeight: '500',
  },

  hourlyRow: {
    display: 'flex',
    alignItems: 'stretch',
    justifyContent: 'space-between',
    gap: '0.5rem',
    width: '100%',
    overflowX: 'auto',
    paddingBottom: '0.5rem',
    paddingTop: '0.2rem',
  },

  hourlyCard: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'space-between',

    flex: '1 1 0',
    minWidth: '90px',

    padding: '0.85rem 0.6rem',
    borderRadius: '8px',
    textAlign: 'center',
    boxSizing: 'border-box',

    animation: 'fadeInUp 0.5s ease forwards',
    opacity: 0,
  },

  timeText: {
    fontSize: '0.875rem',
    fontWeight: '600',
    letterSpacing: '-0.01em',
    marginBottom: '0.3rem',
  },

  iconContainer: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    margin: '0.1rem 0',
    minHeight: '58px',
  },

  iconStyle: {
    width: '36px',
    height: '36px',
  },

  weatherIconPlaceholder: {
    fontSize: '1.2rem',
  },

  conditionText: {
    fontSize: '0.75rem',
    fontWeight: '500',
    textTransform: 'capitalize',
    whiteSpace: 'nowrap',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    maxWidth: '85px',
    marginTop: '0.1rem',
  },

  popBadge: {
    fontSize: '0.68rem',
    fontWeight: '600',
    color: '#0ea5e9',
    backgroundColor: 'rgba(14, 165, 233, 0.1)',
    padding: '0.15rem 0.4rem',
    borderRadius: '10px',
    margin: '0.2rem 0',
  },

  tempContainer: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    width: '100%',
    marginTop: '0.3rem',
    gap: '0.3rem',
  },

  tempText: {
    fontSize: '0.95rem',
    fontWeight: '700',
  },

  tempSymbol: {
    fontSize: '0.7rem',
    verticalAlign: 'super',
  },

  tempBarBg: {
    height: '3px',
    width: '100%',
    maxWidth: '80px',
    borderRadius: '2px',
    overflow: 'hidden',
  },

  tempBarFill: {
    height: '100%',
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