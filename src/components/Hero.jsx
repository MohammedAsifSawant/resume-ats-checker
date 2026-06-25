// Hero section component
export default function Hero() {
  return (
    <section className="hero">
      <div className="container">
        <div className="hero-eyebrow">
          ✨ Smart Resume Intelligence
        </div>
        <h1 className="hero-title">
          Supercharge Your Resume<br />
          with <span className="gradient-text">ATS Analysis</span>
        </h1>
        <p className="hero-description">
          Upload your PDF resume and get an instant ATS compatibility score,
          skill detection, and actionable suggestions to land more interviews.
        </p>
        <div className="hero-stats">
          <div className="stat-item">
            <span className="stat-value">100</span>
            <span className="stat-label">Max ATS Score</span>
          </div>
          <div className="stat-item">
            <span className="stat-value">12</span>
            <span className="stat-label">Skills Tracked</span>
          </div>
          <div className="stat-item">
            <span className="stat-value">5</span>
            <span className="stat-label">Score Criteria</span>
          </div>
          <div className="stat-item">
            <span className="stat-value">Free</span>
            <span className="stat-label">Always</span>
          </div>
        </div>
      </div>
    </section>
  );
}
