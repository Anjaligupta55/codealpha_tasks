import React from 'react';

/**
 * Reusable Input field component for ConnectHub Form entries
 */
const Input = React.forwardRef(({
  label,
  id,
  type = 'text',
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
        <input
          id={id}
          type={type}
          ref={ref}
          className={`input-default ${error ? 'input-error' : ''} ${className}`}
          {...props}
        />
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

Input.displayName = 'Input';

export default Input;
