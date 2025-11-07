import { NextRequest, NextResponse } from 'next/server';
import plagiarismSources from '@/lib/mock-data/plagiarism-sources.json';

export async function POST(request: NextRequest) {
  try {
    const { text } = await request.json();

    if (!text || text.trim().length === 0) {
      return NextResponse.json(
        { error: 'Text is required' },
        { status: 400 }
      );
    }

    // Simulate processing time (longest check)
    await new Promise(resolve => setTimeout(resolve, Math.random() * 600 + 500));

    const startTime = Date.now();
    
    const matches: any[] = [];
    const highlights: any[] = [];
    let totalSimilarity = 0;

    // Normalize input text
    const normalizedText = text.toLowerCase().trim();
    const textWords = normalizedText.split(/\s+/);

    // Check against each source
    for (const source of plagiarismSources.sources) {
      const sourceWords = source.content.toLowerCase().split(/\s+/);
      
      // Calculate word overlap
      let matchCount = 0;
      const commonWords = new Set(['the', 'a', 'an', 'and', 'or', 'but', 'in', 'on', 'at', 'to', 'for', 'of', 'with', 'by']);
      
      for (const word of textWords) {
        if (word.length > 3 && !commonWords.has(word) && sourceWords.includes(word)) {
          matchCount++;
        }
      }
      
      const similarity = matchCount / Math.max(textWords.length, sourceWords.length);
      
      if (similarity > source.similarity_threshold) {
        // Find matching phrases
        const sentences = text.split(/[.!?]+/).filter((s: string) => s.trim().length > 0);
        
        for (const sentence of sentences) {
          const sentenceLower = sentence.toLowerCase();
          const sentenceWords = sentenceLower.split(/\s+/).filter((w: string) => w.length > 3);
          
          let sentenceMatchCount = 0;
          for (const word of sentenceWords) {
            if (source.content.toLowerCase().includes(word)) {
              sentenceMatchCount++;
            }
          }
          
          const sentenceSimilarity = sentenceMatchCount / sentenceWords.length;
          
          if (sentenceSimilarity > 0.6) {
            const startIndex = text.indexOf(sentence);
            if (startIndex !== -1) {
              highlights.push({
                text: sentence.trim(),
                startIndex,
                endIndex: startIndex + sentence.length,
                type: 'plagiarism',
                severity: sentenceSimilarity > 0.8 ? 'high' : 'medium'
              });
            }
          }
        }
        
        matches.push({
          source: source.title,
          url: source.url,
          similarity: Math.round(similarity * 100) / 100,
          matchedText: source.content.substring(0, 100) + '...'
        });
        
        totalSimilarity += similarity;
      }
    }

    // Check for common plagiarized phrases
    for (const phrase of plagiarismSources.commonPhrases) {
      const regex = new RegExp(phrase, 'gi');
      let match;
      
      while ((match = regex.exec(text)) !== null) {
        highlights.push({
          text: match[0],
          startIndex: match.index,
          endIndex: match.index + match[0].length,
          type: 'plagiarism',
          severity: 'low'
        });
      }
    }

    // Calculate overall plagiarism percentage
    const percentage = Math.min(
      Math.round((totalSimilarity / plagiarismSources.sources.length) * 100),
      100
    );

    const analysisTime = Date.now() - startTime;

    return NextResponse.json({
      percentage,
      matches: matches.slice(0, 5), // Top 5 matches
      highlights: highlights.slice(0, 15),
      analysisTime
    });

  } catch (error) {
    console.error('Plagiarism check error:', error);
    return NextResponse.json(
      { error: 'Failed to check for plagiarism' },
      { status: 500 }
    );
  }
}
