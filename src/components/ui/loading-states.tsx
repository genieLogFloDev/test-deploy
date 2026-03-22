import React from 'react';
import { motion } from 'framer-motion';
import { Loader, Spinner } from './index';
import { cn } from '@/lib/utils';

// Loading state for different contexts
export const AuthLoading = ({ message = 'Authentification...' }) => (
  <div className="flex flex-col items-center justify-center py-12">
    <Loader size="lg" />
    <p className="mt-4 text-muted-foreground animate-pulse">{message}</p>
  </div>
);

export const DataLoading = ({ message = 'Chargement des données...' }) => (
  <div className="flex flex-col items-center justify-center py-8">
    <Spinner size="md" variant="dots" />
    <p className="mt-3 text-sm text-muted-foreground">{message}</p>
  </div>
);

export const FormLoading = ({ message = 'Traitement en cours...' }) => (
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    className="flex items-center justify-center py-6"
  >
    <Loader size="sm" />
    <span className="ml-2 text-sm text-muted-foreground">{message}</span>
  </motion.div>
);

export const TableLoading = () => (
  <div className="space-y-3">
    {[1, 2, 3, 4, 5].map((i) => (
      <div key={i} className="flex items-center space-x-4">
        <div className="w-12 h-12 bg-muted rounded animate-pulse" />
        <div className="flex-1 space-y-2">
          <div className="h-4 bg-muted rounded animate-pulse w-3/4" />
          <div className="h-3 bg-muted rounded animate-pulse w-1/2" />
        </div>
      </div>
    ))}
  </div>
);

export const CardLoading = () => (
  <div className="space-y-4">
    <div className="h-6 bg-muted rounded animate-pulse w-1/3" />
    <div className="space-y-2">
      <div className="h-4 bg-muted rounded animate-pulse" />
      <div className="h-4 bg-muted rounded animate-pulse w-5/6" />
    </div>
    <div className="h-32 bg-muted rounded animate-pulse" />
  </div>
);

export const ListLoading = ({ items = 5 }) => (
  <div className="space-y-3">
    {Array.from({ length: items }).map((_, i) => (
      <div key={i} className="flex items-center space-x-3 p-3 border rounded">
        <div className="w-10 h-10 bg-muted rounded-full animate-pulse" />
        <div className="flex-1 space-y-2">
          <div className="h-4 bg-muted rounded animate-pulse w-1/4" />
          <div className="h-3 bg-muted rounded animate-pulse w-1/2" />
        </div>
      </div>
    ))}
  </div>
);

// Skeleton components
export const ProfileSkeleton = () => (
  <div className="flex items-center space-x-4">
    <div className="w-16 h-16 bg-muted rounded-full animate-pulse" />
    <div className="space-y-2">
      <div className="h-4 bg-muted rounded animate-pulse w-32" />
      <div className="h-3 bg-muted rounded animate-pulse w-48" />
    </div>
  </div>
);

export const CircuitCardSkeleton = () => (
  <div className="border rounded-lg overflow-hidden">
    <div className="h-48 bg-muted animate-pulse" />
    <div className="p-4 space-y-3">
      <div className="h-6 bg-muted rounded animate-pulse w-3/4" />
      <div className="h-4 bg-muted rounded animate-pulse w-full" />
      <div className="h-4 bg-muted rounded animate-pulse w-2/3" />
      <div className="flex justify-between items-center">
        <div className="h-6 bg-muted rounded animate-pulse w-20" />
        <div className="h-8 bg-muted rounded animate-pulse w-24" />
      </div>
    </div>
  </div>
);

export const BookingSkeleton = () => (
  <div className="border rounded-lg p-4 space-y-4">
    <div className="flex justify-between items-start">
      <div className="space-y-2">
        <div className="h-5 bg-muted rounded animate-pulse w-48" />
        <div className="h-4 bg-muted rounded animate-pulse w-32" />
      </div>
      <div className="h-6 bg-muted rounded animate-pulse w-20" />
    </div>
    <div className="grid grid-cols-4 gap-4">
      {[1, 2, 3, 4].map(i => (
        <div key={i} className="space-y-1">
          <div className="h-3 bg-muted rounded animate-pulse w-16" />
          <div className="h-4 bg-muted rounded animate-pulse w-20" />
        </div>
      ))}
    </div>
  </div>
);

// Loading overlay for specific components
export const ComponentLoading = ({ 
  isLoading, 
  children, 
  message = 'Chargement...',
  className 
}: { 
  isLoading: boolean; 
  children: React.ReactNode; 
  message?: string; 
  className?: string; 
}) => (
  <div className={cn('relative', className)}>
    {children}
    {isLoading && (
      <div className="absolute inset-0 flex items-center justify-center bg-background/50 backdrop-blur-sm rounded-lg">
        <div className="text-center">
          <Loader size="md" />
          <p className="mt-2 text-sm text-muted-foreground">{message}</p>
        </div>
      </div>
    )}
  </div>
);

export default {
  AuthLoading,
  DataLoading,
  FormLoading,
  TableLoading,
  CardLoading,
  ListLoading,
  ProfileSkeleton,
  CircuitCardSkeleton,
  BookingSkeleton,
  ComponentLoading,
};
