'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Lightbulb, Loader2, TrendingUp, Target } from 'lucide-react';
import { useHistory } from '@/lib/contexts/HistoryContext';

interface BlogIdea {
  title: string;
  seoScore: number;
  difficulty: string;
  estimatedTraffic: number;
  keywords: string[];
}

interface BlogIdeasResult {
  topic: string;
  ideas: BlogIdea[];
  metrics: {
    totalIdeas: number;
    averageSEOScore: number;
  };
}

export default function BlogIdeasPage() {
  const [topic, setTopic] = useState('');
  const [keywords, setKeywords] = useState('');
  const [count, setCount] = useState(10);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<BlogIdeasResult | null>(null);
  const { addToHistory } = useHistory();

  const handleGenerate = async () => {
    if (!topic.trim()) return;

    setLoading(true);
    try {
      const response = await fetch('/api/blog-ideas', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ topic, keywords, count })
      });

      const data = await response.json();
      if (data.success) {
        setResult(data);
        addToHistory('Blog Ideas Generator', `Topic: ${topic}${keywords ? `, Keywords: ${keywords}` : ''}`, data);
      }
    } catch (error) {
      console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Easy': return 'text-green-500 bg-green-500/10';
      case 'Medium': return 'text-yellow-500 bg-yellow-500/10';
      case 'Hard': return 'text-red-500 bg-red-500/10';
      default: return 'text-gray-500 bg-gray-500/10';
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
          <div className="inline-block p-4 rounded-2xl bg-gradient-to-br from-yellow-500 to-amber-600 mb-4">
            <Lightbulb className="w-12 h-12 text-white" />
          </div>
          <h1 className="text-4xl lg:text-5xl font-bold mb-4 gradient-text">
            Blog Post Ideas Generator
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Generate creative, SEO-friendly blog post ideas tailored to your niche
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="glass p-6 rounded-2xl mb-8 space-y-4"
        >
          <div>
            <label className="block text-sm font-semibold mb-2">
              Main Topic or Niche
            </label>
            <input
              type="text"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              placeholder="e.g., Digital Marketing, Fitness, Technology..."
              className="w-full bg-background rounded-xl px-4 py-3 border border-border focus:border-primary focus:ring-4 focus:ring-primary/20 outline-none"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold mb-2">
              Keywords (comma-separated, optional)
            </label>
            <input
              type="text"
              value={keywords}
              onChange={(e) => setKeywords(e.target.value)}
              placeholder="e.g., SEO, content strategy, social media..."
              className="w-full bg-background rounded-xl px-4 py-3 border border-border focus:border-primary focus:ring-4 focus:ring-primary/20 outline-none"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold mb-2">
              Number of Ideas: {count}
            </label>
            <input
              type="range"
              min="5"
              max="15"
              value={count}
              onChange={(e) => setCount(parseInt(e.target.value))}
              className="w-full"
            />
          </div>

          <motion.button
            onClick={handleGenerate}
            disabled={loading || !topic.trim()}
            className="w-full px-6 py-3 rounded-xl bg-gradient-to-r from-yellow-600 to-amber-600 text-white font-semibold disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            {loading ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                Generating Ideas...
              </>
            ) : (
              <>
                <Lightbulb className="w-5 h-5" />
                Generate Ideas
              </>
            )}
          </motion.button>
        </motion.div>

        {result && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div className="glass p-6 rounded-xl">
                <div className="flex items-center gap-3">
                  <div className="p-3 rounded-lg bg-primary/10">
                    <Target className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold">{result.metrics.totalIdeas}</p>
                    <p className="text-sm text-muted-foreground">Ideas Generated</p>
                  </div>
                </div>
              </div>
              <div className="glass p-6 rounded-xl">
                <div className="flex items-center gap-3">
                  <div className="p-3 rounded-lg bg-green-500/10">
                    <TrendingUp className="w-6 h-6 text-green-500" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold">{result.metrics.averageSEOScore}%</p>
                    <p className="text-sm text-muted-foreground">Avg. SEO Score</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              {result.ideas.map((idea, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="glass p-6 rounded-2xl hover:shadow-xl transition-shadow"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold mb-3">{idea.title}</h3>
                      <div className="flex flex-wrap items-center gap-3">
                        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getDifficultyColor(idea.difficulty)}`}>
                          {idea.difficulty}
                        </span>
                        <span className="px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary">
                          SEO: {idea.seoScore}%
                        </span>
                        <span className="px-3 py-1 rounded-full text-xs font-semibold bg-cyan-500/10 text-cyan-500">
                          ~{idea.estimatedTraffic.toLocaleString()} visits/mo
                        </span>
                      </div>
                      <div className="mt-3 flex flex-wrap gap-2">
                        {idea.keywords.map((keyword, kidx) => (
                          <span key={kidx} className="text-xs px-2 py-1 rounded bg-secondary text-muted-foreground">
                            {keyword}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
