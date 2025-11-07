'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { FileText, Loader2, List } from 'lucide-react';
import { useHistory } from '@/lib/contexts/HistoryContext';

interface SummarizerResult {
  originalText: string;
  summary: string;
  bulletPoints: string[];
  metrics: {
    originalWordCount: number;
    summaryWordCount: number;
    compressionRatio: number;
    readabilityScore: number;
  };
}

export default function TextSummarizerPage() {
  const [text, setText] = useState('');
  const [summaryLength, setSummaryLength] = useState('medium');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<SummarizerResult | null>(null);
  const { addToHistory } = useHistory();

  const handleSummarize = async () => {
    if (!text.trim() || text.length < 100) return;

    setLoading(true);
    try {
      const response = await fetch('/api/text-summarizer', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text, summaryLength })
      });

      const data = await response.json();
      if (data.success) {
        setResult(data);
        addToHistory('Text Summarizer', text, data);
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
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <div className="inline-block p-4 rounded-2xl bg-gradient-to-br from-teal-500 to-cyan-600 mb-4">
            <FileText className="w-12 h-12 text-white" />
          </div>
          <h1 className="text-4xl lg:text-5xl font-bold mb-4 gradient-text">
            Text Summarizer
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Create concise summaries of long content while preserving key points
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass p-6 rounded-2xl mb-8 space-y-4"
        >
          <div>
            <label className="block text-sm font-semibold mb-3">
              Enter text to summarize
            </label>
            <textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Paste your long text here to generate a concise summary..."
              className="w-full min-h-[250px] bg-background rounded-xl p-4 border border-border focus:border-primary focus:ring-4 focus:ring-primary/20 outline-none resize-y"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold mb-2">
              Summary Length
            </label>
            <div className="flex gap-3">
              {['short', 'medium', 'long'].map((length) => (
                <button
                  key={length}
                  onClick={() => setSummaryLength(length)}
                  className={`flex-1 px-4 py-2 rounded-lg font-medium transition-all ${
                    summaryLength === length
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-secondary hover:bg-accent'
                  }`}
                >
                  {length.charAt(0).toUpperCase() + length.slice(1)}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between">
            <p className="text-sm text-muted-foreground">
              {text.split(/\s+/).filter(w => w).length} words
            </p>
            <motion.button
              onClick={handleSummarize}
              disabled={loading || text.length < 100}
              className="px-6 py-3 rounded-xl bg-gradient-to-r from-teal-600 to-cyan-600 text-white font-semibold disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              {loading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Summarizing...
                </>
              ) : (
                <>
                  <FileText className="w-5 h-5" />
                  Summarize
                </>
              )}
            </motion.button>
          </div>
        </motion.div>

        {result && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="glass p-4 rounded-xl text-center">
                <p className="text-2xl font-bold">{result.metrics.originalWordCount}</p>
                <p className="text-xs text-muted-foreground">Original Words</p>
              </div>
              <div className="glass p-4 rounded-xl text-center">
                <p className="text-2xl font-bold">{result.metrics.summaryWordCount}</p>
                <p className="text-xs text-muted-foreground">Summary Words</p>
              </div>
              <div className="glass p-4 rounded-xl text-center">
                <p className="text-2xl font-bold text-green-500">{result.metrics.compressionRatio}%</p>
                <p className="text-xs text-muted-foreground">Compression</p>
              </div>
              <div className="glass p-4 rounded-xl text-center">
                <p className="text-2xl font-bold">{result.metrics.readabilityScore}%</p>
                <p className="text-xs text-muted-foreground">Readability</p>
              </div>
            </div>

            <div className="glass p-6 rounded-2xl">
              <h3 className="text-xl font-semibold mb-4">Summary</h3>
              <div className="bg-background rounded-xl p-4 border border-border">
                <p className="leading-relaxed">{result.summary}</p>
              </div>
            </div>

            <div className="glass p-6 rounded-2xl">
              <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
                <List className="w-6 h-6" />
                Key Points
              </h3>
              <ul className="space-y-2">
                {result.bulletPoints.map((point, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <span className="flex-shrink-0 w-6 h-6 rounded-full bg-primary/10 text-primary flex items-center justify-center text-sm font-semibold mt-0.5">
                      {index + 1}
                    </span>
                    <p className="flex-1">{point}</p>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
