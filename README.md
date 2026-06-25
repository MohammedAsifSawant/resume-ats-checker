# Resume Analyzer & ATS Checker

A modern, fully free Resume Analyzer and ATS (Applicant Tracking System) Checker built with **React + Vite**.

## 🔗 Live Demo
> Deployed on Vercel — [Your Vercel URL here]

## ✨ Features

- 📄 **Upload PDF Resume** — Drag & drop or click to browse
- 🔍 **Text Extraction** — Powered by `pdfjs-dist`
- 📊 **Word & Character Count** — Instant statistics
- 🛠️ **Skill Detection** — Java, Python, HTML, CSS, JavaScript, SQL, AWS, React, Node.js, Git, PHP, MySQL
- 🎯 **ATS Score (0–100)** — Based on 5 weighted criteria
- 💡 **Improvement Suggestions** — Actionable tips to improve ATS compatibility
- 📱 **Fully Responsive** — Works on all screen sizes

## 🎯 ATS Scoring Criteria

| Criterion | Points |
|-----------|--------|
| Word count between 300–800 | 20 pts |
| At least 5 skills detected | 20 pts |
| Education section present | 20 pts |
| Projects section present | 20 pts |
| Experience section present | 20 pts |

## 🚀 Tech Stack

- **React 18** + **Vite**
- **pdfjs-dist** — PDF text extraction
- **Vanilla CSS** — Custom dark mode design system

## 🛠️ Run Locally

```bash
# Clone the repo
git clone https://github.com/YOUR_USERNAME/resume-ats-checker.git
cd resume-ats-checker

# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build
```

## 🏗️ Project Structure

```
src/
├── App.jsx
├── index.css
├── components/
│   ├── Header.jsx
│   ├── Hero.jsx
│   ├── UploadZone.jsx
│   ├── ScoreOverview.jsx
│   ├── StatsGrid.jsx
│   ├── SkillsPanel.jsx
│   ├── SectionsCard.jsx
│   ├── SuggestionsCard.jsx
│   └── Footer.jsx
└── utils/
    ├── pdfExtractor.js
    └── atsAnalyzer.js
```

## 👤 Author

**Mohammed Asif Sawant**  
mohammedasifsawant93@gmail.com

---

Built with ❤️ for [Digital Heroes](https://digitalheroesco.com)
