/**
 * SkillsPanel – Shows detected and missing skills as tags
 */
export default function SkillsPanel({ detectedSkills, missingSkills }) {
  return (
    <div className="skills-grid">
      {/* Detected Skills */}
      <div className="skill-card">
        <div className="skill-card-header">
          <span className="skill-card-icon">✅</span>
          <h3 className="skill-card-title">Detected Skills</h3>
          <span className="skill-card-count detected">{detectedSkills.length} found</span>
        </div>
        <div className="skill-tags">
          {detectedSkills.length > 0 ? (
            detectedSkills.map((skill) => (
              <span key={skill} className="skill-tag found">
                <span className="tag-dot found" />
                {skill}
              </span>
            ))
          ) : (
            <p className="no-skills">No skills detected. Add technical skills to your resume.</p>
          )}
        </div>
      </div>

      {/* Missing Skills */}
      <div className="skill-card">
        <div className="skill-card-header">
          <span className="skill-card-icon">⚠️</span>
          <h3 className="skill-card-title">Missing Skills</h3>
          <span className="skill-card-count missing">{missingSkills.length} missing</span>
        </div>
        <div className="skill-tags">
          {missingSkills.length > 0 ? (
            missingSkills.map((skill) => (
              <span key={skill} className="skill-tag missing">
                <span className="tag-dot missing" />
                {skill}
              </span>
            ))
          ) : (
            <p className="no-skills" style={{ color: '#10b981', fontStyle: 'normal' }}>
              🎉 All tracked skills are present in your resume!
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
