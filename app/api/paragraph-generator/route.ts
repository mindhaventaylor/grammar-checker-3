import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  try {
    const { topic, keywords } = await req.json();

    if (!topic || topic.trim().length === 0) {
      return NextResponse.json(
        { error: 'Topic is required' },
        { status: 400 }
      );
    }

    // Simulate paragraph generation
    await new Promise(resolve => setTimeout(resolve, 900));

    const keywordList = keywords?.split(',').map((k: string) => k.trim()) || [];

    const paragraphs = [
      {
        type: 'Informative',
        text: `${topic} is an essential concept that plays a crucial role in modern applications. Understanding its fundamentals enables individuals and organizations to leverage its full potential. ${keywordList.length > 0 ? `Key aspects include ${keywordList.slice(0, 2).join(' and ')}, which contribute to its effectiveness.` : ''} By exploring these elements, we can gain deeper insights into how ${topic} influences various domains and drives innovation.`,
        wordCount: 65,
        readability: 88
      },
      {
        type: 'Descriptive',
        text: `When examining ${topic}, several distinctive characteristics become apparent. The intricate relationships between different components create a comprehensive framework that supports diverse use cases. ${keywordList.length > 0 ? `Particularly noteworthy are elements such as ${keywordList[0] || 'core principles'}, which form the foundation of this approach.` : ''} This multifaceted nature makes ${topic} adaptable to various scenarios and requirements.`,
        wordCount: 58,
        readability: 85
      },
      {
        type: 'Analytical',
        text: `An in-depth analysis of ${topic} reveals several important patterns and trends. Research indicates that ${keywordList.length > 0 ? `factors like ${keywordList.slice(0, 2).join(' and ')}` : 'various factors'} significantly impact outcomes and performance. By carefully examining these relationships, practitioners can develop more effective strategies and achieve better results in their implementations.`,
        wordCount: 52,
        readability: 82
      }
    ];

    return NextResponse.json({
      success: true,
      topic,
      paragraphs,
      metrics: {
        totalGenerated: paragraphs.length,
        averageWordCount: 58,
        averageReadability: 85
      }
    });
  } catch (error) {
    console.error('Paragraph generation error:', error);
    return NextResponse.json(
      { error: 'Failed to generate paragraphs' },
      { status: 500 }
    );
  }
}
