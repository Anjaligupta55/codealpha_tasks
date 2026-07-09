import React from 'react';
import { Loader2 } from 'lucide-react';

/**
 * Reusable Loader/Spinner feedback component
 */
const Loader = ({
  size = 'md', // 'sm' | 'md' | 'lg'
  label,
  className = '',
}) => {
  const sizeClasses = {
    sm: 'h-4 w-4',
    md: 'h-6 w-6',
    lg: 'h-8 w-8',
  };

  return (
    <div className={`flex flex-col items-center justify-center gap-2 select-none ${className}`}>
      <Loader2 className={`animate-spin text-brand-500 shrink-0 ${sizeClasses[size] || 'h-6 w-6'}`} />
      {label && (
        <span className="text-xs text-neutral-400 font-medium">
          {label}
        </span>
      )}
    </div>
  );
};

export default Loader;
