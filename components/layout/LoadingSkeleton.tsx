import React from 'react';

interface LoadingSkeletonProps {
  className?: string;
}

export default function LoadingSkeleton({ className = '' }: LoadingSkeletonProps) {
  return (
    <div className={`space-y-8 ${className}`}>
      {/* Header Skeleton */}
      <div className="animate-pulse">
        <div className="h-12 bg-gray-700 rounded-lg w-3/4 mb-4"></div>
        <div className="h-6 bg-gray-700 rounded w-1/2"></div>
      </div>

      {/* Tool Cards Skeleton */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[1, 2, 3].map((i) => (
          <div key={i} className="animate-pulse">
            <div className="bg-gray-800 rounded-xl p-6 space-y-4">
              <div className="h-6 bg-gray-700 rounded w-3/4"></div>
              <div className="h-4 bg-gray-700 rounded w-full"></div>
              <div className="h-4 bg-gray-700 rounded w-5/6"></div>
            </div>
          </div>
        ))}
      </div>

      {/* Text Input Skeleton */}
      <div className="animate-pulse">
        <div className="bg-gray-800 rounded-xl p-6">
          <div className="h-4 bg-gray-700 rounded w-1/4 mb-4"></div>
          <div className="space-y-2">
            <div className="h-4 bg-gray-700 rounded w-full"></div>
            <div className="h-4 bg-gray-700 rounded w-full"></div>
            <div className="h-4 bg-gray-700 rounded w-3/4"></div>
          </div>
        </div>
      </div>
    </div>
  );
}
