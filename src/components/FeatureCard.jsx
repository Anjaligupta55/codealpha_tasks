import React from 'react';
import Card from './Card';

/**
 * Reusable FeatureCard displaying platform benefit options
 */
const FeatureCard = ({
  icon: Icon,
  title,
  description,
  className = '',
}) => {
  return (
    <Card variant="flat" className={`p-6 flex flex-col gap-4 text-left ${className}`}>
      {Icon && (
        <div className="h-10 w-10 rounded-lg bg-brand-50 text-brand-600 dark:bg-brand-950/20 dark:text-brand-400 flex items-center justify-center shrink-0">
          <Icon className="h-5 w-5" />
        </div>
      )}
      <div>
        <h3 className="text-base font-semibold text-neutral-900 dark:text-white mb-2 leading-tight">
          {title}
        </h3>
        <p className="text-xs text-neutral-400 leading-relaxed">
          {description}
        </p>
      </div>
    </Card>
  );
};

export default FeatureCard;
