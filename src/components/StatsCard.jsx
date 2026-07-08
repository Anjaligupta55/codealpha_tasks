import React from 'react';
import { ArrowUpRight, ArrowDownRight } from 'lucide-react';
import Card from './Card';

/**
 * Reusable StatsCard displaying analytics metric totals and trends
 */
const StatsCard = ({
  title,
  value,
  trend,
  trendType = 'up', // 'up' | 'down' | 'neutral'
  description,
  className = '',
}) => {
  return (
    <Card variant="default" className={`p-5 space-y-3.5 text-left ${className}`}>
      
      <div className="flex items-center justify-between">
        <span className="text-xs font-bold text-neutral-450 uppercase tracking-wider select-none">
          {title}
        </span>
        
        {trend && (
          <div className={`flex items-center gap-0.5 text-xs font-semibold select-none ${
            trendType === 'up' 
              ? 'text-success-600' 
              : trendType === 'down' 
                ? 'text-error-600' 
                : 'text-neutral-500'
          }`}>
            <span>{trend}</span>
            {trendType === 'up' && <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />}
            {trendType === 'down' && <ArrowDownRight className="h-3.5 w-3.5 shrink-0" />}
          </div>
        )}
      </div>

      <div className="space-y-1">
        <h2 className="text-2xl font-bold text-neutral-900 dark:text-white leading-none tracking-tight">
          {value}
        </h2>
        {description && (
          <p className="text-[11px] text-neutral-400 select-none leading-relaxed">
            {description}
          </p>
        )}
      </div>

    </Card>
  );
};

export default StatsCard;
