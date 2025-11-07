'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { RotateCw, Loader2 } from 'lucide-react';
import { useHistory } from '@/lib/contexts/HistoryContext';

export default function ParagraphRewriterPage() {
  const [paragraph, setParagraph] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);
  const { addToHistory } = useHistory();

  const handleRewrite = async () => {
    if (!paragraph.trim()) return;
    setLoading(true);
    try {
      const response = await fetch('/api/paragraph-rewriter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ paragraph })
      });
      const data = await response.json();
      if (data.success) {
        setResult(data);
        addToHistory('Paragraph Rewriter', paragraph, data);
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
          <div className="inline-block p-4 rounded-2xl bg-gradient-to-br from-orange-500 to-red-600 mb-4">
            <RotateCw className="w-12 h-12 text-white" />
          </div>
          <h1 className="text-4xl lg:text-5xl font-bold mb-4 gradient-text">Paragraph Rewriter</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">Enhance paragraphs while preserving context</p>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass p-6 rounded-2xl mb-8 space-y-4">
          <textarea value={paragraph} onChange={(e) => setParagraph(e.target.value)} placeholder="Enter paragraph to rewrite..." className="w-full min-h-[200px] bg-background rounded-xl p-4 border border-border focus:border-primary focus:ring-4 focus:ring-primary/20 outline-none resize-y" />
          <motion.button onClick={handleRewrite} disabled={loading || !paragraph.trim()} className="w-full px-6 py-3 rounded-xl bg-gradient-to-r from-orange-600 to-red-600 text-white font-semibold disabled:opacity-50 flex items-center justify-center gap-2" whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
            {loading ? <><Loader2 className="w-5 h-5 animate-spin" />Rewriting...</> : <><RotateCw className="w-5 h-5" />Rewrite Paragraph</>}
          </motion.button>
        </motion.div>
        {result && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
            {result.rewrittenVersions.map((version: any, index: number) => (
              <motion.div key={index} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.1 }} className="glass p-6 rounded-2xl">
                <div className="flex items-center gap-3 mb-4">
                  <span className="px-3 py-1 rounded-full bg-primary/10 text-primary font-semibold text-sm">{version.style}</span>
                  <span className="text-sm text-green-500">Improvement: {version.improvement}%</span>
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
