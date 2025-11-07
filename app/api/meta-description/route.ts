import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  try {
    const { topic, keywords, pageType } = await req.json();

    if (!topic || topic.trim().length === 0) {
      return NextResponse.json(
        { error: 'Topic is required' },
        { status: 400 }
      );
    }

    // Simulate meta description generation
    await new Promise(resolve => setTimeout(resolve, 650));

    const keywordList = keywords?.split(',').map((k: string) => k.trim()) || [];

    const descriptions = [
      {
        type: 'Standard',
        text: `Discover everything about ${topic}. ${keywordList.length > 0 ? `Learn ${keywordList.slice(0, 2).join(' and ')}.` : ''} Expert insights and proven strategies to help you succeed.`,
        score: 88
      },
      {
        type: 'Action-Oriented',
        text: `Master ${topic} with our comprehensive guide. ${keywordList.length > 0 ? `Get actionable tips on ${keywordList[0]}.` : ''} Start improving your results today!`,
        score: 92
      },
      {
        type: 'Question-Based',
        text: `Want to excel at ${topic}? ${keywordList.length > 0 ? `Looking for ${keywordList[0]} solutions?` : ''} Find answers, strategies, and expert advice here.`,
        score: 85
      },
      {
        type: 'Value-Focused',
        text: `Unlock the power of ${topic}. ${keywordList.length > 0 ? `Explore ${keywordList.slice(0, 2).join(', ')}, and more.` : ''} Professional guidance for maximum impact.`,
        score: 90
      }
    ];

    // Ensure descriptions are within SEO limits (150-160 characters optimal)
    descriptions.forEach(desc => {
      if (desc.text.length > 160) {
        desc.text = desc.text.substring(0, 157) + '...';
      }
    });

    return NextResponse.json({
      success: true,
      topic,
      descriptions,
      metrics: {
        totalDescriptions: descriptions.length,
        averageScore: Math.floor(descriptions.reduce((sum, d) => sum + d.score, 0) / descriptions.length),
        avgLength: Math.floor(descriptions.reduce((sum, d) => sum + d.text.length, 0) / descriptions.length)
      }
    });
  } catch (error) {
    console.error('Meta description generation error:', error);
    return NextResponse.json(
      { error: 'Failed to generate meta descriptions' },
      { status: 500 }
    );
  }
}
