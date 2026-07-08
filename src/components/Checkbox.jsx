import React from 'react';

/**
 * Reusable Checkbox component
 */
const Checkbox = React.forwardRef(({
  label,
  id,
  checked,
  onChange,
  error,
  className = '',
  ...props
}, ref) => {
  return (
    <div className={`space-y-1 text-left ${className}`}>
      <label className="flex items-start gap-2 text-xs text-neutral-600 dark:text-neutral-400 cursor-pointer select-none">
        <input
          id={id}
          type="checkbox"
          ref={ref}
          checked={checked}
          onChange={onChange}
          className="checkbox-default mt-0.5 shrink-0"
          {...props}
        />
        {label && <span>{label}</span>}
      </label>
      {error && (
        <p className="text-xs text-error-500 font-semibold select-none pl-6">
          {error}
        </p>
      )}
    </div>
  );
});

Checkbox.displayName = 'Checkbox';

export default Checkbox;
