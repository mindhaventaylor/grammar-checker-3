'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { Type, Loader2, AlertTriangle } from 'lucide-react';
import { useHistory } from '@/lib/contexts/HistoryContext';

export default function GrammarCheckerPage() {
  const [text, setText] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);
  const { addToHistory } = useHistory();

  const handleCheck = async () => {
    if (!text.trim()) return;
    setLoading(true);
    try {
      const response = await fetch('/api/grammar-check', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text })
      });
      const data = await response.json();
      if (data.success) {
        setResult(data);
        addToHistory('Grammar Checker', text, data);
      }
    } catch (error) {
      console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'error': return 'text-red-500 bg-red-500/10';
      case 'warning': return 'text-yellow-500 bg-yellow-500/10';
      default: return 'text-blue-500 bg-blue-500/10';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-secondary/20">
      <div className="container mx-auto px-4 lg:px-8 py-8 lg:py-12 max-w-7xl">
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-12">
          <div className="inline-block p-4 rounded-2xl bg-gradient-to-br from-green-500 to-emerald-600 mb-4">
            <Type className="w-12 h-12 text-white" />
          </div>
          <h1 className="text-4xl lg:text-5xl font-bold mb-4 gradient-text">Grammar Checker</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">Check grammar, spelling, and punctuation errors with intelligent suggestions</p>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass p-6 rounded-2xl mb-8 space-y-4">
          <textarea value={text} onChange={(e) => setText(e.target.value)} placeholder="Enter your text to check for grammar and spelling mistakes..." className="w-full min-h-[250px] bg-background rounded-xl p-4 border border-border focus:border-primary focus:ring-4 focus:ring-primary/20 outline-none resize-y" />
          <div className="flex items-center justify-between">
            <p className="text-sm text-muted-foreground">{text.split(/\s+/).filter(w => w).length} words</p>
            <motion.button onClick={handleCheck} disabled={loading || !text.trim()} className="px-6 py-3 rounded-xl bg-gradient-to-r from-green-600 to-emerald-600 text-white font-semibold disabled:opacity-50 flex items-center gap-2" whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
              {loading ? <><Loader2 className="w-5 h-5 animate-spin" />Checking...</> : <><Type className="w-5 h-5" />Check Grammar</>}
            </motion.button>
          </div>
        </motion.div>
        {result && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="glass p-6 rounded-xl text-center">
                <p className="text-3xl font-bold text-red-500">{result.issuesFound}</p>
                <p className="text-sm text-muted-foreground">Issues Found</p>
              </div>
              <div className="glass p-6 rounded-xl text-center">
                <p className="text-3xl font-bold">{result.score}%</p>
                <p className="text-sm text-muted-foreground">Grammar Score</p>
              </div>
              <div className="glass p-6 rounded-xl text-center">
                <p className="text-3xl font-bold text-green-500">{result.corrected}</p>
                <p className="text-sm text-muted-foreground">Suggestions</p>
              </div>
            </div>
            {result.issues.length > 0 && (
              <div className="glass p-6 rounded-2xl">
                <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
                  <AlertTriangle className="w-6 h-6 text-yellow-500" />
                  Issues & Suggestions
                </h3>
                <div className="space-y-3">
                  {result.issues.map((issue: any, index: number) => (
                    <div key={index} className="bg-background rounded-lg p-4 border border-border">
                      <div className="flex items-start gap-3">
                        <span className={`px-2 py-1 rounded text-xs font-semibold ${getSeverityColor(issue.severity)}`}>{issue.type}</span>
                        <div className="flex-1">
                          <p className="text-sm mb-2">
                            <span className="line-through text-red-500">{issue.text}</span>
                            {' → '}
                            <span className="text-green-500 font-medium">{issue.suggestion}</span>
                          </p>
                          <p className="text-xs text-muted-foreground">{issue.message}</p>
                        </div>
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
