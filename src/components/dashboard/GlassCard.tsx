import React from 'react';
import { cn } from '../../lib/utils';

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  onClick?: () => void;
}

export const GlassCard: React.FC<GlassCardProps> = ({ 
  children, 
  className, 
  hover = true,
  onClick 
}) => {
  return (
    <div
      onClick={onClick}
      className={cn(
        'rounded-2xl bg-gradient-to-br from-white/5 to-white/10 backdrop-blur-xl',
        'border border-white/10 shadow-lg',
        hover && 'transition-all duration-300 hover:scale-[1.02] hover:shadow-xl hover:border-white/20 hover:from-white/10 hover:to-white/15',
        onClick && 'cursor-pointer',
        className
      )}
    >
      {children}
    </div>
  );
};
