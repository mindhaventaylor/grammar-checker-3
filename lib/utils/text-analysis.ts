/**
 * Calculate similarity between two strings using Levenshtein distance
 */
export function calculateSimilarity(str1: string, str2: string): number {
  const words1 = str1.toLowerCase().split(/\s+/);
  const words2 = str2.toLowerCase().split(/\s+/);
  
  let matchCount = 0;
  const minLength = Math.min(words1.length, words2.length);
  
  for (const word1 of words1) {
    if (word1.length < 3) continue;
    for (const word2 of words2) {
      if (word1 === word2) {
        matchCount++;
        break;
      }
    }
  }
  
  return minLength > 0 ? matchCount / Math.max(words1.length, words2.length) : 0;
}

/**
 * Simulate processing delay for realistic UX
 */
export function simulateDelay(min: number = 300, max: number = 800): Promise<void> {
  const delay = Math.floor(Math.random() * (max - min + 1)) + min;
  return new Promise(resolve => setTimeout(resolve, delay));
}

/**
 * Count occurrences of patterns in text
 */
export function countPatternMatches(text: string, keywords: string[]): number {
  const lowerText = text.toLowerCase();
  return keywords.reduce((count, keyword) => {
    const matches = lowerText.split(keyword.toLowerCase()).length - 1;
    return count + matches;
  }, 0);
}

/**
 * Extract sentences from text
 */
export function extractSentences(text: string): string[] {
  return text
    .split(/[.!?]+/)
    .map(s => s.trim())
    .filter(s => s.length > 0);
}

/**
 * Calculate text complexity score
 */
export function calculateComplexity(text: string): number {
  const words = text.split(/\s+/);
  const avgWordLength = words.reduce((sum, word) => sum + word.length, 0) / words.length;
  const sentences = extractSentences(text);
  const avgSentenceLength = words.length / Math.max(sentences.length, 1);
  
  return (avgWordLength / 10 + avgSentenceLength / 30) / 2;
}

/**
 * Format percentage with precision
 */
export function formatPercentage(value: number): string {
  return `${Math.round(value * 100)}%`;
}

/**
 * Debounce function for text input
 */
export function debounce<T extends (...args: any[]) => any>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void {
  let timeout: NodeJS.Timeout;
  return (...args: Parameters<T>) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), wait);
  };
}
