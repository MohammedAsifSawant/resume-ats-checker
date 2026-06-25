/**
 * Footer – Author info + Digital Heroes CTA
 */
export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-inner">
          {/* Digital Heroes Button */}
          <div className="dh-btn-wrap">
            <a
              href="https://digitalheroesco.com"
              target="_blank"
              rel="noopener noreferrer"
              className="dh-btn"
              id="digital-heroes-btn"
            >
              <span className="dh-btn-icon">🚀</span>
              Built for Digital Heroes
              <span className="dh-btn-badge">↗ Visit</span>
            </a>
          </div>

          <div className="footer-divider" />

          {/* Author info */}
          <div className="footer-brand">
            <span className="footer-name">Mohammed Asif Sawant</span>
            <a
              href="mailto:mohammedasifsawant93@gmail.com"
              className="footer-email"
              id="footer-email"
            >
              mohammedasifsawant93@gmail.com
            </a>
          </div>

          <p className="footer-copy">
            Built with ❤️ using <span>React + Vite</span> &nbsp;·&nbsp;
            &copy; {new Date().getFullYear()} Resume ATS Checker
          </p>
        </div>
      </div>
    </footer>
  );
}
