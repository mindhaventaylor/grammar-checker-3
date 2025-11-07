import React from 'react';

interface ProgressBarProps {
  value: number;
  max?: number;
  className?: string;
  color?: 'blue' | 'green' | 'yellow' | 'red';
}

export default function ProgressBar({ value, max = 100, className = '', color = 'blue' }: ProgressBarProps) {
  const percentage = (value / max) * 100;
  
  const colors = {
    blue: 'bg-blue-600',
    green: 'bg-green-600',
    yellow: 'bg-yellow-600',
    red: 'bg-red-600',
  };

  return (
    <div className={`w-full bg-gray-700 rounded-full h-2 overflow-hidden ${className}`}>
      <div
        className={`h-full ${colors[color]} transition-all duration-500 ease-out`}
        style={{ width: `${Math.min(percentage, 100)}%` }}
      />
    </div>
  );
}
