'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { FileSignature, Loader2, Copy, Check } from 'lucide-react';
import { useHistory } from '@/lib/contexts/HistoryContext';

export default function MetaDescriptionPage() {
  const [topic, setTopic] = useState('');
  const [keywords, setKeywords] = useState('');
  const [pageType, setPageType] = useState('Article');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);
  const { addToHistory } = useHistory();

  const handleGenerate = async () => {
    if (!topic.trim()) return;
    setLoading(true);
    try {
      const response = await fetch('/api/meta-description', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ topic, keywords, pageType })
      });
      const data = await response.json();
      if (data.success) {
        setResult(data);
        addToHistory('Meta Description Generator', `Topic: ${topic}${keywords ? `, Keywords: ${keywords}` : ''}`, data);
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
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-12">
          <div className="inline-block p-4 rounded-2xl bg-gradient-to-br from-fuchsia-500 to-pink-600 mb-4">
            <FileSignature className="w-12 h-12 text-white" />
          </div>
          <h1 className="text-4xl lg:text-5xl font-bold mb-4 gradient-text">Meta Description Generator</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">Generate SEO-optimized meta descriptions</p>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass p-6 rounded-2xl mb-8 space-y-4">
          <div>
            <label className="block text-sm font-semibold mb-2">Topic/Page Title</label>
            <input type="text" value={topic} onChange={(e) => setTopic(e.target.value)} placeholder="Enter your page topic..." className="w-full bg-background rounded-xl px-4 py-3 border border-border focus:border-primary focus:ring-4 focus:ring-primary/20 outline-none" />
          </div>
          <div>
            <label className="block text-sm font-semibold mb-2">Keywords (optional)</label>
            <input type="text" value={keywords} onChange={(e) => setKeywords(e.target.value)} placeholder="Comma-separated keywords..." className="w-full bg-background rounded-xl px-4 py-3 border border-border focus:border-primary focus:ring-4 focus:ring-primary/20 outline-none" />
          </div>
          <div>
            <label className="block text-sm font-semibold mb-2">Page Type</label>
            <select value={pageType} onChange={(e) => setPageType(e.target.value)} className="w-full bg-background rounded-xl px-4 py-3 border border-border focus:border-primary outline-none">
              <option>Article</option>
              <option>Product</option>
              <option>Service</option>
              <option>Homepage</option>
            </select>
          </div>
          <motion.button onClick={handleGenerate} disabled={loading || !topic.trim()} className="w-full px-6 py-3 rounded-xl bg-gradient-to-r from-fuchsia-600 to-pink-600 text-white font-semibold disabled:opacity-50 flex items-center justify-center gap-2" whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
            {loading ? <><Loader2 className="w-5 h-5 animate-spin" />Generating...</> : <><FileSignature className="w-5 h-5" />Generate Descriptions</>}
          </motion.button>
        </motion.div>
        {result && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
            {result.descriptions.map((desc: any, index: number) => (
              <motion.div key={index} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.1 }} className="glass p-6 rounded-2xl">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <span className="px-3 py-1 rounded-full bg-primary/10 text-primary font-semibold text-sm">{desc.type}</span>
                    <span className="text-sm text-green-500">Score: {desc.score}%</span>
                    <span className="text-sm text-muted-foreground">{desc.text.length} chars</span>
                  </div>
                  <motion.button onClick={() => copyToClipboard(desc.text, index)} className="p-2 rounded-lg hover:bg-secondary transition-colors" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                    {copiedIndex === index ? <Check className="w-5 h-5 text-green-500" /> : <Copy className="w-5 h-5" />}
                  </motion.button>
                </div>
                <div className="bg-background rounded-xl p-4 border border-border">
                  <p className="leading-relaxed">{desc.text}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}
      </div>
    </div>
  );
}
