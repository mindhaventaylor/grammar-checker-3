'use client';

import React, { useState } from 'react';
import Card from '../ui/Card';
import Badge from '../ui/Badge';
import ProgressBar from '../ui/ProgressBar';
import { GrammarCheckResult } from '@/types';

interface GrammarCheckerProps {
  text: string;
}

export default function GrammarChecker({ text }: GrammarCheckerProps) {
  const [result, setResult] = useState<GrammarCheckResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [selectedIssue, setSelectedIssue] = useState<number | null>(null);

  React.useEffect(() => {
    if (text.trim().length < 10) {
      setResult(null);
      return;
    }

    const analyzeText = async () => {
      setIsLoading(true);
      setError(null);

      try {
        const response = await fetch('/api/grammar-check', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ text }),
        });

        if (!response.ok) {
          throw new Error('Failed to check grammar');
        }

        const data = await response.json();
        setResult(data);
      } catch (err) {
        setError('Failed to check grammar. Please try again.');
        console.error(err);
      } finally {
        setIsLoading(false);
      }
    };

    const timeoutId = setTimeout(analyzeText, 600);
    return () => clearTimeout(timeoutId);
  }, [text]);

  const getScoreColor = (score: number): 'blue' | 'green' | 'yellow' | 'red' => {
    if (score >= 90) return 'green';
    if (score >= 70) return 'yellow';
    return 'red';
  };

  const getScoreBadge = (score: number): 'success' | 'warning' | 'danger' => {
    if (score >= 90) return 'success';
    if (score >= 70) return 'warning';
    return 'danger';
  };

  return (
    <Card className="p-6">
      <div className="flex items-start justify-between mb-4">
        <div>
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <img 
              src="/images/grammar_icon_5.jpg" 
              alt="Grammar Checker"
              className="w-6 h-6 object-contain filter brightness-0 invert opacity-80"
            />
            Grammar Checker
          </h2>
          <p className="text-sm text-gray-400 mt-1">
            Check for grammar, spelling, and punctuation errors
          </p>
        </div>
        {isLoading && (
          <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-green-500"></div>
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
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
          </svg>
          <p>Enter text to check grammar</p>
        </div>
      )}

      {result && (
        <div className="space-y-4">
          <div className="bg-gray-900/50 rounded-lg p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-gray-400">Grammar Score</span>
              <Badge variant={getScoreBadge(result.score)}>
                {result.issues.length} ISSUES
              </Badge>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-3xl font-bold text-white">
                {result.score}/100
              </div>
              <div className="flex-1">
                <ProgressBar 
                  value={result.score} 
                  color={getScoreColor(result.score)}
                />
              </div>
            </div>
          </div>

          {result.issues && result.issues.length > 0 && (
            <div>
              <h3 className="text-sm font-semibold text-gray-300 mb-2">Issues Found</h3>
              <div className="space-y-2 max-h-64 overflow-y-auto">
                {result.issues.map((issue, index) => (
                  <div
                    key={issue.id}
                    className={`bg-gray-900/50 rounded p-3 cursor-pointer transition-all ${
                      selectedIssue === index ? 'ring-2 ring-green-500' : 'hover:bg-gray-900/70'
                    }`}
                    onClick={() => setSelectedIssue(selectedIssue === index ? null : index)}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <Badge variant="default">{issue.type}</Badge>
                          <span className="text-sm text-red-400 font-mono">{issue.text}</span>
                        </div>
                        <p className="text-sm text-gray-400">{issue.message}</p>
                        {selectedIssue === index && (
                          <div className="mt-2 p-2 bg-green-600/10 border border-green-600/30 rounded">
                            <p className="text-sm text-green-400">
                              <span className="font-semibold">Suggestion:</span> {issue.suggestion}
                            </p>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {result.issues.length === 0 && (
            <div className="text-center py-4 text-green-400">
              <svg className="w-12 h-12 mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <p className="font-semibold">Excellent! No grammar issues detected.</p>
            </div>
          )}

          <div className="flex items-center justify-between text-xs text-gray-500">
            <span>Analysis completed in {result.analysisTime}ms</span>
            <span>{text.split(/\s+/).length} words analyzed</span>
          </div>
        </div>
      )}
    </Card>
  );
}
