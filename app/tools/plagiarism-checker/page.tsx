'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { FileText, Loader2, ExternalLink } from 'lucide-react';
import { useHistory } from '@/lib/contexts/HistoryContext';

export default function PlagiarismCheckerPage() {
  const [text, setText] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);
  const { addToHistory } = useHistory();

  const handleCheck = async () => {
    if (!text.trim() || text.length < 50) return;
    setLoading(true);
    try {
      const response = await fetch('/api/plagiarism-check', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text })
      });
      const data = await response.json();
      if (data.success) {
        setResult(data);
        addToHistory('Plagiarism Checker', text, data);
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
          <div className="inline-block p-4 rounded-2xl bg-gradient-to-br from-blue-500 to-cyan-600 mb-4">
            <FileText className="w-12 h-12 text-white" />
          </div>
          <h1 className="text-4xl lg:text-5xl font-bold mb-4 gradient-text">Plagiarism Checker</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">Detect plagiarism and ensure content originality</p>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass p-6 rounded-2xl mb-8 space-y-4">
          <textarea value={text} onChange={(e) => setText(e.target.value)} placeholder="Paste your text to check for plagiarism..." className="w-full min-h-[250px] bg-background rounded-xl p-4 border border-border focus:border-primary focus:ring-4 focus:ring-primary/20 outline-none resize-y" />
          <div className="flex items-center justify-between">
            <p className="text-sm text-muted-foreground">{text.split(/\s+/).filter(w => w).length} words</p>
            <motion.button onClick={handleCheck} disabled={loading || text.length < 50} className="px-6 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-600 text-white font-semibold disabled:opacity-50 flex items-center gap-2" whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
              {loading ? <><Loader2 className="w-5 h-5 animate-spin" />Checking...</> : <><FileText className="w-5 h-5" />Check Plagiarism</>}
            </motion.button>
          </div>
        </motion.div>
        {result && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
            <div className="glass p-8 rounded-2xl text-center">
              <div className={`inline-flex items-center justify-center w-32 h-32 rounded-full mb-4 ${result.plagiarismPercentage > 15 ? 'bg-red-500/20' : 'bg-green-500/20'}`}>
                <span className={`text-4xl font-bold ${result.plagiarismPercentage > 15 ? 'text-red-500' : 'text-green-500'}`}>{result.plagiarismPercentage}%</span>
              </div>
              <h3 className="text-2xl font-bold mb-2">{result.status}</h3>
              <p className="text-muted-foreground">{result.uniquePercentage}% unique content</p>
            </div>
            {result.matches.length > 0 && (
              <div className="glass p-6 rounded-2xl">
                <h3 className="text-xl font-semibold mb-4">Matching Sources ({result.matches.length})</h3>
                <div className="space-y-3">
                  {result.matches.map((match: any, index: number) => (
                    <div key={index} className="bg-background rounded-lg p-4 border border-border">
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex-1">
                          <h4 className="font-semibold mb-2">{match.title}</h4>
                          <p className="text-sm text-muted-foreground mb-2">{match.url}</p>
                          <div className="flex items-center gap-3">
                            <span className="px-2 py-1 rounded text-xs font-semibold bg-red-500/10 text-red-500">{match.similarity}% match</span>
                            <span className="text-xs text-muted-foreground">{match.matchedWords} words matched</span>
                          </div>
                        </div>
                        <a href={match.url} target="_blank" rel="noopener noreferrer" className="p-2 rounded-lg hover:bg-secondary transition-colors">
                          <ExternalLink className="w-5 h-5" />
                        </a>
                      </div>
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
