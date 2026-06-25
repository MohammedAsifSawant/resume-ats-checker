// Header Component
export default function Header() {
  return (
    <header className="header">
      <div className="container">
        <div className="header-inner">
          <a href="/" className="logo">
            <div className="logo-icon">📄</div>
            <div className="logo-text">
              <span className="logo-title">ResumeATS</span>
              <span className="logo-sub">Analyzer & Checker</span>
            </div>
          </a>
          <div className="hero-badge">
            <span className="badge-dot" />
            AI-Powered Analysis
          </div>
        </div>
      </div>
    </header>
  );
}
