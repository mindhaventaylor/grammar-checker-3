'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Wand2, Loader2, ArrowRight, TrendingUp, CheckCircle } from 'lucide-react';
import { useHistory } from '@/lib/contexts/HistoryContext';

interface Suggestion {
  type: string;
  original: string;
  humanized: string;
  reason: string;
}

interface HumanizeResult {
  originalText: string;
  humanizedText: string;
  originalScore: number;
  humanizedScore: number;
  improvement: number;
  suggestions: Suggestion[];
  metrics: {
    wordsChanged: number;
    readabilityImprovement: number;
    naturalness: number;
  };
}

export default function AIHumanizerPage() {
  const [text, setText] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<HumanizeResult | null>(null);
  const { addToHistory } = useHistory();

  const handleHumanize = async () => {
    if (!text.trim() || text.length < 50) return;

    setLoading(true);
    try {
      const response = await fetch('/api/ai-humanizer', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text })
      });

      const data = await response.json();
      if (data.success) {
        setResult(data);
        // Save to history
        addToHistory('AI Humanizer', text, {
          originalScore: data.originalScore,
          humanizedScore: data.humanizedScore,
          improvement: data.improvement
        });
      }
    } catch (error) {
      console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-secondary/20">
      <div className="container mx-auto px-4 lg:px-8 py-8 lg:py-12 max-w-7xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <div className="inline-block p-4 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 mb-4">
            <Wand2 className="w-12 h-12 text-white" />
          </div>
          <h1 className="text-4xl lg:text-5xl font-bold mb-4 gradient-text">
            AI Humanizer
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Transform AI-generated text into natural, human-like writing that feels authentic and engaging
          </p>
        </motion.div>

        {/* Input Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="glass p-6 rounded-2xl mb-8"
        >
          <label className="block text-sm font-semibold mb-3">
            Enter your AI-generated text
          </label>
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Paste your AI-generated text here to make it sound more natural and human-like..."
            className="w-full min-h-[200px] bg-background rounded-xl p-4 border border-border focus:border-primary focus:ring-4 focus:ring-primary/20 outline-none resize-y"
          />
          <div className="flex items-center justify-between mt-4">
            <p className="text-sm text-muted-foreground">
              {text.length} characters • {text.split(/\s+/).filter(w => w).length} words
            </p>
            <motion.button
              onClick={handleHumanize}
              disabled={loading || text.length < 50}
              className="px-6 py-3 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              {loading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Humanizing...
                </>
              ) : (
                <>
                  <Wand2 className="w-5 h-5" />
                  Humanize Text
                </>
              )}
            </motion.button>
          </div>
        </motion.div>

        {/* Results */}
        {result && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            {/* Score Comparison */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="glass p-6 rounded-2xl">
                <p className="text-sm text-muted-foreground mb-2">Original Score</p>
                <p className="text-3xl font-bold text-red-500">{result.originalScore}%</p>
                <p className="text-xs text-muted-foreground mt-1">AI-like</p>
              </div>
              <div className="glass p-6 rounded-2xl flex items-center justify-center">
                <ArrowRight className="w-8 h-8 text-primary" />
              </div>
              <div className="glass p-6 rounded-2xl">
                <p className="text-sm text-muted-foreground mb-2">Humanized Score</p>
                <p className="text-3xl font-bold text-green-500">{result.humanizedScore}%</p>
                <p className="text-xs text-muted-foreground mt-1">+{result.improvement}% improvement</p>
              </div>
            </div>

            {/* Humanized Text */}
            <div className="glass p-6 rounded-2xl">
              <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
                <CheckCircle className="w-6 h-6 text-green-500" />
                Humanized Version
              </h3>
              <div className="bg-background rounded-xl p-4 border border-border">
                <p className="text-foreground leading-relaxed">{result.humanizedText}</p>
              </div>
            </div>

            {/* Metrics */}
            <div className="glass p-6 rounded-2xl">
              <h3 className="text-xl font-semibold mb-4">Performance Metrics</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="flex items-center gap-3">
                  <div className="p-3 rounded-lg bg-primary/10">
                    <TrendingUp className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold">{result.metrics.wordsChanged}</p>
                    <p className="text-sm text-muted-foreground">Words Changed</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="p-3 rounded-lg bg-green-500/10">
                    <TrendingUp className="w-5 h-5 text-green-500" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold">+{result.metrics.readabilityImprovement}%</p>
                    <p className="text-sm text-muted-foreground">Readability</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="p-3 rounded-lg bg-cyan-500/10">
                    <TrendingUp className="w-5 h-5 text-cyan-500" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold">{result.metrics.naturalness}%</p>
                    <p className="text-sm text-muted-foreground">Naturalness</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Suggestions */}
            <div className="glass p-6 rounded-2xl">
              <h3 className="text-xl font-semibold mb-4">Key Changes</h3>
              <div className="space-y-3">
                {result.suggestions.map((suggestion, index) => (
                  <div key={index} className="bg-background rounded-xl p-4 border border-border">
                    <div className="flex items-start gap-3">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <span className="text-xs font-semibold px-2 py-1 rounded-full bg-primary/10 text-primary">
                            {suggestion.type}
                          </span>
                        </div>
                        <p className="text-sm mb-1">
                          <span className="line-through text-red-500">{suggestion.original}</span>
                          {' → '}
                          <span className="text-green-500 font-medium">{suggestion.humanized}</span>
                        </p>
                        <p className="text-xs text-muted-foreground">{suggestion.reason}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
