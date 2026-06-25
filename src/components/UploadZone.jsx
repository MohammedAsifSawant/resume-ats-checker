import { useRef, useState } from 'react';

/**
 * UploadZone – Drag & Drop + Click to upload PDF
 * Props:
 *   onFileSelect(file) – called with the selected File
 *   isAnalyzing – bool, disables interactions while analyzing
 *   selectedFile – currently selected File or null
 *   error – error string or null
 */
export default function UploadZone({ onFileSelect, isAnalyzing, selectedFile, error }) {
  const inputRef = useRef(null);
  const [dragOver, setDragOver] = useState(false);

  const handleDrop = (e) => {
    e.preventDefault();
    setDragOver(false);
    const file = e.dataTransfer.files?.[0];
    if (file && file.type === 'application/pdf') {
      onFileSelect(file);
    }
  };

  const handleChange = (e) => {
    const file = e.target.files?.[0];
    if (file) onFileSelect(file);
    // Reset input so same file can be re-selected
    e.target.value = '';
  };

  const formatFileSize = (bytes) => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  };

  return (
    <section className="upload-section">
      {/* Drop Zone */}
      <div
        className={`upload-zone${dragOver ? ' drag-over' : ''}`}
        onClick={() => !isAnalyzing && inputRef.current?.click()}
        onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
        onDragLeave={() => setDragOver(false)}
        onDrop={handleDrop}
        role="button"
        tabIndex={0}
        aria-label="Upload PDF resume"
        onKeyDown={(e) => e.key === 'Enter' && inputRef.current?.click()}
      >
        <div className="upload-icon-wrap">
          {dragOver ? '📂' : '📎'}
        </div>
        <h2 className="upload-title">
          {dragOver ? 'Drop your PDF here!' : 'Upload Your Resume'}
        </h2>
        <p className="upload-subtitle">
          Drag &amp; drop your PDF here, or{' '}
          <span className="upload-link">click to browse</span>
        </p>
        <span className="upload-meta">
          📄 PDF only &nbsp;·&nbsp; Max 10 MB
        </span>

        <input
          ref={inputRef}
          type="file"
          accept="application/pdf"
          className="hidden-input"
          onChange={handleChange}
          id="pdf-upload"
          aria-hidden="true"
        />
      </div>

      {/* Selected File Banner */}
      {selectedFile && (
        <div className="file-selected-banner">
          <span className="file-icon">📄</span>
          <div className="file-info">
            <div className="file-name">{selectedFile.name}</div>
            <div className="file-size">{formatFileSize(selectedFile.size)}</div>
          </div>
          <span style={{ color: '#10b981', fontSize: '22px' }}>✓</span>
        </div>
      )}

      {/* Error Banner */}
      {error && (
        <div className="error-banner">
          <span className="error-icon">🚨</span>
          <p className="error-text">{error}</p>
        </div>
      )}
    </section>
  );
}
