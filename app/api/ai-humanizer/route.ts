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

    // Simulate AI humanization process
    await new Promise(resolve => setTimeout(resolve, 1000));

    // Mock humanization suggestions
    const suggestions = [
      {
        type: 'vocabulary',
        original: 'utilize',
        humanized: 'use',
        reason: 'More natural, conversational word choice'
      },
      {
        type: 'structure',
        original: 'In order to accomplish this task',
        humanized: 'To do this',
        reason: 'Simplified and more human-like phrasing'
      },
      {
        type: 'tone',
        original: 'It is important to note that',
        humanized: 'Note that',
        reason: 'Less formal, more conversational'
      }
    ];

    // Calculate humanization score
    const originalScore = 35; // AI-like
    const humanizedScore = 92; // Human-like

    // Generate humanized version
    let humanizedText = text;
    
    // Apply simple transformations
    humanizedText = humanizedText
      .replace(/\butilize\b/gi, 'use')
      .replace(/In order to/gi, 'To')
      .replace(/It is important to note that/gi, 'Note that')
      .replace(/Additionally,/gi, 'Also,')
      .replace(/Furthermore,/gi, 'Plus,');

    return NextResponse.json({
      success: true,
      originalText: text,
      humanizedText,
      originalScore,
      humanizedScore,
      improvement: humanizedScore - originalScore,
      suggestions,
      metrics: {
        wordsChanged: suggestions.length * 2,
        readabilityImprovement: 25,
        naturalness: 92
      }
    });
  } catch (error) {
    console.error('AI Humanizer error:', error);
    return NextResponse.json(
      { error: 'Failed to humanize text' },
      { status: 500 }
    );
  }
}
