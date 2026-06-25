import { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import UploadZone from './components/UploadZone';
import ScoreOverview from './components/ScoreOverview';
import StatsGrid from './components/StatsGrid';
import SkillsPanel from './components/SkillsPanel';
import SectionsCard from './components/SectionsCard';
import SuggestionsCard from './components/SuggestionsCard';
import Footer from './components/Footer';
import { extractTextFromPDF } from './utils/pdfExtractor';
import {
  detectSkills,
  getMissingSkills,
  detectSections,
  countWords,
  countCharacters,
  calculateATSScore,
  generateSuggestions,
} from './utils/atsAnalyzer';

// Loading overlay while extracting/analyzing
function LoadingOverlay() {
  return (
    <div className="loading-overlay">
      <div className="loading-ring">
        <svg viewBox="0 0 80 80">
          <defs>
            <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#6382ff" />
              <stop offset="50%" stopColor="#a855f7" />
              <stop offset="100%" stopColor="#22d3ee" />
            </linearGradient>
          </defs>
          <circle className="bg-circle" cx="40" cy="40" r="34" />
          <circle className="progress-circle" cx="40" cy="40" r="34" />
        </svg>
      </div>
      <p className="loading-text">Analyzing your resume…</p>
      <p className="loading-sub">Extracting text · Detecting skills · Calculating ATS score</p>
    </div>
  );
}

export default function App() {
  const [selectedFile, setSelectedFile] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [error, setError] = useState(null);
  const [results, setResults] = useState(null);

  const handleFileSelect = (file) => {
    setSelectedFile(file);
    setError(null);
    setResults(null);
  };

  const handleAnalyze = async () => {
    if (!selectedFile) return;

    setIsAnalyzing(true);
    setError(null);
    setResults(null);

    try {
      // 1. Extract text from PDF
      const text = await extractTextFromPDF(selectedFile);

      if (!text || text.trim().length === 0) {
        throw new Error(
          'Could not extract text from this PDF. The file may be image-based or password-protected. Please try a text-based PDF.'
        );
      }

      // 2. Run analysis
      const detectedSkills = detectSkills(text);
      const missingSkills = getMissingSkills(detectedSkills);
      const sections = detectSections(text);
      const wordCount = countWords(text);
      const charCount = countCharacters(text);
      const scoreData = calculateATSScore(text, detectedSkills, sections);
      const suggestions = generateSuggestions(wordCount, detectedSkills, missingSkills, sections, scoreData.total);

      // Augment sections with derived flags for SectionsCard
      const sectionsWithFlags = {
        ...sections,
        _wordOk: wordCount >= 300 && wordCount <= 800,
        _skillsOk: detectedSkills.length >= 5,
      };

      setResults({
        text,
        detectedSkills,
        missingSkills,
        sections: sectionsWithFlags,
        wordCount,
        charCount,
        scoreData,
        suggestions,
      });
    } catch (err) {
      console.error('Analysis error:', err);
      setError(err.message || 'An error occurred while analyzing the PDF. Please try again.');
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleReset = () => {
    setSelectedFile(null);
    setResults(null);
    setError(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="app-wrapper">
      <Header />

      <main>
        {/* Hero – only show when no results */}
        {!results && <Hero />}

        <div className="container">
          {/* Upload section – always visible unless analyzing */}
          {!results && (
            <>
              <UploadZone
                onFileSelect={handleFileSelect}
                isAnalyzing={isAnalyzing}
                selectedFile={selectedFile}
                error={error}
              />

              {/* Analyze button */}
              <div style={{ display: 'flex', justifyContent: 'center' }}>
                <button
                  className="analyze-btn"
                  onClick={handleAnalyze}
                  disabled={!selectedFile || isAnalyzing}
                  id="analyze-btn"
                >
                  {isAnalyzing ? (
                    <>
                      <span className="btn-spinner" />
                      Analyzing…
                    </>
                  ) : (
                    <>
                      ⚡ Analyze My Resume
                    </>
                  )}
                </button>
              </div>

              {/* Loading overlay */}
              {isAnalyzing && <LoadingOverlay />}
            </>
          )}

          {/* Results */}
          {results && (
            <div className="results-section">
              <div className="results-header">
                <h2 className="results-title">📊 Analysis Results</h2>
                <button className="reset-btn" onClick={handleReset} id="reset-btn">
                  ↩ Analyze Another
                </button>
              </div>

              {/* Score */}
              <ScoreOverview scoreData={results.scoreData} />

              {/* Stats */}
              <StatsGrid
                wordCount={results.wordCount}
                charCount={results.charCount}
                skillsCount={results.detectedSkills.length}
                missingCount={results.missingSkills.length}
              />

              {/* Skills */}
              <SkillsPanel
                detectedSkills={results.detectedSkills}
                missingSkills={results.missingSkills}
              />

              {/* Sections */}
              <SectionsCard sections={results.sections} />

              {/* Suggestions */}
              <SuggestionsCard suggestions={results.suggestions} />
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
