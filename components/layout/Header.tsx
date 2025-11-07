'use client';

import Link from 'next/link';
import ThemeToggle from './ThemeToggle';
import { Wand2, Github } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Header() {
  return (
    <motion.header 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="border-b border-border bg-card/80 backdrop-blur-xl sticky top-0 z-30"
    >
      <div className="container mx-auto px-4 lg:px-8 py-4">
        <div className="flex items-center justify-between">
          {/* Logo - Hidden on mobile when sidebar is present */}
          <Link href="/" className="hidden lg:flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg gradient-primary flex items-center justify-center">
              <Wand2 className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold gradient-text">ContentCraft</h1>
              <p className="text-xs text-muted-foreground">AI Writing Suite</p>
            </div>
          </Link>

          {/* Mobile spacing */}
          <div className="lg:hidden"></div>

          {/* Right side actions */}
          <div className="flex items-center gap-3">
            <ThemeToggle />
            <motion.a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-lg bg-secondary hover:bg-accent transition-colors"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              aria-label="GitHub"
            >
              <Github className="w-5 h-5" />
            </motion.a>
          </div>
        </div>
      </div>
    </motion.header>
  );
}
