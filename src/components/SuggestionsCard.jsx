/**
 * SuggestionsCard – Actionable improvement suggestions
 */
export default function SuggestionsCard({ suggestions }) {
  return (
    <div className="suggestions-card">
      <div className="suggestions-card-header">
        <span className="skill-card-icon">💡</span>
        <h3 className="skill-card-title" style={{ fontSize: '18px' }}>
          Improvement Suggestions
        </h3>
        <span
          className="skill-card-count"
          style={{
            marginLeft: 'auto',
            background: 'rgba(99,130,255,0.12)',
            color: '#6382ff',
          }}
        >
          {suggestions.length} tips
        </span>
      </div>

      <div className="suggestions-list">
        {suggestions.map((s, i) => (
          <div key={i} className={`suggestion-item type-${s.type}`}>
            <span className="suggestion-icon">{s.icon}</span>
            <div className="suggestion-content">
              <div className="suggestion-title">{s.title}</div>
              <div className="suggestion-desc">{s.desc}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
