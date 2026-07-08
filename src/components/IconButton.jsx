import React from 'react';
import { Loader2 } from 'lucide-react';

/**
 * Reusable icon-only button component
 */
const IconButton = ({
  icon: Icon,
  variant = 'secondary',
  size = 'md',
  rounded = 'md',
  loading = false,
  disabled = false,
  onClick,
  className = '',
  'aria-label': ariaLabel,
  ...props
}) => {
  const variantClasses = {
    primary: 'bg-brand-500 text-white hover:bg-brand-600 border border-brand-600/10 shadow-sm',
    secondary: 'bg-white text-neutral-700 hover:bg-neutral-50 border border-neutral-200 shadow-sm dark:bg-neutral-900 dark:text-neutral-300 dark:border-neutral-800 dark:hover:bg-neutral-800',
    ghost: 'text-neutral-600 hover:bg-neutral-100 dark:text-neutral-400 dark:hover:bg-neutral-900',
    danger: 'bg-error-500 text-white hover:bg-error-600 border border-error-600/10 shadow-sm',
  };

  const sizeClasses = {
    xs: 'p-1 text-xs',
    sm: 'p-1.5 text-sm',
    md: 'p-2 text-sm',
    lg: 'p-2.5 text-base',
  };

  const roundedClasses = {
    md: 'rounded-md',
    lg: 'rounded-lg',
    full: 'rounded-full',
  };

  const buttonClasses = `inline-flex items-center justify-center transition-all duration-150 select-none disabled:opacity-50 disabled:pointer-events-none focus-ring ${
    variantClasses[variant] || 'bg-white'
  } ${sizeClasses[size] || 'p-2'} ${roundedClasses[rounded] || 'rounded-md'} ${className}`;

  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled || loading}
      className={buttonClasses}
      aria-label={ariaLabel}
      {...props}
    >
      {loading ? (
        <Loader2 className="h-4.5 w-4.5 animate-spin" />
      ) : (
        Icon && <Icon className="h-4.5 w-4.5 shrink-0" />
      )}
    </button>
  );
};

export default IconButton;
