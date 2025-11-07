'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Loader2 } from 'lucide-react';
import { useHistory } from '@/lib/contexts/HistoryContext';

export default function RewordingPage() {
  const [text, setText] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);
  const { addToHistory } = useHistory();

  const handleReword = async () => {
    if (!text.trim()) return;
    setLoading(true);
    try {
      const response = await fetch('/api/rewording', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text })
      });
      const data = await response.json();
      if (data.success) {
        setResult(data);
        addToHistory('Rewording Tool', text, data);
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
          <div className="inline-block p-4 rounded-2xl bg-gradient-to-br from-lime-500 to-green-600 mb-4">
            <BookOpen className="w-12 h-12 text-white" />
          </div>
          <h1 className="text-4xl lg:text-5xl font-bold mb-4 gradient-text">Rewording Tool</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">Rephrase content to avoid plagiarism</p>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass p-6 rounded-2xl mb-8 space-y-4">
          <textarea value={text} onChange={(e) => setText(e.target.value)} placeholder="Enter text to reword..." className="w-full min-h-[200px] bg-background rounded-xl p-4 border border-border focus:border-primary focus:ring-4 focus:ring-primary/20 outline-none resize-y" />
          <motion.button onClick={handleReword} disabled={loading || !text.trim()} className="w-full px-6 py-3 rounded-xl bg-gradient-to-r from-lime-600 to-green-600 text-white font-semibold disabled:opacity-50 flex items-center justify-center gap-2" whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
            {loading ? <><Loader2 className="w-5 h-5 animate-spin" />Rewording...</> : <><BookOpen className="w-5 h-5" />Reword Text</>}
          </motion.button>
        </motion.div>
        {result && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="glass p-4 rounded-xl text-center">
                <p className="text-2xl font-bold">{result.metrics.wordsChanged}</p>
                <p className="text-xs text-muted-foreground">Words Changed</p>
              </div>
              <div className="glass p-4 rounded-xl text-center">
                <p className="text-2xl font-bold text-green-500">{result.metrics.uniquenessScore}%</p>
                <p className="text-xs text-muted-foreground">Uniqueness</p>
              </div>
              <div className="glass p-4 rounded-xl text-center">
                <p className="text-2xl font-bold text-cyan-500">{result.metrics.plagiarismReduction}%</p>
                <p className="text-xs text-muted-foreground">Plagiarism Reduction</p>
              </div>
              <div className="glass p-4 rounded-xl text-center">
                <p className="text-2xl font-bold">{result.metrics.originalWordCount}</p>
                <p className="text-xs text-muted-foreground">Total Words</p>
              </div>
            </div>
            <div className="glass p-6 rounded-2xl">
              <h3 className="text-xl font-semibold mb-4">Reworded Text</h3>
              <div className="bg-background rounded-xl p-4 border border-border">
                <p className="leading-relaxed">{result.rewordedText}</p>
              </div>
            </div>
            {result.changedWords.length > 0 && (
              <div className="glass p-6 rounded-2xl">
                <h3 className="text-xl font-semibold mb-4">Word Changes</h3>
                <div className="flex flex-wrap gap-3">
                  {result.changedWords.map((change: any, index: number) => (
                    <div key={index} className="bg-background rounded-lg px-4 py-2 border border-border">
                      <span className="text-red-500 line-through">{change.original}</span>
                      {' → '}
                      <span className="text-green-500 font-medium">{change.reworded}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </motion.div>
        )}
      </div>
    </div>
  );
}
