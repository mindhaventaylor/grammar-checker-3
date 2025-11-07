import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  try {
    const { topic, keywords, count } = await req.json();

    if (!topic || topic.trim().length === 0) {
      return NextResponse.json(
        { error: 'Topic is required' },
        { status: 400 }
      );
    }

    // Simulate blog idea generation
    await new Promise(resolve => setTimeout(resolve, 800));

    const ideaTemplates = [
      `The Ultimate Guide to ${topic}: Everything You Need to Know`,
      `10 Proven Strategies for ${topic} Success`,
      `How to Master ${topic} in 30 Days`,
      `${topic}: Common Mistakes and How to Avoid Them`,
      `The Future of ${topic}: Trends and Predictions`,
      `${topic} for Beginners: A Step-by-Step Guide`,
      `Advanced ${topic} Techniques That Actually Work`,
      `${topic} Case Studies: Real-World Success Stories`,
      `Why ${topic} Matters More Than Ever in 2025`,
      `${topic} Tools and Resources Every Professional Needs`
    ];

    const ideas = ideaTemplates.slice(0, count || 10).map((title, index) => ({
      title,
      seoScore: Math.floor(Math.random() * 20) + 80,
      difficulty: ['Easy', 'Medium', 'Hard'][Math.floor(Math.random() * 3)],
      estimatedTraffic: Math.floor(Math.random() * 5000) + 1000,
      keywords: keywords?.split(',').map((k: string) => k.trim()).slice(0, 3) || [`${topic} tips`, `${topic} guide`, `${topic} strategy`]
    }));

    return NextResponse.json({
      success: true,
      topic,
      ideas,
      metrics: {
        totalIdeas: ideas.length,
        averageSEOScore: Math.floor(ideas.reduce((sum, idea) => sum + idea.seoScore, 0) / ideas.length)
      }
    });
  } catch (error) {
    console.error('Blog ideas generation error:', error);
    return NextResponse.json(
      { error: 'Failed to generate blog ideas' },
      { status: 500 }
    );
  }
}
