'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  Bot, Wand2, Type, FileText, FileEdit, RotateCw, PenTool,
  BookOpen, Lightbulb, TrendingUp, Heading, FileSignature,
  Search, Sparkles, Zap, Target
} from 'lucide-react';

interface Tool {
  name: string;
  path: string;
  icon: any;
  description: string;
  category: string;
  color: string;
}

const tools: Tool[] = [
  { name: 'AI Detector', path: '/tools/ai-detector', icon: Bot, description: 'Detect AI-generated content with advanced pattern recognition', category: 'AI Writing Tools', color: 'from-purple-500 to-indigo-600' },
  { name: 'AI Humanizer', path: '/tools/ai-humanizer', icon: Wand2, description: 'Transform AI text into natural, human-like writing', category: 'AI Writing Tools', color: 'from-indigo-500 to-purple-600' },
  { name: 'Grammar Checker', path: '/tools/grammar-checker', icon: Type, description: 'Check grammar, spelling, and punctuation errors', category: 'AI Writing Tools', color: 'from-green-500 to-emerald-600' },
  { name: 'Plagiarism Checker', path: '/tools/plagiarism-checker', icon: FileText, description: 'Detect plagiarism and ensure content originality', category: 'AI Writing Tools', color: 'from-blue-500 to-cyan-600' },
  { name: 'Paraphrasing Tool', path: '/tools/paraphrasing', icon: FileEdit, description: 'Rewrite content while maintaining meaning', category: 'AI Writing Tools', color: 'from-cyan-500 to-blue-600' },
  { name: 'Conclusion Generator', path: '/tools/conclusion-generator', icon: FileSignature, description: 'Generate powerful conclusions for your content', category: 'AI Writing Tools', color: 'from-violet-500 to-purple-600' },
  { name: 'Paragraph Generator', path: '/tools/paragraph-generator', icon: FileText, description: 'Create well-structured paragraphs instantly', category: 'AI Writing Tools', color: 'from-pink-500 to-rose-600' },
  { name: 'Paragraph Rewriter', path: '/tools/paragraph-rewriter', icon: RotateCw, description: 'Enhance paragraphs while preserving context', category: 'AI Writing Tools', color: 'from-orange-500 to-red-600' },
  { name: 'Sentence Rewriter', path: '/tools/sentence-rewriter', icon: PenTool, description: 'Improve sentence clarity and style', category: 'AI Writing Tools', color: 'from-amber-500 to-orange-600' },
  { name: 'Rewording Tool', path: '/tools/rewording', icon: BookOpen, description: 'Rephrase content to avoid plagiarism', category: 'AI Writing Tools', color: 'from-lime-500 to-green-600' },
  { name: 'Text Summarizer', path: '/tools/text-summarizer', icon: FileText, description: 'Create concise summaries of long content', category: 'AI Writing Tools', color: 'from-teal-500 to-cyan-600' },
  { name: 'Blog Post Ideas', path: '/tools/blog-ideas', icon: Lightbulb, description: 'Generate creative and SEO-friendly blog topics', category: 'Marketing Tools', color: 'from-yellow-500 to-amber-600' },
  { name: 'Content Ideas', path: '/tools/content-ideas', icon: TrendingUp, description: 'Brainstorm fresh content ideas for your audience', category: 'Marketing Tools', color: 'from-emerald-500 to-teal-600' },
  { name: 'Blog Title Generator', path: '/tools/blog-title', icon: Heading, description: 'Create attention-grabbing blog titles', category: 'Marketing Tools', color: 'from-sky-500 to-blue-600' },
  { name: 'Meta Description Generator', path: '/tools/meta-description', icon: FileSignature, description: 'Generate SEO-optimized meta descriptions', category: 'Marketing Tools', color: 'from-fuchsia-500 to-pink-600' },
];

export default function DashboardPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = ['All', ...new Set(tools.map(t => t.category))];

  const filteredTools = tools.filter(tool => {
    const matchesSearch = tool.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tool.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || tool.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.4
      }
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-secondary/20">
      <div className="container mx-auto px-4 lg:px-8 py-8 lg:py-12">
        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl lg:text-6xl font-bold mb-4">
            <span className="gradient-text">AI-Powered Writing Tools</span>
          </h1>
          <p className="text-lg lg:text-xl text-muted-foreground max-w-3xl mx-auto">
            Enhance your content creation with our comprehensive suite of AI writing and SEO tools
          </p>
        </motion.div>

        {/* Stats Cards */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12"
        >
          <div className="glass p-6 rounded-2xl">
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-xl bg-gradient-to-br from-purple-500 to-indigo-600">
                <Sparkles className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="text-2xl font-bold">{tools.length}</p>
                <p className="text-sm text-muted-foreground">AI Tools</p>
              </div>
            </div>
          </div>

          <div className="glass p-6 rounded-2xl">
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600">
                <Zap className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="text-2xl font-bold">Free</p>
                <p className="text-sm text-muted-foreground">Always Available</p>
              </div>
            </div>
          </div>

          <div className="glass p-6 rounded-2xl">
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600">
                <Target className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="text-2xl font-bold">100%</p>
                <p className="text-sm text-muted-foreground">Accurate Results</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Search and Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mb-8 space-y-4"
        >
          {/* Search Bar */}
          <div className="relative max-w-2xl mx-auto">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search tools..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-4 bg-card rounded-2xl border border-border focus:border-primary focus:ring-4 focus:ring-primary/20 outline-none text-lg"
            />
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-3">
            {categories.map(category => (
              <motion.button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-2 rounded-full font-medium transition-all ${
                  selectedCategory === category
                    ? 'bg-primary text-primary-foreground shadow-lg'
                    : 'bg-secondary hover:bg-accent'
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {category}
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* Tools Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {filteredTools.map((tool, index) => {
            const Icon = tool.icon;
            return (
              <motion.div key={index} variants={itemVariants}>
                <Link href={tool.path}>
                  <motion.div
                    className="group h-full glass p-6 rounded-2xl hover:shadow-2xl transition-all cursor-pointer"
                    whileHover={{ scale: 1.02, y: -5 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${tool.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                      <Icon className="w-7 h-7 text-white" />
                    </div>
                    <h3 className="text-xl font-semibold mb-2 group-hover:gradient-text transition-all">
                      {tool.name}
                    </h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {tool.description}
                    </p>
                    <div className="mt-4 flex items-center text-primary font-medium text-sm opacity-0 group-hover:opacity-100 transition-opacity">
                      Try it now
                      <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </div>
                  </motion.div>
                </Link>
              </motion.div>
            );
          })}
        </motion.div>

        {/* No Results */}
        {filteredTools.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20"
          >
            <p className="text-xl text-muted-foreground">No tools found matching your search.</p>
          </motion.div>
        )}
      </div>
    </div>
  );
}
