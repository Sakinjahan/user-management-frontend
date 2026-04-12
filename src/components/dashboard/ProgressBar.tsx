import React from 'react';
import { cn } from '../../lib/utils';

interface ProgressBarProps {
  progress: number;
  className?: string;
  animated?: boolean;
  color?: 'purple' | 'blue' | 'green' | 'yellow';
}

export const ProgressBar: React.FC<ProgressBarProps> = ({
  progress,
  className,
  animated = true,
  color = 'purple'
}) => {
  const colors = {
    purple: 'bg-gradient-to-r from-purple-600 to-purple-400',
    blue: 'bg-gradient-to-r from-blue-600 to-blue-400',
    green: 'bg-gradient-to-r from-green-600 to-green-400',
    yellow: 'bg-gradient-to-r from-yellow-600 to-yellow-400'
  };

  return (
    <div className={cn('w-full bg-gray-700/50 rounded-full h-2 overflow-hidden', className)}>
      <div
        className={cn('h-full rounded-full transition-all duration-500', colors[color])}
        style={{ width: `${Math.min(100, Math.max(0, progress))}%` }}
      >
        {animated && (
          <div className="w-full h-full animate-pulse bg-white/20" />
        )}
      </div>
    </div>
  );
};
