# Grammar & Plagiarism Detection Tool

A comprehensive Next.js application that provides AI content detection, grammar checking, and plagiarism detection with a modern, responsive interface.

## Features

### AI Content Detection
- Real-time analysis of text for AI-generated content patterns
- Probability scoring (0-100%)
- Confidence levels (High, Medium, Low)
- Pattern highlighting with detailed breakdowns

### Grammar Checker  
- Grammar, spelling, and punctuation analysis
- Real-time error detection
- Interactive suggestions with corrections
- Grammar score calculation (0-100)

### Plagiarism Detector
- Text comparison against mock database
- Similarity percentage scoring
- Source attribution for matches
- Highlighted matching segments

## Technology Stack

- **Framework**: Next.js 14+ with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Architecture**: API Routes for backend, React components for frontend

## Project Structure

```
grammar-checker/
├── app/
│   ├── api/
│   │   ├── ai-detect/route.ts       # AI detection API
│   │   ├── grammar-check/route.ts   # Grammar checking API
│   │   └── plagiarism-check/route.ts # Plagiarism detection API
│   ├── layout.tsx
│   ├── page.tsx                     # Main application page
│   └── globals.css
├── components/
│   ├── ui/                          # Reusable UI components
│   │   ├── Card.tsx
│   │   ├── Badge.tsx
│   │   └── ProgressBar.tsx
│   ├── tools/                       # Detection tool components
│   │   ├── AIDetector.tsx
│   │   ├── GrammarChecker.tsx
│   │   └── PlagiarismChecker.tsx
│   └── layout/                      # Layout components
│       ├── Header.tsx
│       ├── Footer.tsx
│       └── LoadingSkeleton.tsx
├── lib/
│   ├── mock-data/                   # Mock data for analysis
│   │   ├── ai-patterns.json
│   │   ├── grammar-rules.json
│   │   └── plagiarism-sources.json
│   └── utils/
│       └── text-analysis.ts         # Analysis utility functions
└── types/
    └── index.ts                     # TypeScript type definitions
```

## Installation

1. Install dependencies:
```bash
npm install
# or
pnpm install
```

Note: This project requires Node.js 20.9.0 or later for Next.js 16. If you're using an earlier Node version, downgrade Next.js:
```bash
npm install next@14.2.18
```

## Running the Application

### Development Mode
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build
```bash
npm run build
npm start
```

## Usage

1. **Enter Text**: Type or paste text into the main textarea (minimum 50 characters for AI detection)
2. **Real-time Analysis**: The tools automatically analyze your text as you type
3. **View Results**: 
   - AI Detection shows probability and detected patterns
   - Grammar Checker highlights issues with suggestions
   - Plagiarism Detector shows matches and similarity percentages

## API Endpoints

### POST /api/ai-detect
Analyzes text for AI-generated content patterns.

**Request:**
```json
{
  "text": "Your text here..."
}
```

**Response:**
```json
{
  "probability": 0.75,
  "confidence": "high",
  "highlights": [...],
  "analysisTime": 245
}
```

### POST /api/grammar-check
Checks text for grammar, spelling, and punctuation errors.

**Request:**
```json
{
  "text": "Your text here..."
}
```

**Response:**
```json
{
  "score": 85,
  "issues": [...],
  "highlights": [...],
  "analysisTime": 312
}
```

### POST /api/plagiarism-check
Detects potential plagiarism by comparing against sources.

**Request:**
```json
{
  "text": "Your text here..."
}
```

**Response:**
```json
{
  "percentage": 25,
  "matches": [...],
  "highlights": [...],
  "analysisTime": 456
}
```

## Features in Detail

### Real-time Analysis
- Debounced text input (600-1000ms depending on tool)
- Automatic re-analysis on text changes
- Loading states with spinners
- Error handling with user feedback

### Responsive Design
- Mobile-first approach
- Breakpoints: Mobile (< 768px), Tablet (768px-1024px), Desktop (> 1024px)
- Touch-friendly interface elements
- Adaptive layouts for all screen sizes

### Dark Theme
- Modern dark color scheme
- Gradient backgrounds
- Color-coded results (green = good, yellow = warning, red = danger)
- High contrast for accessibility

### Mock Backend
- JSON-based mock data
- Realistic processing delays (300-800ms)
- Pattern matching algorithms
- Similarity calculation functions

## Deployment

### Vercel (Recommended)
```bash
npm install -g vercel
vercel
```

### Netlify
```bash
npm run build
# Deploy the .next folder
```

## Browser Support

- Chrome/Edge (latest 2 versions)
- Firefox (latest 2 versions)  
- Safari (latest 2 versions)
- Mobile browsers (iOS Safari, Chrome Mobile)

## License

MIT License - feel free to use this project for learning or commercial purposes.

---

**Built with Next.js, TypeScript, and Tailwind CSS**
