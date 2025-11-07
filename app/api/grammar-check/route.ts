import { NextRequest, NextResponse } from 'next/server';
import grammarRules from '@/lib/mock-data/grammar-rules.json';

export async function POST(request: NextRequest) {
  try {
    const { text } = await request.json();

    if (!text || text.trim().length === 0) {
      return NextResponse.json(
        { error: 'Text is required' },
        { status: 400 }
      );
    }

    // Simulate processing time
    await new Promise(resolve => setTimeout(resolve, Math.random() * 500 + 400));

    const startTime = Date.now();
    
    const issues: any[] = [];
    const highlights: any[] = [];

    // Check against grammar rules
    for (const rule of grammarRules.rules) {
      const regex = new RegExp(rule.pattern, 'gi');
      let match;
      
      while ((match = regex.exec(text)) !== null) {
        const issue = {
          id: `${rule.id}_${match.index}`,
          message: rule.message,
          suggestion: rule.suggestion,
          type: rule.type,
          position: {
            start: match.index,
            end: match.index + match[0].length
          },
          text: match[0]
        };
        
        issues.push(issue);
        
        highlights.push({
          text: match[0],
          startIndex: match.index,
          endIndex: match.index + match[0].length,
          type: 'grammar',
          severity: 'medium'
        });
      }
    }

    // Check for common misspellings
    const words = text.split(/\b/);
    words.forEach((word: string, index: number) => {
      const cleanWord = word.toLowerCase().replace(/[^\w]/g, '');
      if (grammarRules.commonMisspellings[cleanWord as keyof typeof grammarRules.commonMisspellings]) {
        const correctSpelling = grammarRules.commonMisspellings[cleanWord as keyof typeof grammarRules.commonMisspellings];
        const startPos = text.indexOf(word);
        
        if (startPos !== -1) {
          issues.push({
            id: `spelling_${startPos}`,
            message: `Possible misspelling: "${word}"`,
            suggestion: `Did you mean "${correctSpelling}"?`,
            type: 'spelling',
            position: {
              start: startPos,
              end: startPos + word.length
            },
            text: word
          });

          highlights.push({
            text: word,
            startIndex: startPos,
            endIndex: startPos + word.length,
            type: 'grammar',
            severity: 'high'
          });
        }
      }
    });

    // Calculate grammar score (100 - issues per 100 words)
    const wordCount = text.split(/\s+/).length;
    const issuesPerHundredWords = (issues.length / wordCount) * 100;
    const score = Math.max(0, Math.min(100, 100 - issuesPerHundredWords * 5));

    const analysisTime = Date.now() - startTime;

    return NextResponse.json({
      score: Math.round(score),
      issues: issues.slice(0, 20), // Limit to first 20 issues
      highlights: highlights.slice(0, 20),
      analysisTime
    });

  } catch (error) {
    console.error('Grammar check error:', error);
    return NextResponse.json(
      { error: 'Failed to check grammar' },
      { status: 500 }
    );
  }
}
