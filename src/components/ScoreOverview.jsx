import { useEffect, useRef, useState } from 'react';
import { getScoreGrade } from '../utils/atsAnalyzer';

/**
 * Animated circular score ring
 */
function ScoreRing({ score }) {
  const grade = getScoreGrade(score);
  const radius = 60;
  const circumference = 2 * Math.PI * radius;
  const [displayed, setDisplayed] = useState(0);

  useEffect(() => {
    // Animate number counting up
    let start = 0;
    const step = score / 40;
    const interval = setInterval(() => {
      start += step;
      if (start >= score) {
        setDisplayed(score);
        clearInterval(interval);
      } else {
        setDisplayed(Math.floor(start));
      }
    }, 25);
    return () => clearInterval(interval);
  }, [score]);

  const offset = circumference - (score / 100) * circumference;

  const scoreColor =
    score >= 80 ? '#10b981' :
    score >= 60 ? '#6382ff' :
    score >= 40 ? '#f59e0b' : '#ef4444';

  return (
    <div className="score-ring-container">
      <div className="score-ring">
        <svg viewBox="0 0 140 140">
          <defs>
            <linearGradient id="scoreGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#6382ff" />
              <stop offset="50%" stopColor="#a855f7" />
              <stop offset="100%" stopColor="#22d3ee" />
            </linearGradient>
          </defs>
          <circle
            className="score-ring-bg"
            cx="70" cy="70" r={radius}
          />
          <circle
            className="score-ring-fill"
            cx="70" cy="70" r={radius}
            stroke={score >= 80 ? 'url(#scoreGrad)' : scoreColor}
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            style={{ transform: 'rotate(-90deg)', transformOrigin: '70px 70px' }}
          />
        </svg>
        <div className="score-ring-text">
          <span className="score-number" style={{ color: scoreColor }}>{displayed}</span>
          <span className="score-label-small">/ 100</span>
        </div>
      </div>
      <span className={`score-grade-label ${grade.cls}`}>{grade.label}</span>
    </div>
  );
}

/**
 * Score Overview Card – Ring + Breakdown
 */
export default function ScoreOverview({ scoreData }) {
  const { total, breakdown, wordCount } = scoreData;

  const breakdownItems = [
    { key: 'wordCount', icon: '📝' },
    { key: 'skills', icon: '🛠️' },
    { key: 'education', icon: '🎓' },
    { key: 'projects', icon: '🚀' },
    { key: 'experience', icon: '💼' },
  ];

  return (
    <div className="score-overview">
      <ScoreRing score={total} />

      <div className="score-details">
        <h2 className="score-overview-title">ATS Compatibility Score</h2>
        <p className="score-overview-sub">
          Your resume scored <strong style={{ color: '#f1f5f9' }}>{total}/100</strong> on our ATS compatibility analysis.
          {total < 100 && " Here's the breakdown of each scoring criterion:"}
        </p>

        <div className="score-breakdown">
          {breakdownItems.map(({ key, icon }) => {
            const item = breakdown[key];
            return (
              <div key={key} className="breakdown-item">
                <span className="breakdown-icon">{icon}</span>
                <span className="breakdown-label">{item.label}</span>
                <span className={`breakdown-points ${item.earned ? 'earned' : 'missed'}`}>
                  {item.earned ? `+${item.points}` : '0'} pts
                </span>
              </div>
            );
          })}
        </div>

        {/* Score progress bar */}
        <div className="progress-bar-wrap" style={{ marginTop: '20px' }}>
          <div className="progress-bar-fill" style={{ width: `${total}%` }} />
        </div>
      </div>
    </div>
  );
}
