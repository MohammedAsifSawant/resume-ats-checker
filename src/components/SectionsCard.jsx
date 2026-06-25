/**
 * SectionsCard – Shows which resume sections were detected
 */
export default function SectionsCard({ sections }) {
  const items = [
    { key: 'education', label: 'Education', icon: '🎓' },
    { key: 'projects', label: 'Projects', icon: '🚀' },
    { key: 'experience', label: 'Experience', icon: '💼' },
  ];

  return (
    <div className="sections-card">
      <div className="skill-card-header" style={{ marginBottom: 0 }}>
        <span className="skill-card-icon">🔍</span>
        <h3 className="skill-card-title">Resume Section Detection</h3>
      </div>

      <div className="sections-grid">
        {items.map(({ key, label, icon }) => (
          <div
            key={key}
            className={`section-indicator ${sections[key] ? 'found' : 'missing'}`}
          >
            <span className="section-check">{sections[key] ? '✅' : '❌'}</span>
            <span>{icon} {label}</span>
          </div>
        ))}

        {/* Word count verdict */}
        <div className={`section-indicator ${sections._wordOk ? 'found' : 'missing'}`}>
          <span className="section-check">{sections._wordOk ? '✅' : '❌'}</span>
          <span>📝 Word Count</span>
        </div>

        {/* Skills count verdict */}
        <div className={`section-indicator ${sections._skillsOk ? 'found' : 'missing'}`}>
          <span className="section-check">{sections._skillsOk ? '✅' : '❌'}</span>
          <span>🛠️ 5+ Skills</span>
        </div>
      </div>
    </div>
  );
}
