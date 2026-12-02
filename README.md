# AI LinkedIn Profile Optimizer

**Project ID:** `AI-RP-009`  
**Organization:** Data Alcott Systems — AI & Data Science Internship  
**Domain:** Resume & Placement Solutions NLP  
**Student Code:** `DAS015039`

A complete, client-side AI LinkedIn Profile Optimizer built with **React, TypeScript, Vite, HTML5, and CSS3**. All NLP preprocessing, TF-IDF keyword extraction, cosine similarity comparison, scoring calculations, headline/summary optimization, and PDF/JSON exports run locally in the browser with LocalStorage persistence—no external database or paid API required.

---

## Key Features

- **Dashboard & Progress Tracking**: Displays analyzed profile count, average score, profile completeness, missing skill counts, recent history, and improvement charts.
- **Profile Data Input & PDF Resume Extraction**: Full manual profile editor (Personal Info, Summary, Experience, Education, Skills, Certifications) with form validation, multi-entry support, a **John Doe** sample loader, and client-side PDF resume text extraction via `pdfjs-dist`.
- **NLP Text Processing Pipeline (`nlpService.ts`)**: Lowercasing, special-character cleaning, sentence & word tokenization, stopword filtering, word normalization, TF-IDF relevance weighting, and headline/summary quality checks.
- **Industry Keyword & Skill Databases**: Supports 6 target industries (*AI & Machine Learning*, *Data Science*, *Software Development*, *Cybersecurity*, *Cloud Computing*, *DevOps*) and distinguishes present vs. suggested missing technical and soft skills.
- **Transparent Scoring Engine (`scoringService.ts`)**:
  - **Completeness Score**: Evaluates 8 deterministic profile criteria with a circular SVG progress chart.
  - **Overall Profile Score (/100)**: `Completeness × 0.6 + Keyword Bonus (max 20) + Skills Bonus (max 10) + Experience Bonus (max 5)`, capped at `100`.
  - **Estimated Visibility Score (/100)**: Weighted 6-category heuristic clearly labeled as an estimate, not an official LinkedIn ranking.
- **AI Headline Generator & Summary Optimizer**: Generates tailored headline options and factual summary improvements strictly using user-provided profile information without inventing credentials.
- **Competitor / Benchmark Comparison**: Compares two manually entered profiles using TF-IDF vectorization and Cosine Similarity.
- **History & Reports**: Saves analysis snapshots in `localStorage`, supports viewing/deleting/clearing history, and exports reports as **PDF** (`jsPDF`) or **JSON**.
- **Light & Dark Mode**: Modern blue/purple/white SaaS theme with responsive sidebar navigation.

---

## Project Structure

```text
src/
  components/
    DashboardCard.tsx
    Navbar.tsx
    RecommendationCard.tsx
    ScoreChart.tsx
    Sidebar.tsx
    SkillTag.tsx
  context/
    AppContext.tsx
  data/
    industryKeywords.ts
    skillDatabase.ts
  hooks/
    useLocalStorage.ts
  pages/
    CompetitorAnalysis.tsx
    Dashboard.tsx
    HeadlineGenerator.tsx
    History.tsx
    Home.tsx
    KeywordAnalysis.tsx
    MissingSkills.tsx
    ProfileAnalysis.tsx
    ProfileInput.tsx
    Reports.tsx
    Settings.tsx
    SummaryOptimizer.tsx
  services/
    keywordService.ts
    nlpService.ts
    recommendationService.ts
    reportService.ts
    scoringService.ts
    skillService.ts
  types/
    analysis.ts
    profile.ts
  App.tsx
  index.css
  main.tsx
```

---

## Installation & Running Locally

### Prerequisites
- Node.js 18+ and npm 9+

### Setup Steps
```bash
# 1. Install dependencies
npm install

# 2. Run TypeScript type check
npm run typecheck

# 3. Start development server
npm run dev

# 4. Build for production
npm run build
```

Open the local URL printed by Vite (typically `http://localhost:5173`) in your browser.
