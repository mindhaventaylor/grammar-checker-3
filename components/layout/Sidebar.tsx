'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Menu, X, Home, Wand2, TrendingUp, Settings, Search,
  Bot, Type, FileText, FileEdit, RotateCw, PenTool, 
  BookOpen, Lightbulb, Heading, FileSignature, ChevronRight
} from 'lucide-react';

interface Tool {
  name: string;
  path: string;
  icon: any;
  description: string;
}

interface ToolCategory {
  title: string;
  tools: Tool[];
}

const toolCategories: ToolCategory[] = [
  {
    title: 'AI Writing Tools',
    tools: [
      { name: 'AI Detector', path: '/tools/ai-detector', icon: Bot, description: 'Detect AI-generated content' },
      { name: 'AI Humanizer', path: '/tools/ai-humanizer', icon: Wand2, description: 'Make AI text more natural' },
      { name: 'Grammar Checker', path: '/tools/grammar-checker', icon: Type, description: 'Check grammar and spelling' },
      { name: 'Plagiarism Checker', path: '/tools/plagiarism-checker', icon: FileText, description: 'Detect plagiarism' },
      { name: 'Paraphrasing Tool', path: '/tools/paraphrasing', icon: FileEdit, description: 'Rewrite content' },
      { name: 'Conclusion Generator', path: '/tools/conclusion-generator', icon: FileSignature, description: 'Generate conclusions' },
      { name: 'Paragraph Generator', path: '/tools/paragraph-generator', icon: FileText, description: 'Create paragraphs' },
      { name: 'Paragraph Rewriter', path: '/tools/paragraph-rewriter', icon: RotateCw, description: 'Rewrite paragraphs' },
      { name: 'Sentence Rewriter', path: '/tools/sentence-rewriter', icon: PenTool, description: 'Improve sentences' },
      { name: 'Rewording Tool', path: '/tools/rewording', icon: BookOpen, description: 'Rephrase content' },
      { name: 'Text Summarizer', path: '/tools/text-summarizer', icon: FileText, description: 'Summarize text' },
    ]
  },
  {
    title: 'Marketing Tools',
    tools: [
      { name: 'Blog Post Ideas', path: '/tools/blog-ideas', icon: Lightbulb, description: 'Generate blog topics' },
      { name: 'Content Ideas', path: '/tools/content-ideas', icon: TrendingUp, description: 'Brainstorm content' },
      { name: 'Blog Title Generator', path: '/tools/blog-title', icon: Heading, description: 'Create catchy titles' },
      { name: 'Meta Description', path: '/tools/meta-description', icon: FileSignature, description: 'Generate meta tags' },
    ]
  }
];

export default function Sidebar() {
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const pathname = usePathname();

  const toggleSidebar = () => setIsOpen(!isOpen);

  const filteredCategories = toolCategories.map(category => ({
    ...category,
    tools: category.tools.filter(tool =>
      tool.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tool.description.toLowerCase().includes(searchQuery.toLowerCase())
    )
  })).filter(category => category.tools.length > 0);

  return (
    <>
      {/* Mobile Menu Button */}
      <motion.button
        onClick={toggleSidebar}
        className="fixed top-4 left-4 z-50 lg:hidden p-2 rounded-lg bg-card border border-border shadow-lg"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
      </motion.button>

      {/* Overlay for mobile */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={toggleSidebar}
            className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <motion.aside
        initial={false}
        animate={{
          x: isOpen ? 0 : '-100%',
        }}
        className="fixed top-0 left-0 h-full w-80 bg-card border-r border-border z-40 overflow-y-auto lg:translate-x-0 lg:static"
      >
        <div className="p-6 space-y-6">
          {/* Logo/Brand */}
          <div className="flex items-center gap-3 mb-8 pt-12 lg:pt-0">
            <div className="w-10 h-10 rounded-lg gradient-primary flex items-center justify-center">
              <Wand2 className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold gradient-text">ContentCraft</h1>
              <p className="text-xs text-muted-foreground">AI Writing Suite</p>
            </div>
          </div>

          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search tools..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-secondary rounded-lg border border-border focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none"
            />
          </div>

          {/* Home Link */}
          <Link
            href="/"
            className={`flex items-center gap-3 p-3 rounded-lg transition-colors ${
              pathname === '/' ? 'bg-primary text-primary-foreground' : 'hover:bg-secondary'
            }`}
            onClick={() => setIsOpen(false)}
          >
            <Home className="w-5 h-5" />
            <span className="font-medium">Dashboard</span>
          </Link>

          {/* Tool Categories */}
          <div className="space-y-6">
            {filteredCategories.map((category, idx) => (
              <div key={idx} className="space-y-2">
                <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider px-3">
                  {category.title}
                </h3>
                <nav className="space-y-1">
                  {category.tools.map((tool, toolIdx) => {
                    const Icon = tool.icon;
                    const isActive = pathname === tool.path;
                    
                    return (
                      <Link
                        key={toolIdx}
                        href={tool.path}
                        onClick={() => setIsOpen(false)}
                        className={`flex items-center gap-3 p-3 rounded-lg transition-all group ${
                          isActive 
                            ? 'bg-primary text-primary-foreground shadow-lg' 
                            : 'hover:bg-secondary hover:translate-x-1'
                        }`}
                      >
                        <Icon className="w-5 h-5 flex-shrink-0" />
                        <div className="flex-1 min-w-0">
                          <p className="font-medium truncate">{tool.name}</p>
                          <p className="text-xs opacity-70 truncate">{tool.description}</p>
                        </div>
                        {!isActive && (
                          <ChevronRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                        )}
                      </Link>
                    );
                  })}
                </nav>
              </div>
            ))}
          </div>
        </div>
      </motion.aside>
    </>
  );
}
