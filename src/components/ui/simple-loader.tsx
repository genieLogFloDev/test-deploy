import React from 'react';
import { cn } from '@/lib/utils';

// Simple loader sans dépendances externes
const SimpleLoader = ({ 
  size = 'md', 
  className,
  color = 'text-primary' 
}: { 
  size?: 'sm' | 'md' | 'lg' | 'xl'; 
  className?: string; 
  color?: string;
}) => {
  const sizeClasses = {
    sm: 'w-4 h-4',
    md: 'w-6 h-6',
    lg: 'w-8 h-8',
    xl: 'w-12 h-12',
  };

  return (
    <div
      className={cn(
        'animate-spin rounded-full border-2 border-current border-t-transparent',
        sizeClasses[size],
        color,
        className
      )}
    />
  );
};

export default SimpleLoader;
