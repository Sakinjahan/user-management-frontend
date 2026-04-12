import React from 'react';
import { cn } from '../../lib/utils';

interface StatusBadgeProps {
  status: 'completed' | 'pending' | 'paused' | 'active';
  className?: string;
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({ status, className }) => {
  const styles = {
    completed: 'bg-green-500/20 text-green-400 border-green-500/30',
    pending: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
    paused: 'bg-gray-500/20 text-gray-400 border-gray-500/30',
    active: 'bg-blue-500/20 text-blue-400 border-blue-500/30'
  };

  return (
    <span
      className={cn(
        'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border',
        styles[status],
        className
      )}
    >
      {status.charAt(0).toUpperCase() + status.slice(1)}
    </span>
  );
};
