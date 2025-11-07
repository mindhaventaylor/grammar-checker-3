import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  try {
    const { paragraph } = await req.json();

    if (!paragraph || paragraph.trim().length === 0) {
      return NextResponse.json(
        { error: 'Paragraph is required' },
        { status: 400 }
      );
    }

    // Simulate paragraph rewriting
    await new Promise(resolve => setTimeout(resolve, 850));

    const rewrittenVersions = [
      {
        style: 'Professional',
        text: paragraph.replace(/\b(good|nice|great)\b/gi, 'excellent').replace(/\b(bad|poor)\b/gi, 'suboptimal'),
        improvement: 88
      },
      {
        style: 'Casual',
        text: paragraph.replace(/therefore/gi, 'so').replace(/however/gi, 'but'),
        improvement: 75
      },
      {
        style: 'Academic',
        text: paragraph.replace(/\b(use|uses|used)\b/gi, 'utilize').replace(/show/gi, 'demonstrate'),
        improvement: 92
      }
    ];

    return NextResponse.json({
      success: true,
      originalParagraph: paragraph,
      rewrittenVersions,
      metrics: {
        originalWordCount: paragraph.split(/\s+/).length,
        averageImprovement: 85,
        clarityScore: 90
      }
    });
  } catch (error) {
    console.error('Paragraph rewriter error:', error);
    return NextResponse.json(
      { error: 'Failed to rewrite paragraph' },
      { status: 500 }
    );
  }
}
