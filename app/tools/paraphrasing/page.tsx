'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { FileEdit, Loader2, Copy, Check } from 'lucide-react';
import { useHistory } from '@/lib/contexts/HistoryContext';

interface ParaphrasedVersion {
  mode: string;
  text: string;
  similarity: number;
}

interface ParaphrasingResult {
  originalText: string;
  paraphrasedVersions: ParaphrasedVersion[];
  metrics: {
    originalWordCount: number;
    averageSimilarity: number;
    readabilityScore: number;
  };
}

export default function ParaphrasingPage() {
  const [text, setText] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<ParaphrasingResult | null>(null);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);
  const { addToHistory } = useHistory();

  const handleParaphrase = async () => {
    if (!text.trim() || text.length < 20) return;

    setLoading(true);
    try {
      const response = await fetch('/api/paraphrasing', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text })
      });

      const data = await response.json();
      if (data.success) {
        setResult(data);
        addToHistory('Paraphrasing Tool', text, data);
      }
    } catch (error) {
      console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = (text: string, index: number) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-secondary/20">
      <div className="container mx-auto px-4 lg:px-8 py-8 lg:py-12 max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <div className="inline-block p-4 rounded-2xl bg-gradient-to-br from-cyan-500 to-blue-600 mb-4">
            <FileEdit className="w-12 h-12 text-white" />
          </div>
          <h1 className="text-4xl lg:text-5xl font-bold mb-4 gradient-text">
            Paraphrasing Tool
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Rewrite your content in multiple ways while preserving the original meaning
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="glass p-6 rounded-2xl mb-8"
        >
          <label className="block text-sm font-semibold mb-3">
            Enter text to paraphrase
          </label>
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Enter your text here and we'll provide multiple paraphrased versions..."
            className="w-full min-h-[150px] bg-background rounded-xl p-4 border border-border focus:border-primary focus:ring-4 focus:ring-primary/20 outline-none resize-y"
          />
          <div className="flex items-center justify-between mt-4">
            <p className="text-sm text-muted-foreground">
              {text.split(/\s+/).filter(w => w).length} words
            </p>
            <motion.button
              onClick={handleParaphrase}
              disabled={loading || text.length < 20}
              className="px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-600 to-blue-600 text-white font-semibold disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              {loading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Paraphrasing...
                </>
              ) : (
                <>
                  <FileEdit className="w-5 h-5" />
                  Paraphrase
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
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
              <div className="glass p-4 rounded-xl text-center">
                <p className="text-sm text-muted-foreground mb-1">Original Words</p>
                <p className="text-2xl font-bold">{result.metrics.originalWordCount}</p>
              </div>
              <div className="glass p-4 rounded-xl text-center">
                <p className="text-sm text-muted-foreground mb-1">Versions Generated</p>
                <p className="text-2xl font-bold">{result.paraphrasedVersions.length}</p>
              </div>
              <div className="glass p-4 rounded-xl text-center">
                <p className="text-sm text-muted-foreground mb-1">Readability</p>
                <p className="text-2xl font-bold">{result.metrics.readabilityScore}%</p>
              </div>
            </div>

            {result.paraphrasedVersions.map((version, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="glass p-6 rounded-2xl"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <span className="px-3 py-1 rounded-full bg-primary/10 text-primary font-semibold text-sm">
                      {version.mode}
                    </span>
                    <span className="text-sm text-muted-foreground">
                      {version.similarity}% similarity
                    </span>
                  </div>
                  <motion.button
                    onClick={() => copyToClipboard(version.text, index)}
                    className="p-2 rounded-lg hover:bg-secondary transition-colors"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    {copiedIndex === index ? (
                      <Check className="w-5 h-5 text-green-500" />
                    ) : (
                      <Copy className="w-5 h-5" />
                    )}
                  </motion.button>
                </div>
                <div className="bg-background rounded-xl p-4 border border-border">
                  <p className="leading-relaxed">{version.text}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}
      </div>
    </div>
  );
}
