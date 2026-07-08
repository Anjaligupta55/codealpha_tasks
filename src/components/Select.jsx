import React from 'react';

/**
 * Reusable Select component
 */
const Select = React.forwardRef(({
  label,
  id,
  options = [],
  error,
  helperText,
  className = '',
  required = false,
  ...props
}, ref) => {
  return (
    <div className="space-y-1.5 w-full text-left">
      {label && (
        <label htmlFor={id} className="label-default">
          {label}
          {required && <span className="text-error-500 ml-0.5">*</span>}
        </label>
      )}
      
      <div className="relative">
        <select
          id={id}
          ref={ref}
          className={`select-default ${error ? 'input-error' : ''} ${className}`}
          {...props}
        >
          {options.map((opt, idx) => (
            <option key={idx} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      </div>

      {error && (
        <p className="text-xs text-error-500 font-semibold select-none">
          {error}
        </p>
      )}

      {!error && helperText && (
        <p className="helper-text select-none">
          {helperText}
        </p>
      )}
    </div>
  );
});

Select.displayName = 'Select';

export default Select;
