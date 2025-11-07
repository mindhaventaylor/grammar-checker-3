'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { Heading, Loader2 } from 'lucide-react';
import { useHistory } from '@/lib/contexts/HistoryContext';

export default function BlogTitlePage() {
  const [topic, setTopic] = useState('');
  const [keywords, setKeywords] = useState('');
  const [tone, setTone] = useState('Professional');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);
  const { addToHistory } = useHistory();

  const handleGenerate = async () => {
    if (!topic.trim()) return;
    setLoading(true);
    try {
      const response = await fetch('/api/blog-title', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ topic, keywords, tone })
      });
      const data = await response.json();
      if (data.success) {
        setResult(data);
        addToHistory('Blog Title Generator', `Topic: ${topic}${keywords ? `, Keywords: ${keywords}` : ''}`, data);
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
          <div className="inline-block p-4 rounded-2xl bg-gradient-to-br from-sky-500 to-blue-600 mb-4">
            <Heading className="w-12 h-12 text-white" />
          </div>
          <h1 className="text-4xl lg:text-5xl font-bold mb-4 gradient-text">Blog Title Generator</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">Create attention-grabbing, SEO-optimized titles</p>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass p-6 rounded-2xl mb-8 space-y-4">
          <div>
            <label className="block text-sm font-semibold mb-2">Topic</label>
            <input type="text" value={topic} onChange={(e) => setTopic(e.target.value)} placeholder="Enter your blog topic..." className="w-full bg-background rounded-xl px-4 py-3 border border-border focus:border-primary focus:ring-4 focus:ring-primary/20 outline-none" />
          </div>
          <div>
            <label className="block text-sm font-semibold mb-2">Keywords (optional)</label>
            <input type="text" value={keywords} onChange={(e) => setKeywords(e.target.value)} placeholder="Comma-separated keywords..." className="w-full bg-background rounded-xl px-4 py-3 border border-border focus:border-primary focus:ring-4 focus:ring-primary/20 outline-none" />
          </div>
          <div>
            <label className="block text-sm font-semibold mb-2">Tone</label>
            <select value={tone} onChange={(e) => setTone(e.target.value)} className="w-full bg-background rounded-xl px-4 py-3 border border-border focus:border-primary outline-none">
              <option>Professional</option>
              <option>Casual</option>
              <option>Engaging</option>
              <option>Authoritative</option>
            </select>
          </div>
          <motion.button onClick={handleGenerate} disabled={loading || !topic.trim()} className="w-full px-6 py-3 rounded-xl bg-gradient-to-r from-sky-600 to-blue-600 text-white font-semibold disabled:opacity-50 flex items-center justify-center gap-2" whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
            {loading ? <><Loader2 className="w-5 h-5 animate-spin" />Generating...</> : <><Heading className="w-5 h-5" />Generate Titles</>}
          </motion.button>
        </motion.div>
        {result && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
            {result.titles.map((title: any, index: number) => (
              <motion.div key={index} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: index * 0.05 }} className="glass p-6 rounded-2xl hover:shadow-xl transition-shadow">
                <h3 className="text-lg font-semibold mb-3">{title.title}</h3>
                <div className="flex flex-wrap items-center gap-3">
                  <span className="px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary">SEO: {title.seoScore}%</span>
                  <span className="px-3 py-1 rounded-full text-xs font-semibold bg-green-500/10 text-green-500">Click Potential: {title.clickPotential}%</span>
                  <span className="px-3 py-1 rounded-full text-xs font-semibold bg-secondary text-muted-foreground">{title.characterCount} chars</span>
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}
      </div>
    </div>
  );
}
