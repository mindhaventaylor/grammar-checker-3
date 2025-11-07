import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  try {
    const { sentence } = await req.json();

    if (!sentence || sentence.trim().length === 0) {
      return NextResponse.json(
        { error: 'Sentence is required' },
        { status: 400 }
      );
    }

    // Simulate sentence rewriting
    await new Promise(resolve => setTimeout(resolve, 600));

    const rewrittenSentences = [
      {
        version: 'Concise',
        text: sentence.split(/\s+/).slice(0, Math.max(5, sentence.split(/\s+/).length - 3)).join(' ') + '.',
        score: 85
      },
      {
        version: 'Elaborate',
        text: sentence.replace('.', ', which provides valuable insights and perspectives.'),
        score: 78
      },
      {
        version: 'Active Voice',
        text: sentence.replace(/was |were |is /gi, '').replace(/by /gi, ''),
        score: 90
      },
      {
        version: 'Clear',
        text: sentence.replace(/very /gi, '').replace(/really /gi, '').replace(/quite /gi, ''),
        score: 88
      }
    ];

    return NextResponse.json({
      success: true,
      originalSentence: sentence,
      rewrittenSentences,
      metrics: {
        originalLength: sentence.length,
        averageScore: 85,
        clarityImprovement: 25
      }
    });
  } catch (error) {
    console.error('Sentence rewriter error:', error);
    return NextResponse.json(
      { error: 'Failed to rewrite sentence' },
      { status: 500 }
    );
  }
}
