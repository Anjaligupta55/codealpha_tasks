import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

/**
 * Reusable Breadcrumbs component
 */
const Breadcrumb = ({ items = [], className = '' }) => {
  return (
    <nav className={`flex items-center gap-2 text-xs font-medium text-neutral-450 overflow-hidden ${className}`} aria-label="Breadcrumb">
      {items.map((item, index) => {
        const isLast = index === items.length - 1;
        
        return (
          <React.Fragment key={index}>
            {index > 0 && <ChevronRight className="h-3 w-3 text-neutral-300 dark:text-neutral-700 shrink-0" />}
            
            {isLast ? (
              <span className="text-neutral-900 dark:text-white font-semibold truncate">
                {item.label}
              </span>
            ) : (
              item.path ? (
                <Link to={item.path} className="hover:text-neutral-700 dark:hover:text-neutral-350 truncate">
                  {item.label}
                </Link>
              ) : (
                <span className="truncate">{item.label}</span>
              )
            )}
          </React.Fragment>
        );
      })}
    </nav>
  );
};

export default Breadcrumb;
