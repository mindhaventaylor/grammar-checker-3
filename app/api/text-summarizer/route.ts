import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  try {
    const { text, summaryLength } = await req.json();

    if (!text || text.trim().length === 0) {
      return NextResponse.json(
        { error: 'Text is required' },
        { status: 400 }
      );
    }

    // Simulate summarization process
    await new Promise(resolve => setTimeout(resolve, 900));

    const sentences = text.split(/[.!?]+/).filter((s: string) => s.trim().length > 0);
    const length = summaryLength || 'medium';
    
    let summaryLength_num: number;
    if (length === 'short') summaryLength_num = Math.max(1, Math.floor(sentences.length * 0.2));
    else if (length === 'long') summaryLength_num = Math.floor(sentences.length * 0.5);
    else summaryLength_num = Math.floor(sentences.length * 0.35);

    const summary = sentences.slice(0, summaryLength_num).join('. ') + '.';

    const bulletPoints = sentences.slice(0, Math.min(5, sentences.length)).map((s: string) => s.trim());

    return NextResponse.json({
      success: true,
      originalText: text,
      summary,
      bulletPoints,
      metrics: {
        originalWordCount: text.split(/\s+/).length,
        summaryWordCount: summary.split(/\s+/).length,
        compressionRatio: Math.round((summary.length / text.length) * 100),
        readabilityScore: 88
      }
    });
  } catch (error) {
    console.error('Summarization error:', error);
    return NextResponse.json(
      { error: 'Failed to summarize text' },
      { status: 500 }
    );
  }
}
