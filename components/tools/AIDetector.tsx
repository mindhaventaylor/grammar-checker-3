'use client';

import React, { useState } from 'react';
import Card from '../ui/Card';
import Badge from '../ui/Badge';
import ProgressBar from '../ui/ProgressBar';
import { AIDetectionResult } from '@/types';

interface AIDetectorProps {
  text: string;
}

export default function AIDetector({ text }: AIDetectorProps) {
  const [result, setResult] = useState<AIDetectionResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  React.useEffect(() => {
    if (text.trim().length < 50) {
      setResult(null);
      return;
    }

    const analyzeText = async () => {
      setIsLoading(true);
      setError(null);

      try {
        const response = await fetch('/api/ai-detect', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ text }),
        });

        if (!response.ok) {
          throw new Error('Failed to analyze text');
        }

        const data = await response.json();
        setResult(data);
      } catch (err) {
        setError('Failed to detect AI content. Please try again.');
        console.error(err);
      } finally {
        setIsLoading(false);
      }
    };

    const timeoutId = setTimeout(analyzeText, 800);
    return () => clearTimeout(timeoutId);
  }, [text]);

  const getConfidenceColor = (confidence: string) => {
    switch (confidence) {
      case 'high': return 'danger';
      case 'medium': return 'warning';
      case 'low': return 'success';
      default: return 'default';
    }
  };

  const getProgressColor = (probability: number): 'blue' | 'green' | 'yellow' | 'red' => {
    if (probability >= 0.7) return 'red';
    if (probability >= 0.4) return 'yellow';
    return 'green';
  };

  return (
    <Card className="p-6">
      <div className="flex items-start justify-between mb-4">
        <div>
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <img 
              src="/images/ai_detection_icon_5.jpg" 
              alt="AI Detection"
              className="w-6 h-6 object-contain filter brightness-0 invert opacity-80"
            />
            AI Content Detection
          </h2>
          <p className="text-sm text-gray-400 mt-1">
            Analyze text for AI-generated content patterns
          </p>
        </div>
        {isLoading && (
          <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-purple-500"></div>
        )}
      </div>

      {error && (
        <div className="bg-red-600/10 border border-red-600/30 rounded-lg p-4 mb-4">
          <p className="text-red-400 text-sm">{error}</p>
        </div>
      )}

      {!result && !isLoading && (
        <div className="text-center py-8 text-gray-400">
          <svg className="w-16 h-16 mx-auto mb-3 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
          <p>Enter at least 50 characters to analyze</p>
        </div>
      )}

      {result && (
        <div className="space-y-4">
          <div className="bg-gray-900/50 rounded-lg p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-gray-400">AI Probability</span>
              <Badge variant={getConfidenceColor(result.confidence)}>
                {result.confidence.toUpperCase()} CONFIDENCE
              </Badge>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-3xl font-bold text-white">
                {Math.round(result.probability * 100)}%
              </div>
              <div className="flex-1">
                <ProgressBar 
                  value={result.probability * 100} 
                  color={getProgressColor(result.probability)}
                />
              </div>
            </div>
          </div>

          {result.highlights && result.highlights.length > 0 && (
            <div>
              <h3 className="text-sm font-semibold text-gray-300 mb-2">Detected Patterns</h3>
              <div className="space-y-2">
                {result.highlights.slice(0, 5).map((highlight, index) => (
                  <div key={index} className="bg-gray-900/50 rounded p-2 text-sm">
                    <span className="text-purple-400 font-mono">{highlight.text}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="flex items-center justify-between text-xs text-gray-500">
            <span>Analysis completed in {result.analysisTime}ms</span>
            <span>{result.highlights?.length || 0} patterns detected</span>
          </div>
        </div>
      )}
    </Card>
  );
}
