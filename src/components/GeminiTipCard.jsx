import React from 'react';

function TipCard({ label, value, theme }) {
  return (
    <div
      className="tip-card"
      style={{
        ...styles.tipItem,
        backgroundColor: theme?.buttonBg || 'transparent',
        borderColor: theme?.border || '#262626',
        '--hover-bg': theme?.buttonBg ? 'rgba(255, 255, 255, 0.03)' : '#262626',
      }}
    >
      <span
        style={{
          ...styles.tipLabel,
          color: theme?.textMuted || '#737373',
        }}
      >
        {label}
      </span>

      <span
        style={{
          ...styles.tipValue,
          color: theme?.text || '#ececec',
        }}
      >
        {value || 'No information available.'}
      </span>
    </div>
  );
}

function ActivityTag({ tag, theme }) {
  return (
    <span
      className="activity-tag"
      style={{
        ...styles.tag,
        color: theme?.textMuted || '#737373',
        borderColor: theme?.border || '#262626',
        backgroundColor: theme?.buttonBg || 'transparent',
      }}
    >
      {tag}
    </span>
  );
}

export default function GeminiTipCard({ aiTip, loading, theme }) {
  if (loading) {
    return (
      <div style={styles.container}>
        <div style={styles.loadingContainer}>
          <div style={styles.spinner} />
          <span
            style={{
              color: theme?.textMuted || '#737373',
              fontSize: '0.875rem',
              fontWeight: '500',
            }}
          >
            Generating AI weather insights...
          </span>
        </div>

        <style>{`
          @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
          @keyframes fadeInCard {
            from { opacity: 0; transform: translateY(10px); }
            to { opacity: 1; transform: translateY(0); }
          }
        `}</style>
      </div>
    );
  }

  if (!aiTip) return null;

  const activities = Array.isArray(aiTip.activities) ? aiTip.activities : [];

  return (
    <div style={styles.container}>
      {/* Header */}
      <div style={styles.header}>
        <div style={styles.brandTitleContainer}>
          <svg
            style={styles.aiIcon}
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M12 2v4m0 12v4M2 12h4m12 0h4m-3.17-6.83l-2.83 2.83m-8 8l-2.83 2.83m0-13.66l2.83 2.83m8 8l2.83 2.83" />
          </svg>

          <h3
            style={{
              ...styles.title,
              color: theme?.text || '#ececec',
            }}
          >
            Gemini AI Tip
          </h3>
        </div>

        <span style={styles.badge}>
          AI Powered
        </span>
      </div>

      {/* Summary */}
      <div
        style={{
          ...styles.summaryBox,
          backgroundColor: theme?.buttonBg || '#212121',
          borderColor: theme?.border || '#262626',
        }}
      >
        <p
          style={{
            ...styles.summary,
            color: theme?.text || '#ececec',
          }}
        >
          "{aiTip.summary || 'Weather insights are available.'}"
        </p>
      </div>

      {/* Outfit + Health */}
      <div className="gemini-tips-grid" style={styles.tipsGrid}>
        <TipCard
          label="👕 Outfit"
          value={aiTip.outfit}
          theme={theme}
        />

        <TipCard
          label="⚠️ Health Alert"
          value={aiTip.healthAlert}
          theme={theme}
        />
      </div>

      {/* Activities */}
      {activities.length > 0 && (
        <div
          style={{
            ...styles.activitiesBox,
            borderColor: theme?.border || '#262626',
            backgroundColor: theme?.buttonBg || 'transparent',
          }}
        >
          <div style={styles.activitiesHeader}>
            <span
              style={{
                ...styles.tipLabel,
                color: theme?.textMuted || '#737373',
              }}
            >
              🎯 Recommended Activities
            </span>

            <span
              style={{
                ...styles.activityCount,
                color: theme?.textMuted || '#737373',
              }}
            >
              {activities.length}
            </span>
          </div>

          <div
            className="gemini-activities-tags"
            style={{
              ...styles.activitiesTags,
              gridTemplateColumns:
                activities.length === 1
                  ? '1fr'
                  : `repeat(${Math.min(activities.length, 3)}, minmax(0, 1fr))`,
            }}
          >
            {activities.map((act, index) => (
              <ActivityTag
                key={index}
                tag={act}
                theme={theme}
              />
            ))}
          </div>
        </div>
      )}

      {/* Styles & CSS Pseudo-Classes */}
      <style>{`
        @keyframes fadeInCard {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
        .tip-card {
          transition: transform 0.2s ease, border-color 0.2s ease;
        }
        .tip-card:hover {
          transform: translateY(-2px);
          border-color: #0ea5e9 !important;
        }
        .activity-tag {
          cursor: default;
          transition: transform 0.15s ease, background-color 0.15s ease;
        }
        .activity-tag:hover {
          transform: translateY(-1px);
          background-color: rgba(14, 165, 233, 0.08) !important;
          border-color: #0ea5e9 !important;
        }
        @media (max-width: 600px) {
          .gemini-tips-grid {
            grid-template-columns: 1fr !important;
          }
          .gemini-activities-tags {
            grid-template-columns: 1fr !important;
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
    gap: '0.85rem',
    animation: 'fadeInCard 0.4s ease forwards',
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    minHeight: '26px',
    padding: '0 0.5rem',
  },
  brandTitleContainer: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
    minWidth: 0,
  },
  aiIcon: {
    width: '16px',
    height: '16px',
    color: '#0ea5e9',
    flexShrink: 0,
  },
  title: {
    fontSize: '1rem',
    fontWeight: '600',
    margin: 0,
    letterSpacing: '-0.01em',
    whiteSpace: 'nowrap',
  },
  badge: {
    fontSize: '0.65rem',
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: '0.05em',
    backgroundColor: 'rgba(14, 165, 233, 0.1)',
    color: '#0ea5e9',
    padding: '0.2rem 0.55rem',
    borderRadius: '20px',
    whiteSpace: 'nowrap',
    flexShrink: 0,
  },
  summaryBox: {
    width: '100%',
    boxSizing: 'border-box',
    display: 'flex',
    alignItems: 'center',
    minHeight: '58px',
    padding: '0.8rem 1rem',
    borderRadius: '8px',
    border: '1px solid transparent',
  },
  summary: {
    width: '100%',
    fontSize: '0.875rem',
    fontStyle: 'italic',
    lineHeight: 1.5,
    margin: 0,
    textAlign: 'left',
  },
  tipsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
    alignItems: 'stretch',
    gap: '0.75rem',
    width: '100%',
  },
  tipItem: {
    display: 'flex',
    flexDirection: 'column',
    height: '100%',
    minHeight: '110px',
    boxSizing: 'border-box',
    padding: '0.85rem',
    borderRadius: '8px',
    border: '1px solid transparent',
    justifyContent: 'space-between',
  },
  tipLabel: {
    display: 'flex',
    alignItems: 'center',
    minHeight: '18px',
    fontSize: '0.68rem',
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: '0.05em',
    lineHeight: 1.2,
  },
  tipValue: {
    display: 'flex',
    alignItems: 'flex-start',
    flex: 1,
    width: '100%',
    marginTop: '0.6rem',
    fontSize: '0.85rem',
    fontWeight: '500',
    lineHeight: 1.5,
    overflowWrap: 'break-word',
  },
  activitiesBox: {
    width: '100%',
    boxSizing: 'border-box',
    padding: '0.8rem',
    borderRadius: '8px',
    border: '1px solid transparent',
  },
  activitiesHeader: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    minHeight: '18px',
  },
  activityCount: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    minWidth: '20px',
    height: '20px',
    padding: '0 0.35rem',
    borderRadius: '10px',
    fontSize: '0.65rem',
    fontWeight: '600',
    backgroundColor: 'rgba(115, 115, 115, 0.1)',
  },
  activitiesTags: {
    display: 'grid',
    width: '100%',
    gap: '0.5rem',
    marginTop: '0.65rem',
    alignItems: 'stretch',
  },
  tag: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: '38px',
    boxSizing: 'border-box',
    padding: '0.4rem 0.6rem',
    borderRadius: '6px',
    border: '1px solid transparent',
    fontSize: '0.78rem',
    fontWeight: '500',
    lineHeight: 1.3,
    textAlign: 'center',
    whiteSpace: 'normal',
    overflowWrap: 'break-word',
  },
  loadingContainer: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '0.75rem',
    padding: '1.5rem 0',
  },
  spinner: {
    width: '18px',
    height: '18px',
    border: '2px solid #262626',
    borderTop: '2px solid #0ea5e9',
    borderRadius: '50%',
    animation: 'spin 0.8s linear infinite',
  },
};