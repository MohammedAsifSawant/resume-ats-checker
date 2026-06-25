/**
 * Stats cards: word count, character count, skills detected, pages
 */
export default function StatsGrid({ wordCount, charCount, skillsCount, missingCount }) {
  const stats = [
    {
      icon: '📝',
      value: wordCount.toLocaleString(),
      label: 'Words',
      sub: wordCount >= 300 && wordCount <= 800 ? '✓ Optimal' : wordCount < 300 ? '↑ Too Short' : '↓ Too Long',
      subColor: wordCount >= 300 && wordCount <= 800 ? '#10b981' : '#f59e0b',
    },
    {
      icon: '🔤',
      value: charCount.toLocaleString(),
      label: 'Characters',
      sub: 'Excluding spaces',
      subColor: '#64748b',
    },
    {
      icon: '🛠️',
      value: skillsCount,
      label: 'Skills Found',
      sub: skillsCount >= 5 ? '✓ Meets threshold' : `Need ${5 - skillsCount} more`,
      subColor: skillsCount >= 5 ? '#10b981' : '#ef4444',
    },
    {
      icon: '❌',
      value: missingCount,
      label: 'Missing Skills',
      sub: missingCount === 0 ? '✓ All skills present' : 'Add to improve score',
      subColor: missingCount === 0 ? '#10b981' : '#f59e0b',
    },
  ];

  return (
    <div className="stats-grid">
      {stats.map((s, i) => (
        <div key={i} className="stat-card">
          <span className="stat-card-icon">{s.icon}</span>
          <span className="stat-card-value">{s.value}</span>
          <span className="stat-card-label">{s.label}</span>
          <span style={{ fontSize: '12px', color: s.subColor, fontWeight: 500, marginTop: '-4px' }}>
            {s.sub}
          </span>
        </div>
      ))}
    </div>
  );
}
