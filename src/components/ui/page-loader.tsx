import React from 'react';
import { motion } from 'framer-motion';
import Loader from './loader';
import { cn } from '@/lib/utils';

interface PageLoaderProps {
  message?: string;
  size?: 'lg' | 'xl';
  className?: string;
  fullScreen?: boolean;
}

const PageLoader = ({ message = 'Chargement...', size = 'xl', className, fullScreen = true }: PageLoaderProps) => {
  const containerClasses = fullScreen 
    ? 'min-h-screen flex items-center justify-center bg-background'
    : 'flex items-center justify-center py-12';

  return (
    <div className={cn(containerClasses, className)}>
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.3 }}
        className="text-center"
      >
        <Loader size={size} />
        {message && (
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mt-4 text-muted-foreground animate-pulse"
          >
            {message}
          </motion.p>
        )}
      </motion.div>
    </div>
  );
};

export default PageLoader;
