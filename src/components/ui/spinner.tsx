import React from 'react';
import { cn } from '@/lib/utils';

interface SpinnerProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
  variant?: 'default' | 'dots' | 'pulse' | 'bars';
  color?: 'primary' | 'secondary' | 'accent' | 'muted';
}

const Spinner = ({ size = 'md', className, variant = 'default', color = 'primary' }: SpinnerProps) => {
  const sizeClasses = {
    sm: 'w-4 h-4',
    md: 'w-6 h-6',
    lg: 'w-8 h-8',
    xl: 'w-12 h-12',
  };

  const colorClasses = {
    primary: 'bg-primary',
    secondary: 'bg-secondary',
    accent: 'bg-accent',
    muted: 'bg-muted-foreground',
  };

  if (variant === 'dots') {
    return (
      <div className={cn('flex gap-1', className)}>
        {[0, 1, 2].map((index) => (
          <div
            key={index}
            className={cn(
              'rounded-full animate-pulse',
              sizeClasses[size],
              colorClasses[color]
            )}
            style={{
              animationDelay: `${index * 0.2}s`,
            }}
          />
        ))}
      </div>
    );
  }

  if (variant === 'pulse') {
    return (
      <div
        className={cn(
          'rounded-full animate-ping',
          sizeClasses[size],
          colorClasses[color],
          className
        )}
      />
    );
  }

  if (variant === 'bars') {
    return (
      <div className={cn('flex gap-1 items-end', className)}>
        {[0, 1, 2, 3].map((index) => (
          <div
            key={index}
            className={cn(
              'rounded-sm animate-pulse',
              colorClasses[color],
              {
                'w-1 h-4': size === 'sm',
                'w-1.5 h-6': size === 'md',
                'w-2 h-8': size === 'lg',
                'w-3 h-12': size === 'xl',
              }
            )}
            style={{
              animationDelay: `${index * 0.1}s`,
              animationDuration: '1s',
            }}
          />
        ))}
      </div>
    );
  }

  // Default spinner
  return (
    <div
      className={cn(
        'animate-spin rounded-full border-2 border-current border-t-transparent',
        sizeClasses[size],
        colorClasses[color],
        className
      )}
    />
  );
};

export default Spinner;
