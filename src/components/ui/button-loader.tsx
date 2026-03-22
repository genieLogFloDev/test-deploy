import React from 'react';
import { motion } from 'framer-motion';
import SimpleLoader from './simple-loader';
import { Button } from './button';
import { cn } from '@/lib/utils';

interface ButtonLoaderProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  isLoading?: boolean;
  loadingText?: string;
  children: React.ReactNode;
  loaderSize?: 'sm' | 'md';
  loaderColor?: 'primary' | 'secondary' | 'accent' | 'muted' | string;
}

const ButtonLoader = React.forwardRef<HTMLButtonElement, ButtonLoaderProps>(
  ({ 
    isLoading = false, 
    loadingText = 'Chargement...', 
    children, 
    loaderSize = 'sm', 
    loaderColor = 'primary',
    className,
    disabled,
    ...props 
  }, ref) => {
    return (
      <Button
        ref={ref}
        className={cn('relative', className)}
        disabled={disabled || isLoading}
        {...props}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ 
            opacity: isLoading ? 1 : 0,
            scale: isLoading ? 1 : 0.8
          }}
          transition={{ duration: 0.2 }}
          className="absolute inset-0 flex items-center justify-center"
        >
          <SimpleLoader size={loaderSize} color={loaderColor === 'primary' ? 'text-primary' : loaderColor === 'secondary' ? 'text-secondary' : loaderColor === 'accent' ? 'text-accent' : loaderColor === 'muted' ? 'text-muted-foreground' : loaderColor} />
        </motion.div>
        
        <motion.span
          initial={{ opacity: 1, scale: 1 }}
          animate={{ 
            opacity: isLoading ? 0 : 1,
            scale: isLoading ? 0.8 : 1
          }}
          transition={{ duration: 0.2 }}
          className={cn('flex items-center gap-2', isLoading && 'invisible')}
        >
          {children}
        </motion.span>
        
        {isLoading && (
          <span className="absolute opacity-0">
            {loadingText}
          </span>
        )}
      </Button>
    );
  }
);

ButtonLoader.displayName = 'ButtonLoader';

export default ButtonLoader;
