'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { PenTool, Loader2 } from 'lucide-react';
import { useHistory } from '@/lib/contexts/HistoryContext';

export default function SentenceRewriterPage() {
  const [sentence, setSentence] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);
  const { addToHistory } = useHistory();

  const handleRewrite = async () => {
    if (!sentence.trim()) return;
    setLoading(true);
    try {
      const response = await fetch('/api/sentence-rewriter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ sentence })
      });
      const data = await response.json();
      if (data.success) {
        setResult(data);
        addToHistory('Sentence Rewriter', sentence, data);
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
          <div className="inline-block p-4 rounded-2xl bg-gradient-to-br from-amber-500 to-orange-600 mb-4">
            <PenTool className="w-12 h-12 text-white" />
          </div>
          <h1 className="text-4xl lg:text-5xl font-bold mb-4 gradient-text">Sentence Rewriter</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">Improve sentence clarity and style</p>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass p-6 rounded-2xl mb-8 space-y-4">
          <textarea value={sentence} onChange={(e) => setSentence(e.target.value)} placeholder="Enter sentence to rewrite..." className="w-full min-h-[120px] bg-background rounded-xl p-4 border border-border focus:border-primary focus:ring-4 focus:ring-primary/20 outline-none resize-y" />
          <motion.button onClick={handleRewrite} disabled={loading || !sentence.trim()} className="w-full px-6 py-3 rounded-xl bg-gradient-to-r from-amber-600 to-orange-600 text-white font-semibold disabled:opacity-50 flex items-center justify-center gap-2" whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
            {loading ? <><Loader2 className="w-5 h-5 animate-spin" />Rewriting...</> : <><PenTool className="w-5 h-5" />Rewrite Sentence</>}
          </motion.button>
        </motion.div>
        {result && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {result.rewrittenSentences.map((s: any, index: number) => (
              <motion.div key={index} initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: index * 0.1 }} className="glass p-6 rounded-2xl">
                <div className="flex items-center gap-3 mb-4">
                  <span className="px-3 py-1 rounded-full bg-primary/10 text-primary font-semibold text-sm">{s.version}</span>
                  <span className="text-sm text-green-500">Score: {s.score}%</span>
                </div>
                <p className="leading-relaxed">{s.text}</p>
              </motion.div>
            ))}
          </motion.div>
        )}
      </div>
    </div>
  );
}
