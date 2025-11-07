'use client';

import React, { useState } from 'react';
import Card from '../ui/Card';
import Badge from '../ui/Badge';
import ProgressBar from '../ui/ProgressBar';
import { PlagiarismCheckResult } from '@/types';

interface PlagiarismCheckerProps {
  text: string;
}

export default function PlagiarismChecker({ text }: PlagiarismCheckerProps) {
  const [result, setResult] = useState<PlagiarismCheckResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  React.useEffect(() => {
    if (text.trim().length < 100) {
      setResult(null);
      return;
    }

    const analyzeText = async () => {
      setIsLoading(true);
      setError(null);

      try {
        const response = await fetch('/api/plagiarism-check', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ text }),
        });

        if (!response.ok) {
          throw new Error('Failed to check for plagiarism');
        }

        const data = await response.json();
        setResult(data);
      } catch (err) {
        setError('Failed to check for plagiarism. Please try again.');
        console.error(err);
      } finally {
        setIsLoading(false);
      }
    };

    const timeoutId = setTimeout(analyzeText, 1000);
    return () => clearTimeout(timeoutId);
  }, [text]);

  const getPercentageColor = (percentage: number): 'blue' | 'green' | 'yellow' | 'red' => {
    if (percentage >= 30) return 'red';
    if (percentage >= 15) return 'yellow';
    return 'green';
  };

  const getPercentageBadge = (percentage: number): 'success' | 'warning' | 'danger' => {
    if (percentage >= 30) return 'danger';
    if (percentage >= 15) return 'warning';
    return 'success';
  };

  return (
    <Card className="p-6">
      <div className="flex items-start justify-between mb-4">
        <div>
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <img 
              src="/images/plagiarism_icon_2.jpg" 
              alt="Plagiarism Detector"
              className="w-6 h-6 object-contain filter brightness-0 invert opacity-80"
            />
            Plagiarism Detector
          </h2>
          <p className="text-sm text-gray-400 mt-1">
            Check for copied content from known sources
          </p>
        </div>
        {isLoading && (
          <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-blue-500"></div>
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
          <p>Enter at least 100 characters to check</p>
        </div>
      )}

      {result && (
        <div className="space-y-4">
          <div className="bg-gray-900/50 rounded-lg p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-gray-400">Plagiarism Detected</span>
              <Badge variant={getPercentageBadge(result.percentage)}>
                {result.matches.length} MATCHES
              </Badge>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-3xl font-bold text-white">
                {result.percentage}%
              </div>
              <div className="flex-1">
                <ProgressBar 
                  value={result.percentage} 
                  color={getPercentageColor(result.percentage)}
                />
              </div>
            </div>
          </div>

          {result.matches && result.matches.length > 0 && (
            <div>
              <h3 className="text-sm font-semibold text-gray-300 mb-2">Matching Sources</h3>
              <div className="space-y-2 max-h-64 overflow-y-auto">
                {result.matches.map((match, index) => (
                  <div key={index} className="bg-gray-900/50 rounded p-3">
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex-1">
                        <h4 className="text-sm font-semibold text-white">{match.source}</h4>
                        <a 
                          href={match.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-xs text-blue-400 hover:underline"
                        >
                          {match.url}
                        </a>
                      </div>
                      <Badge variant="warning">
                        {Math.round(match.similarity * 100)}% match
                      </Badge>
                    </div>
                    <p className="text-xs text-gray-400 mt-2 italic">
                      {match.matchedText}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {result.matches.length === 0 && (
            <div className="text-center py-4 text-green-400">
              <svg className="w-12 h-12 mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <p className="font-semibold">Great! No plagiarism detected.</p>
            </div>
          )}

          <div className="flex items-center justify-between text-xs text-gray-500">
            <span>Analysis completed in {result.analysisTime}ms</span>
            <span>{result.highlights?.length || 0} segments analyzed</span>
          </div>
        </div>
      )}
    </Card>
  );
}
