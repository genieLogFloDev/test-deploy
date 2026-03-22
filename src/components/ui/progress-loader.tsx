import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface ProgressLoaderProps {
  progress?: number;
  message?: string;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  showPercentage?: boolean;
  color?: 'primary' | 'secondary' | 'accent' | 'muted';
}

const ProgressLoader = ({ 
  progress = 0, 
  message, 
  size = 'md', 
  className, 
  showPercentage = true,
  color = 'primary'
}: ProgressLoaderProps) => {
  const sizeClasses = {
    sm: 'h-1',
    md: 'h-2',
    lg: 'h-3',
  };

  const colorClasses = {
    primary: 'bg-primary',
    secondary: 'bg-secondary',
    accent: 'bg-accent',
    muted: 'bg-muted-foreground',
  };

  return (
    <div className={cn('w-full space-y-2', className)}>
      {message && (
        <div className="flex justify-between items-center text-sm">
          <span className="text-muted-foreground">{message}</span>
          {showPercentage && (
            <span className="text-muted-foreground font-mono">{Math.round(progress)}%</span>
          )}
        </div>
      )}
      
      <div className={cn('w-full bg-muted rounded-full overflow-hidden', sizeClasses[size])}>
        <motion.div
          className={cn('h-full rounded-full', colorClasses[color])}
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.3, ease: 'easeOut' }}
        />
      </div>
    </div>
  );
};

export default ProgressLoader;
