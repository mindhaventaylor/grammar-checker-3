export interface AIDetectionResult {
  probability: number;
  confidence: 'high' | 'medium' | 'low';
  highlights: HighlightedSegment[];
  analysisTime: number;
}

export interface GrammarCheckResult {
  score: number;
  issues: GrammarIssue[];
  highlights: HighlightedSegment[];
  analysisTime: number;
}

export interface PlagiarismCheckResult {
  percentage: number;
  matches: PlagiarismMatch[];
  highlights: HighlightedSegment[];
  analysisTime: number;
}

export interface HighlightedSegment {
  text: string;
  startIndex: number;
  endIndex: number;
  type: 'ai' | 'grammar' | 'plagiarism';
  severity?: 'high' | 'medium' | 'low';
}

export interface GrammarIssue {
  id: string;
  message: string;
  suggestion: string;
  type: string;
  position: {
    start: number;
    end: number;
  };
  text: string;
}

export interface PlagiarismMatch {
  source: string;
  url: string;
  similarity: number;
  matchedText: string;
}

export interface AnalysisState {
  isLoading: boolean;
  hasAnalyzed: boolean;
  text: string;
}
