import { NextRequest, NextResponse } from 'next/server';
import aiPatterns from '@/lib/mock-data/ai-patterns.json';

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
    await new Promise(resolve => setTimeout(resolve, Math.random() * 500 + 300));

    const startTime = Date.now();
    
    // Analyze text for AI patterns
    const lowerText = text.toLowerCase();
    const words = text.split(/\s+/);
    const sentences = text.split(/[.!?]+/).filter((s: string) => s.trim().length > 0);
    
    let totalScore = 0;
    const highlights = [];

    // Check for formal structure patterns
    for (const pattern of aiPatterns.patterns) {
      if (pattern.keywords) {
        let patternScore = 0;
        for (const keyword of pattern.keywords) {
          const regex = new RegExp(keyword.toLowerCase(), 'gi');
          const matches = text.match(regex);
          if (matches) {
            patternScore += matches.length;
            // Add highlights for detected patterns
            let lastIndex = 0;
            let match;
            const keywordRegex = new RegExp(keyword, 'gi');
            while ((match = keywordRegex.exec(text)) !== null) {
              highlights.push({
                text: match[0],
                startIndex: match.index,
                endIndex: match.index + match[0].length,
                type: 'ai',
                severity: 'medium'
              });
              lastIndex = keywordRegex.lastIndex;
            }
          }
        }
        totalScore += (patternScore / pattern.keywords.length) * pattern.weight;
      }
    }

    // Check for perfect grammar indicators
    const hasContractions = /\b(don't|won't|can't|shouldn't|wouldn't|couldn't)\b/gi.test(text);
    if (!hasContractions && words.length > 50) {
      totalScore += 0.15;
    }

    // Check for uniform sentence structure
    if (sentences.length > 3) {
      const sentenceLengths = sentences.map((s: string) => s.split(/\s+/).length);
      const avgLength = sentenceLengths.reduce((a: number, b: number) => a + b, 0) / sentenceLengths.length;
      const variance = sentenceLengths.reduce((sum: number, len: number) => 
        sum + Math.pow(len - avgLength, 2), 0) / sentenceLengths.length;
      
      if (variance < 20) {
        totalScore += 0.1;
      }
    }

    // Check for passive voice
    const passiveVoiceCount = (text.match(/\b(is being|was being|has been|have been|will be|being)\b/gi) || []).length;
    if (passiveVoiceCount / sentences.length > 0.3) {
      totalScore += 0.1;
    }

    // Normalize score to 0-1 range
    const probability = Math.min(Math.max(totalScore, 0), 1);
    
    // Determine confidence level
    let confidence: 'high' | 'medium' | 'low';
    if (probability >= aiPatterns.thresholds.high) {
      confidence = 'high';
    } else if (probability >= aiPatterns.thresholds.medium) {
      confidence = 'medium';
    } else {
      confidence = 'low';
    }

    const analysisTime = Date.now() - startTime;

    return NextResponse.json({
      probability,
      confidence,
      highlights: highlights.slice(0, 10), // Limit to first 10 highlights
      analysisTime
    });

  } catch (error) {
    console.error('AI detection error:', error);
    return NextResponse.json(
      { error: 'Failed to analyze text' },
      { status: 500 }
    );
  }
}
