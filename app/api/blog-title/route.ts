import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  try {
    const { topic, keywords, tone } = await req.json();

    if (!topic || topic.trim().length === 0) {
      return NextResponse.json(
        { error: 'Topic is required' },
        { status: 400 }
      );
    }

    // Simulate blog title generation
    await new Promise(resolve => setTimeout(resolve, 700));

    const titleFormulas = [
      `How to ${topic}: The Complete Guide`,
      `${topic}: 7 Secrets You Need to Know`,
      `The Ultimate ${topic} Strategy for 2025`,
      `${topic} Explained: Everything You Must Understand`,
      `Mastering ${topic}: A Professional Approach`,
      `${topic}: Boost Your Results by 300%`,
      `The Science Behind ${topic} Success`,
      `${topic} Hacks That Will Change Your Life`,
      `Why ${topic} Is More Important Than You Think`,
      `${topic}: From Beginner to Expert in 30 Days`
    ];

    const titles = titleFormulas.map((formula, index) => ({
      title: formula,
      seoScore: Math.floor(Math.random() * 15) + 85,
      clickPotential: Math.floor(Math.random() * 20) + 80,
      characterCount: formula.length,
      emotionalWords: ['Ultimate', 'Secrets', 'Mastering', 'Boost', 'Science'].filter(word => formula.includes(word)),
      tone: tone || 'Professional'
    }));

    return NextResponse.json({
      success: true,
      topic,
      titles,
      metrics: {
        totalTitles: titles.length,
        averageSEOScore: Math.floor(titles.reduce((sum, t) => sum + t.seoScore, 0) / titles.length),
        averageClickPotential: Math.floor(titles.reduce((sum, t) => sum + t.clickPotential, 0) / titles.length)
      }
    });
  } catch (error) {
    console.error('Blog title generation error:', error);
    return NextResponse.json(
      { error: 'Failed to generate blog titles' },
      { status: 500 }
    );
  }
}
