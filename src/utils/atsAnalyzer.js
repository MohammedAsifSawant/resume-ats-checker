// ATS Analysis Engine

/** All skills to detect */
export const ALL_SKILLS = [
  'Java', 'Python', 'HTML', 'CSS', 'JavaScript',
  'SQL', 'AWS', 'React', 'Node.js', 'Git', 'PHP', 'MySQL',
];

/** Section keywords for detection */
const SECTION_KEYWORDS = {
  education: [
    'education', 'academic', 'degree', 'university', 'college',
    'bachelor', 'master', 'b.tech', 'b.e.', 'm.tech', 'diploma',
    'school', 'certification', 'graduate',
  ],
  projects: [
    'project', 'projects', 'portfolio', 'built', 'developed', 'created',
    'implemented', 'application', 'system', 'software', 'webapp',
  ],
  experience: [
    'experience', 'employment', 'work history', 'internship', 'intern',
    'job', 'position', 'role', 'company', 'organization', 'worked at',
    'professional experience',
  ],
};

/**
 * Detects which skills are present in the resume text
 */
export function detectSkills(text) {
  const lower = text.toLowerCase();
  return ALL_SKILLS.filter((skill) => {
    // Case-insensitive, word-boundary aware matching
    const pattern = new RegExp(
      `\\b${skill.replace('.', '\\.').replace('+', '\\+')}\\b`,
      'i'
    );
    return pattern.test(text);
  });
}

/**
 * Gets missing skills given detected skills
 */
export function getMissingSkills(detectedSkills) {
  return ALL_SKILLS.filter((s) => !detectedSkills.includes(s));
}

/**
 * Checks if resume has specific sections
 */
export function detectSections(text) {
  const lower = text.toLowerCase();
  return {
    education: SECTION_KEYWORDS.education.some((kw) => lower.includes(kw)),
    projects: SECTION_KEYWORDS.projects.some((kw) => lower.includes(kw)),
    experience: SECTION_KEYWORDS.experience.some((kw) => lower.includes(kw)),
  };
}

/**
 * Counts words in text
 */
export function countWords(text) {
  return text
    .trim()
    .split(/\s+/)
    .filter((w) => w.length > 0).length;
}

/**
 * Counts characters in text (excluding whitespace)
 */
export function countCharacters(text) {
  return text.replace(/\s/g, '').length;
}

/**
 * Calculates ATS score breakdown and total
 * Max score: 100 (5 criteria x 20 points each)
 */
export function calculateATSScore(text, detectedSkills, sections) {
  const wordCount = countWords(text);

  const breakdown = {
    wordCount: {
      label: 'Word Count (300–800)',
      points: wordCount >= 300 && wordCount <= 800 ? 20 : 0,
      max: 20,
      earned: wordCount >= 300 && wordCount <= 800,
    },
    skills: {
      label: 'At Least 5 Skills Detected',
      points: detectedSkills.length >= 5 ? 20 : 0,
      max: 20,
      earned: detectedSkills.length >= 5,
    },
    education: {
      label: 'Education Section',
      points: sections.education ? 20 : 0,
      max: 20,
      earned: sections.education,
    },
    projects: {
      label: 'Projects Section',
      points: sections.projects ? 20 : 0,
      max: 20,
      earned: sections.projects,
    },
    experience: {
      label: 'Experience Section',
      points: sections.experience ? 20 : 0,
      max: 20,
      earned: sections.experience,
    },
  };

  const total = Object.values(breakdown).reduce((sum, b) => sum + b.points, 0);

  return { total, breakdown, wordCount };
}

/**
 * Generates improvement suggestions based on analysis
 */
export function generateSuggestions(wordCount, detectedSkills, missingSkills, sections, score) {
  const suggestions = [];

  // Score overall
  if (score >= 80) {
    suggestions.push({
      type: 'success',
      icon: '🏆',
      title: 'Excellent ATS Score!',
      desc: 'Your resume is well-optimized for Applicant Tracking Systems. Keep it updated.',
    });
  } else if (score >= 60) {
    suggestions.push({
      type: 'info',
      icon: '👍',
      title: 'Good ATS Score',
      desc: 'Your resume is fairly ATS-friendly. A few improvements will make it stand out even more.',
    });
  } else {
    suggestions.push({
      type: 'warning',
      icon: '⚠️',
      title: 'ATS Score Needs Improvement',
      desc: 'Your resume may be filtered out by ATS systems. Follow the suggestions below to improve.',
    });
  }

  // Word count
  if (wordCount < 300) {
    suggestions.push({
      type: 'error',
      icon: '📝',
      title: 'Resume Too Short',
      desc: `Your resume has only ${wordCount} words. Expand it to 300–800 words with more details about your experience and achievements.`,
    });
  } else if (wordCount > 800) {
    suggestions.push({
      type: 'warning',
      icon: '✂️',
      title: 'Resume Too Long',
      desc: `Your resume has ${wordCount} words. Trim it to 300–800 words — ATS systems prefer concise, targeted resumes.`,
    });
  } else {
    suggestions.push({
      type: 'success',
      icon: '✅',
      title: 'Word Count is Optimal',
      desc: `${wordCount} words is within the ideal range (300–800) for ATS compatibility.`,
    });
  }

  // Skills
  if (detectedSkills.length < 5) {
    suggestions.push({
      type: 'error',
      icon: '🛠️',
      title: 'Add More Technical Skills',
      desc: `Only ${detectedSkills.length} skills detected. Add at least 5 skills. Consider adding: ${missingSkills.slice(0, 4).join(', ')}.`,
    });
  } else {
    suggestions.push({
      type: 'success',
      icon: '💡',
      title: 'Strong Skills Section',
      desc: `${detectedSkills.length} skills detected. Great job listing your technical stack!`,
    });
  }

  // Missing skills hint
  if (missingSkills.length > 0 && detectedSkills.length >= 5) {
    suggestions.push({
      type: 'info',
      icon: '➕',
      title: 'Consider Adding More Skills',
      desc: `You could also include: ${missingSkills.join(', ')} — if you know them, don't leave them out!`,
    });
  }

  // Sections
  if (!sections.education) {
    suggestions.push({
      type: 'error',
      icon: '🎓',
      title: 'Missing Education Section',
      desc: 'Add an Education section with your degree, institution, and graduation year.',
    });
  }

  if (!sections.projects) {
    suggestions.push({
      type: 'warning',
      icon: '🚀',
      title: 'Missing Projects Section',
      desc: 'Add a Projects section showcasing your work — this greatly boosts ATS relevance and impresses recruiters.',
    });
  }

  if (!sections.experience) {
    suggestions.push({
      type: 'warning',
      icon: '💼',
      title: 'Missing Experience Section',
      desc: 'Include an Experience or Work History section even if you\'re a fresher — internships count!',
    });
  }

  return suggestions;
}

/**
 * Returns grade label and color class based on score
 */
export function getScoreGrade(score) {
  if (score >= 80) return { label: '🌟 Excellent', cls: 'excellent', color: '#10b981' };
  if (score >= 60) return { label: '👍 Good', cls: 'good', color: '#6382ff' };
  if (score >= 40) return { label: '⚡ Fair', cls: 'fair', color: '#f59e0b' };
  return { label: '⚠️ Needs Work', cls: 'poor', color: '#ef4444' };
}
