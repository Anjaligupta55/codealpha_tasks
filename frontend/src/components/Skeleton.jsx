import React from 'react';

/**
 * Reusable pulsing Skeleton Loader component
 */
const Skeleton = ({
  variant = 'text', // 'text' | 'circle' | 'rect'
  width = 'w-full',
  height = 'h-4',
  className = '',
}) => {
  const variantClasses = {
    text: 'rounded h-3',
    circle: 'rounded-full',
    rect: 'rounded-md',
  };

  return (
    <div
      className={`animate-pulse bg-neutral-200/70 dark:bg-neutral-800 shrink-0 ${
        variantClasses[variant] || 'rounded'
      } ${width} ${height} ${className}`}
    />
  );
};

// Layout templates for easy skeleton scaffolding
Skeleton.Card = ({ className = '' }) => (
  <div className={`card p-5 space-y-4 ${className}`}>
    <div className="flex items-center gap-3">
      <Skeleton variant="circle" width="w-10" height="h-10" />
      <div className="space-y-1.5 flex-1">
        <Skeleton variant="text" width="w-24" />
        <Skeleton variant="text" width="w-16" />
      </div>
    </div>
    <div className="space-y-2">
      <Skeleton variant="text" width="w-full" />
      <Skeleton variant="text" width="w-5/6" />
    </div>
  </div>
);

Skeleton.Card.displayName = 'Skeleton.Card';

export default Skeleton;
