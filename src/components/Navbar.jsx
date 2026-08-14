import React, { useState } from 'react';
import { Bookmark, Search, Sun, Moon, Thermometer, Compass, Trash2 } from 'lucide-react';

export default function Navbar({ onSearch, unit, setUnit, darkMode, setDarkMode, theme, onOpenFavorites }) {
  const [city, setCity] = useState('');
  const [recentSearches, setRecentSearches] = useState([]);

  const handleSearchSubmit = (searchCity) => {
    const trimmed = searchCity.trim();
    if (!trimmed) return;

    onSearch(trimmed);
    
    setRecentSearches((prev) => {
      const filtered = prev.filter((item) => item.toLowerCase() !== trimmed.toLowerCase());
      return [trimmed, ...filtered].slice(0, 6);
    });

    setCity('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    handleSearchSubmit(city);
  };

  const clearHistory = () => {
    setRecentSearches([]);
  };

  return (
    <aside style={{ 
      ...styles.sidebar, 
      backgroundColor: theme?.cardBg || '#212121', 
      borderColor: theme?.border || 'rgba(255, 255, 255, 0.1)',
      color: theme?.text || '#ececec' 
    }}>
      {/* Top Header / Branding */}
      <div style={styles.brandContainer}>
        <div style={styles.brand}>
          <div style={styles.iconContainer}>
            <Compass size={20} color="#10a37f" />
          </div>
          <span style={{ ...styles.logoText, color: theme?.text || '#ececec' }}>Weatherly</span>
        </div>
      </div>

      {/* Search Form */}
      <form onSubmit={handleSubmit} style={styles.form}>
        <div style={styles.searchWrapper}>
          <Search size={15} style={{ ...styles.searchIcon, color: theme?.textMuted || '#b4b4b4' }} />
          <input
            type="text"
            placeholder="Search location..."
            value={city}
            onChange={(e) => setCity(e.target.value)}
            style={{ 
              ...styles.input, 
              backgroundColor: theme?.inputBg || '#2f2f2f', 
              borderColor: theme?.border || 'rgba(255, 255, 255, 0.1)', 
              color: theme?.text || '#ececec' 
            }}
          />
        </div>
      </form>

      {/* Main Navigation / History Area */}
      <div style={styles.navContent}>
        {recentSearches.length > 0 ? (
          <div style={styles.recentSection}>
            <div style={styles.recentHeader}>
              <span style={{ ...styles.recentTitle, color: theme?.textMuted || '#b4b4b4' }}>Recent Searches</span>
              <button 
                type="button" 
                onClick={clearHistory} 
                style={{ ...styles.clearButton, color: theme?.textMuted || '#b4b4b4' }} 
                title="Clear history"
                onMouseEnter={(e) => e.currentTarget.style.color = theme?.text || '#ececec'}
                onMouseLeave={(e) => e.currentTarget.style.color = theme?.textMuted || '#b4b4b4'}
              >
                <Trash2 size={13} />
              </button>
            </div>
            <div style={styles.recentList}>
              {recentSearches.map((item, index) => (
                <button
                  key={index}
                  type="button"
                  onClick={() => handleSearchSubmit(item)}
                  style={{ ...styles.recentItem, color: theme?.text || '#ececec' }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = theme?.buttonBg || '#2f2f2f';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = 'transparent';
                  }}
                >
                  <span style={styles.historyText}>📍 {item}</span>
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div style={styles.emptyState}>
            <span style={{ color: theme?.textMuted || '#b4b4b4', fontSize: '0.8rem' }}>
              Your recent searches will appear here.
            </span>
          </div>
        )}
      </div>

      {/* Footer Utility Bar */}
      <div style={{ ...styles.footerBar, borderColor: theme?.border || 'rgba(255, 255, 255, 0.1)' }}>
        <button
          type="button"
          onClick={onOpenFavorites}
          style={{ ...styles.footerButton, color: theme?.text || '#ececec' }}
          onMouseEnter={(e) => e.currentTarget.style.backgroundColor = theme?.buttonBg || '#2f2f2f'}
          onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
          title="Favorite Cities"
        >
          <Bookmark size={16} color="#10a37f" />
          <span>Saved Cities</span>
        </button>

        <button
          type="button"
          onClick={() => setUnit(unit === 'metric' ? 'imperial' : 'metric')}
          style={{ ...styles.footerButton, color: theme?.text || '#ececec' }}
          onMouseEnter={(e) => e.currentTarget.style.backgroundColor = theme?.buttonBg || '#2f2f2f'}
          onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
          title="Toggle Temperature Unit"
        >
          <Thermometer size={16} color="#10a37f" />
          <span>{unit === 'metric' ? '°C Metric' : '°F Imperial'}</span>
        </button>

        <button
          type="button"
          onClick={() => setDarkMode(!darkMode)}
          style={{ ...styles.footerButton, color: theme?.text || '#ececec' }}
          onMouseEnter={(e) => e.currentTarget.style.backgroundColor = theme?.buttonBg || '#2f2f2f'}
          onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
          title="Toggle Theme Mode"
        >
          {darkMode ? <Sun size={16} color="#f59e0b" /> : <Moon size={16} color="#10a37f" />}
          <span>{darkMode ? 'Light Mode' : 'Dark Mode'}</span>
        </button>
      </div>
    </aside>
  );
}

const styles = {
  sidebar: {
    display: 'flex',
    flexDirection: 'column',
    width: '260px',
    height: '100vh',
    borderRight: '1px solid',
    position: 'sticky',
    top: 0,
    zIndex: 100,
    boxSizing: 'border-box',
    willChange: 'transform, background-color, border-color',
    transition: 'transform 0.25s cubic-bezier(0.16, 1, 0.3, 1), background-color 0.3s ease, border-color 0.3s ease',
  },
  brandContainer: {
    padding: '1.25rem 1rem 0.75rem 1rem',
  },
  brand: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.75rem',
  },
  iconContainer: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: '32px',
    height: '32px',
    borderRadius: '8px',
    backgroundColor: 'rgba(16, 163, 127, 0.15)',
  },
  logoText: {
    fontSize: '1.05rem',
    fontWeight: '600',
    letterSpacing: '-0.01em',
  },
  form: {
    padding: '0.5rem 1rem',
  },
  searchWrapper: {
    position: 'relative',
    display: 'flex',
    alignItems: 'center',
    width: '100%',
  },
  searchIcon: {
    position: 'absolute',
    left: '10px',
  },
  input: {
    width: '100%',
    padding: '0.55rem 0.75rem 0.55rem 2.1rem',
    fontSize: '0.875rem',
    borderRadius: '8px',
    border: '1px solid',
    outline: 'none',
    boxSizing: 'border-box',
    willChange: 'border-color, background-color',
    transition: 'border-color 0.25s cubic-bezier(0.16, 1, 0.3, 1), background-color 0.25s cubic-bezier(0.16, 1, 0.3, 1)',
  },
  navContent: {
    flex: 1,
    overflowY: 'auto',
    padding: '0.5rem 0.75rem',
    scrollbarWidth: 'thin',
  },
  recentSection: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.25rem',
  },
  recentHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '0.5rem 0.5rem 0.25rem 0.5rem',
  },
  recentTitle: {
    fontSize: '0.7rem',
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: '0.06em',
  },
  clearButton: {
    background: 'none',
    border: 'none',
    cursor: 'pointer',
    padding: '2px',
    display: 'flex',
    alignItems: 'center',
    borderRadius: '4px',
    transition: 'color 0.2s',
  },
  recentList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '2px',
  },
  recentItem: {
    width: '100%',
    padding: '0.5rem 0.6rem',
    fontSize: '0.85rem',
    textAlign: 'left',
    background: 'transparent',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
    willChange: 'background-color, transform',
    transition: 'background-color 0.2s cubic-bezier(0.16, 1, 0.3, 1), transform 0.2s cubic-bezier(0.16, 1, 0.3, 1)',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    whiteSpace: 'nowrap',
  },
  historyText: {
    opacity: 0.9,
  },
  emptyState: {
    padding: '1rem 0.5rem',
    textAlign: 'center',
  },
  footerBar: {
    borderTop: '1px solid',
    padding: '0.75rem',
    display: 'flex',
    flexDirection: 'column',
    gap: '2px',
  },
  footerButton: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.75rem',
    width: '100%',
    padding: '0.55rem 0.6rem',
    background: 'transparent',
    border: 'none',
    borderRadius: '8px',
    fontSize: '0.85rem',
    fontWeight: '500',
    cursor: 'pointer',
    textAlign: 'left',
    willChange: 'background-color, transform',
    transition: 'background-color 0.2s cubic-bezier(0.16, 1, 0.3, 1), transform 0.2s cubic-bezier(0.16, 1, 0.3, 1)',
  },
};