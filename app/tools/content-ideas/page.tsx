'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, Loader2 } from 'lucide-react';
import { useHistory } from '@/lib/contexts/HistoryContext';

export default function ContentIdeasPage() {
  const [niche, setNiche] = useState('');
  const [audience, setAudience] = useState('');
  const [count, setCount] = useState(8);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);
  const { addToHistory } = useHistory();

  const handleGenerate = async () => {
    if (!niche.trim()) return;
    setLoading(true);
    try {
      const response = await fetch('/api/content-ideas', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ niche, audience, count })
      });
      const data = await response.json();
      if (data.success) {
        setResult(data);
        addToHistory('Content Ideas Generator', `Niche: ${niche}${audience ? `, Audience: ${audience}` : ''}`, data);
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
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-12">
          <div className="inline-block p-4 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 mb-4">
            <TrendingUp className="w-12 h-12 text-white" />
          </div>
          <h1 className="text-4xl lg:text-5xl font-bold mb-4 gradient-text">Content Ideas Generator</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">Brainstorm fresh content ideas for your audience</p>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass p-6 rounded-2xl mb-8 space-y-4">
          <div>
            <label className="block text-sm font-semibold mb-2">Niche</label>
            <input type="text" value={niche} onChange={(e) => setNiche(e.target.value)} placeholder="e.g., Fitness, Finance, Technology..." className="w-full bg-background rounded-xl px-4 py-3 border border-border focus:border-primary focus:ring-4 focus:ring-primary/20 outline-none" />
          </div>
          <div>
            <label className="block text-sm font-semibold mb-2">Target Audience (optional)</label>
            <input type="text" value={audience} onChange={(e) => setAudience(e.target.value)} placeholder="e.g., Beginners, Professionals..." className="w-full bg-background rounded-xl px-4 py-3 border border-border focus:border-primary focus:ring-4 focus:ring-primary/20 outline-none" />
          </div>
          <div>
            <label className="block text-sm font-semibold mb-2">Number of Ideas: {count}</label>
            <input type="range" min="4" max="12" value={count} onChange={(e) => setCount(parseInt(e.target.value))} className="w-full" />
          </div>
          <motion.button onClick={handleGenerate} disabled={loading || !niche.trim()} className="w-full px-6 py-3 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 text-white font-semibold disabled:opacity-50 flex items-center justify-center gap-2" whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
            {loading ? <><Loader2 className="w-5 h-5 animate-spin" />Generating...</> : <><TrendingUp className="w-5 h-5" />Generate Ideas</>}
          </motion.button>
        </motion.div>
        {result && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
            {result.ideas.map((idea: any, index: number) => (
              <motion.div key={index} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: index * 0.05 }} className="glass p-6 rounded-2xl">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold mb-2">{idea.title}</h3>
                    <div className="flex flex-wrap items-center gap-3 mb-3">
                      <span className="px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary">{idea.contentType}</span>
                      <span className="px-3 py-1 rounded-full text-xs font-semibold bg-cyan-500/10 text-cyan-500">{idea.platform}</span>
                      <span className="px-3 py-1 rounded-full text-xs font-semibold bg-green-500/10 text-green-500">{idea.engagementPotential}% engagement</span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {idea.suggestedKeywords.map((keyword: string, kidx: number) => (
                        <span key={kidx} className="text-xs px-2 py-1 rounded bg-secondary text-muted-foreground">{keyword}</span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}
      </div>
    </div>
  );
}
