'use client';

import { createContext, useContext, useEffect, useState, ReactNode } from 'react';

interface HistoryItem {
  id: string;
  tool: string;
  timestamp: number;
  input: string;
  result: any;
}

interface HistoryContextType {
  history: HistoryItem[];
  addToHistory: (tool: string, input: string, result: any) => void;
  clearHistory: () => void;
  deleteHistoryItem: (id: string) => void;
  getToolHistory: (tool: string) => HistoryItem[];
}

const HistoryContext = createContext<HistoryContextType | undefined>(undefined);

export function HistoryProvider({ children }: { children: ReactNode }) {
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const savedHistory = localStorage.getItem('contentcraft_history');
    if (savedHistory) {
      try {
        setHistory(JSON.parse(savedHistory));
      } catch (error) {
        console.error('Failed to parse history:', error);
      }
    }
  }, []);

  useEffect(() => {
    if (mounted && history.length > 0) {
      localStorage.setItem('contentcraft_history', JSON.stringify(history));
    }
  }, [history, mounted]);

  const addToHistory = (tool: string, input: string, result: any) => {
    const newItem: HistoryItem = {
      id: `${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      tool,
      timestamp: Date.now(),
      input: input.substring(0, 500), // Store first 500 chars
      result
    };

    setHistory(prev => {
      const updated = [newItem, ...prev];
      // Keep only last 50 items
      return updated.slice(0, 50);
    });
  };

  const clearHistory = () => {
    setHistory([]);
    localStorage.removeItem('contentcraft_history');
  };

  const deleteHistoryItem = (id: string) => {
    setHistory(prev => prev.filter(item => item.id !== id));
  };

  const getToolHistory = (tool: string) => {
    return history.filter(item => item.tool === tool);
  };

  if (!mounted) {
    return <>{children}</>;
  }

  return (
    <HistoryContext.Provider value={{ history, addToHistory, clearHistory, deleteHistoryItem, getToolHistory }}>
      {children}
    </HistoryContext.Provider>
  );
}

export function useHistory() {
  const context = useContext(HistoryContext);
  if (context === undefined) {
    // Return a default context to prevent errors during SSR
    return {
      history: [],
      addToHistory: () => {},
      clearHistory: () => {},
      deleteHistoryItem: () => {},
      getToolHistory: () => []
    };
  }
  return context;
}
