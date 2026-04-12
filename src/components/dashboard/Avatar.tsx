import React from 'react';
import { cn } from '../../lib/utils';

interface AvatarProps {
  src?: string;
  name: string;
  size?: 'sm' | 'md' | 'lg';
  isActive?: boolean;
  className?: string;
}

export const Avatar: React.FC<AvatarProps> = ({ 
  src, 
  name, 
  size = 'md', 
  isActive = false,
  className 
}) => {
  const sizes = {
    sm: 'w-6 h-6 text-xs',
    md: 'w-8 h-8 text-sm',
    lg: 'w-10 h-10 text-base'
  };

  const colors = [
    'bg-purple-500',
    'bg-blue-500',
    'bg-green-500',
    'bg-yellow-500',
    'bg-pink-500',
    'bg-indigo-500'
  ];

  const colorIndex = name.charCodeAt(0) % colors.length;
  const initials = name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);

  return (
    <div className={cn('relative inline-block', className)}>
      <div
        className={cn(
          'rounded-full flex items-center justify-center text-white font-medium',
          sizes[size],
          !src && colors[colorIndex]
        )}
      >
        {src ? (
          <img src={src} alt={name} className="w-full h-full rounded-full object-cover" />
        ) : (
          initials
        )}
      </div>
      {isActive && (
        <span className={cn(
          'absolute bottom-0 right-0 block rounded-full ring-2 ring-gray-900',
          size === 'sm' ? 'w-2 h-2' : size === 'md' ? 'w-2.5 h-2.5' : 'w-3 h-3',
          'bg-green-400'
        )} />
      )}
    </div>
  );
};

interface AvatarGroupProps {
  users: Array<{ name: string; src?: string; isActive?: boolean }>;
  max?: number;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export const AvatarGroup: React.FC<AvatarGroupProps> = ({ 
  users, 
  max = 4, 
  size = 'md',
  className 
}) => {
  const displayedUsers = users.slice(0, max);
  const remaining = users.length - max;

  return (
    <div className={cn('flex -space-x-2', className)}>
      {displayedUsers.map((user, index) => (
        <Avatar
          key={index}
          name={user.name}
          src={user.src}
          isActive={user.isActive}
          size={size}
          className="ring-2 ring-gray-900"
        />
      ))}
      {remaining > 0 && (
        <div
          className={cn(
            'rounded-full bg-gray-700 flex items-center justify-center text-white text-xs font-medium ring-2 ring-gray-900',
            size === 'sm' ? 'w-6 h-6' : size === 'md' ? 'w-8 h-8' : 'w-10 h-10'
          )}
        >
          +{remaining}
        </div>
      )}
    </div>
  );
};
