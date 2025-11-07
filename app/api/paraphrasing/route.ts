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

    // Simulate paraphrasing process
    await new Promise(resolve => setTimeout(resolve, 800));

    // Generate paraphrased versions
    const paraphrasedVersions = [
      {
        mode: 'Standard',
        text: text.split(' ').map((word: string, i: number) => 
          i % 3 === 0 ? word.toUpperCase() : word
        ).join(' '),
        similarity: 75
      },
      {
        mode: 'Fluent',
        text: text.replace(/\./g, ', which').substring(0, text.length),
        similarity: 68
      },
      {
        mode: 'Creative',
        text: text.split('.').reverse().join('. '),
        similarity: 55
      }
    ];

    return NextResponse.json({
      success: true,
      originalText: text,
      paraphrasedVersions,
      metrics: {
        originalWordCount: text.split(/\s+/).length,
        averageSimilarity: 66,
        readabilityScore: 85
      }
    });
  } catch (error) {
    console.error('Paraphrasing error:', error);
    return NextResponse.json(
      { error: 'Failed to paraphrase text' },
      { status: 500 }
    );
  }
}
