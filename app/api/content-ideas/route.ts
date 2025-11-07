import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  try {
    const { niche, audience, count } = await req.json();

    if (!niche || niche.trim().length === 0) {
      return NextResponse.json(
        { error: 'Niche is required' },
        { status: 400 }
      );
    }

    // Simulate content idea generation
    await new Promise(resolve => setTimeout(resolve, 750));

    const contentTypes = ['Blog Post', 'Video', 'Infographic', 'Podcast', 'Social Media', 'Newsletter', 'E-book', 'Webinar'];
    
    const ideas = Array.from({ length: count || 8 }, (_, i) => {
      const contentType = contentTypes[i % contentTypes.length];
      return {
        title: `${contentType}: Exploring ${niche} for ${audience || 'Your Audience'}`,
        contentType,
        platform: contentType === 'Social Media' ? 'Instagram/LinkedIn' : contentType === 'Video' ? 'YouTube' : 'Website',
        engagementPotential: Math.floor(Math.random() * 30) + 70,
        difficulty: ['Easy', 'Medium', 'Hard'][Math.floor(Math.random() * 3)],
        targetAudience: audience || 'General',
        suggestedKeywords: [`${niche} trends`, `${niche} tips`, `${niche} insights`]
      };
    });

    return NextResponse.json({
      success: true,
      niche,
      audience,
      ideas,
      metrics: {
        totalIdeas: ideas.length,
        averageEngagement: Math.floor(ideas.reduce((sum, idea) => sum + idea.engagementPotential, 0) / ideas.length)
      }
    });
  } catch (error) {
    console.error('Content ideas generation error:', error);
    return NextResponse.json(
      { error: 'Failed to generate content ideas' },
      { status: 500 }
    );
  }
}
