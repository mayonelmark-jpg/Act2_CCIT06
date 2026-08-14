import React from 'react';
import { Bookmark, Trash2, X, MapPin } from 'lucide-react';

function FavoriteItem({ fav, onSelectCity, onRemoveFavorite, theme }) {
  return (
    <button
      type="button"
      className="favorite-item"
      style={{
        ...styles.favoriteItem,
        '--hover-bg': theme?.buttonBg || '#212121',
      }}
      onClick={() => {
        onSelectCity(fav.city || fav);
      }}
    >
      <div style={styles.itemTextContainer}>
        <div style={{ ...styles.cityName, color: theme?.text || '#ececec' }}>
          {typeof fav === 'string' ? fav : `${fav.city} ${fav.country ? `(${fav.country})` : ''}`}
        </div>
        <div style={{ ...styles.citySub, color: theme?.textMuted || '#737373' }}>
          Click to inspect weather
        </div>
      </div>

      <span
        role="button"
        tabIndex={0}
        style={styles.trashBtn}
        onClick={(e) => {
          e.stopPropagation();
          onRemoveFavorite(fav._id || fav.city || fav);
        }}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.stopPropagation();
            onRemoveFavorite(fav._id || fav.city || fav);
          }
        }}
        title="Remove from favorites"
      >
        <Trash2 size={15} />
      </span>
    </button>
  );
}

export default function FavoritesDrawer({ favorites = [], isOpen, onClose, onSelectCity, onRemoveFavorite, theme }) {
  if (!isOpen) return null;

  return (
    <div
      style={{
        ...styles.overlay,
        backgroundColor: 'rgba(0, 0, 0, 0.6)',
      }}
      onClick={onClose}
    >
      <div
        style={{
          ...styles.drawerContainer,
          backgroundColor: theme?.cardBg || '#171717',
          color: theme?.text || '#ececec',
          borderLeftColor: theme?.border || '#262626',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <div style={styles.header}>
          <h3 style={{ ...styles.title, color: theme?.text || '#ececec' }}>
            <Bookmark size={18} style={{ color: '#0ea5e9' }} />
            Favorite Cities ({favorites.length})
          </h3>
          <button 
            type="button" 
            style={{ ...styles.closeBtn, color: theme?.textMuted || '#737373' }} 
            onClick={onClose}
          >
            <X size={18} />
          </button>
        </div>

        {favorites.length === 0 ? (
          <div style={{ ...styles.emptyState, color: theme?.textMuted || '#737373' }}>
            <MapPin size={36} style={{ margin: '0 auto 0.75rem', opacity: 0.4 }} />
            <p style={{ margin: 0, fontWeight: '500' }}>No favorite cities saved yet.</p>
            <p style={{ fontSize: '0.8rem', marginTop: '0.35rem' }}>
              Click the bookmark icon on any city weather card to save it here!
            </p>
          </div>
        ) : (
          <div style={styles.listContainer}>
            {favorites.map((fav, index) => (
              <FavoriteItem
                key={fav._id || fav.city || index}
                fav={fav}
                onSelectCity={(city) => {
                  onSelectCity(city);
                  onClose();
                }}
                onRemoveFavorite={onRemoveFavorite}
                theme={theme}
              />
            ))}
          </div>
        )}
      </div>

      {/* Embedded Animation and CSS Pseudo-classes */}
      <style>{`
        @keyframes fadeInOverlay {
          from { opacity: 0; backdrop-filter: blur(0px); }
          to { opacity: 1; backdrop-filter: blur(8px); }
        }
        @keyframes slideInDrawer {
          from { transform: translateX(100%); }
          to { transform: translateX(0); }
        }
        .favorite-item {
          all: unset;
          box-sizing: border-box;
          width: 100%;
          border-radius: 6px;
          border: 1px solid transparent;
          padding: 0.5rem 0.6rem;
          display: flex;
          justify-content: space-between;
          align-items: center;
          cursor: pointer;
          transition: background-color 0.15s ease;
        }
        .favorite-item:hover {
          background-color: var(--hover-bg, #212121);
        }
        .favorite-item:active {
          transform: scale(0.98);
        }
      `}</style>
    </div>
  );
}

const styles = {
  overlay: {
    position: 'fixed',
    inset: 0,
    zIndex: 1000,
    display: 'flex',
    justifyContent: 'flex-end',
    animation: 'fadeInOverlay 0.3s ease forwards',
  },
  drawerContainer: {
    width: '100%',
    maxWidth: '320px',
    height: '100%',
    padding: '1.25rem 0.75rem',
    display: 'flex',
    flexDirection: 'column',
    boxShadow: '-10px 0 30px rgba(0,0,0,0.15)',
    borderLeft: '1px solid',
    boxSizing: 'border-box',
    animation: 'slideInDrawer 0.3s cubic-bezier(0.16, 1, 0.3, 1) forwards',
    transition: 'background-color 0.3s ease, border-color 0.3s ease, color 0.3s ease',
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '1rem',
    padding: '0 0.5rem',
  },
  title: {
    fontSize: '1rem',
    fontWeight: '600',
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
    margin: 0,
    letterSpacing: '-0.01em',
  },
  closeBtn: {
    background: 'transparent',
    border: 'none',
    cursor: 'pointer',
    padding: '4px',
    borderRadius: '6px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    transition: 'background-color 0.2s ease',
  },
  emptyState: {
    textAlign: 'center',
    marginTop: '4rem',
    padding: '0 1rem',
  },
  listContainer: {
    display: 'flex',
    flexDirection: 'column',
    gap: '2px',
    overflowY: 'auto',
    flex: 1,
    scrollbarWidth: 'thin',
  },
  favoriteItem: {
    // Layout baseline handled by CSS class for pseudo-states
  },
  itemTextContainer: {
    textAlign: 'left',
  },
  cityName: {
    fontWeight: '500',
    fontSize: '0.875rem',
  },
  citySub: {
    fontSize: '0.72rem',
    marginTop: '0.1rem',
  },
  trashBtn: {
    background: 'transparent',
    border: 'none',
    cursor: 'pointer',
    color: '#737373',
    padding: '4px',
    borderRadius: '4px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    transition: 'color 0.2s ease, background-color 0.2s ease',
  },
};