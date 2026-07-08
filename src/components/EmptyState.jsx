import React from 'react';
import { Inbox } from 'lucide-react';
import Button from './Button';

/**
 * Reusable EmptyState component
 */
const EmptyState = ({
  icon: Icon = Inbox,
  title = 'No records found',
  description = 'There is currently no data to display in this list.',
  actionText,
  onActionClick,
  className = '',
}) => {
  return (
    <div className={`flex flex-col items-center justify-center p-8 text-center max-w-sm mx-auto gap-4 select-none ${className}`}>
      
      {/* Icon frame */}
      <div className="h-12 w-12 rounded-full bg-neutral-100 dark:bg-neutral-900 border border-neutral-200/50 dark:border-neutral-800 flex items-center justify-center text-neutral-400 shrink-0">
        <Icon className="h-6 w-6" />
      </div>

      {/* Texts */}
      <div className="space-y-1.5">
        <h3 className="text-sm font-bold text-neutral-900 dark:text-white leading-tight">
          {title}
        </h3>
        <p className="text-xs text-neutral-450 leading-relaxed">
          {description}
        </p>
      </div>

      {/* CTA Button */}
      {actionText && onActionClick && (
        <Button variant="secondary" size="sm" onClick={onActionClick} className="text-xs font-semibold">
          {actionText}
        </Button>
      )}

    </div>
  );
};

export default EmptyState;
