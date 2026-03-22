import React from 'react';
import { motion } from 'framer-motion';
import Loader from './loader';
import { cn } from '@/lib/utils';

interface LoadingOverlayProps {
  isLoading: boolean;
  message?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
  children: React.ReactNode;
}

const LoadingOverlay = ({ isLoading, message, size = 'lg', className, children }: LoadingOverlayProps) => {
  return (
    <div className={cn('relative', className)}>
      {children}
      {isLoading && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="absolute inset-0 flex flex-col items-center justify-center bg-background/80 backdrop-blur-sm rounded-lg z-50"
        >
          <Loader size={size} />
          {message && (
            <p className="mt-3 text-sm text-muted-foreground animate-pulse">
              {message}
            </p>
          )}
        </motion.div>
      )}
    </div>
  );
};

export default LoadingOverlay;
