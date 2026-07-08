import React from 'react';
import { motion } from 'framer-motion';

/**
 * Reusable animated ToggleSwitch component using Framer Motion
 */
const ToggleSwitch = ({
  checked = false,
  onChange,
  label,
  id,
  disabled = false,
  className = '',
}) => {
  const handleToggle = () => {
    if (!disabled && onChange) {
      onChange(!checked);
    }
  };

  return (
    <div className={`flex items-center gap-3 select-none text-left ${className}`}>
      <button
        id={id}
        type="button"
        role="switch"
        aria-checked={checked}
        disabled={disabled}
        onClick={handleToggle}
        className={`relative inline-flex h-5.5 w-10 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 focus-ring disabled:opacity-50 disabled:cursor-not-allowed ${
          checked ? 'bg-brand-500' : 'bg-neutral-200 dark:bg-neutral-800'
        }`}
      >
        <motion.span
          layout
          transition={{ type: 'spring', stiffness: 500, damping: 30 }}
          className={`pointer-events-none inline-block h-4.5 w-4.5 transform rounded-full bg-white shadow-md ring-0 ${
            checked ? 'ml-4.5' : 'ml-0'
          }`}
        />
      </button>
      {label && (
        <span className="text-xs font-medium text-neutral-700 dark:text-neutral-350 cursor-pointer" onClick={handleToggle}>
          {label}
        </span>
      )}
    </div>
  );
};

export default ToggleSwitch;
