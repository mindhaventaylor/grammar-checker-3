import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  try {
    const { text } = await req.json();

    if (!text || text.trim().length === 0) {
      return NextResponse.json(
        { error: 'Text is required' },
        { status: 400 }
      );
    }

    // Simulate rewording process
    await new Promise(resolve => setTimeout(resolve, 750));

    // Simple rewording transformations
    const synonymMap: Record<string, string[]> = {
      'important': ['crucial', 'significant', 'essential', 'vital'],
      'use': ['utilize', 'employ', 'apply', 'implement'],
      'show': ['demonstrate', 'illustrate', 'display', 'reveal'],
      'help': ['assist', 'aid', 'support', 'facilitate'],
      'make': ['create', 'produce', 'generate', 'construct']
    };

    let rewordedText = text;
    const changedWords: Array<{original: string; reworded: string}> = [];

    Object.entries(synonymMap).forEach(([original, synonyms]) => {
      const regex = new RegExp(`\\b${original}\\b`, 'gi');
      if (regex.test(rewordedText)) {
        const synonym = synonyms[Math.floor(Math.random() * synonyms.length)];
        rewordedText = rewordedText.replace(regex, synonym);
        changedWords.push({ original, reworded: synonym });
      }
    });

    return NextResponse.json({
      success: true,
      originalText: text,
      rewordedText,
      changedWords,
      metrics: {
        originalWordCount: text.split(/\s+/).length,
        wordsChanged: changedWords.length,
        uniquenessScore: 85,
        plagiarismReduction: 78
      }
    });
  } catch (error) {
    console.error('Rewording error:', error);
    return NextResponse.json(
      { error: 'Failed to reword text' },
      { status: 500 }
    );
  }
}
