import React from 'react';
import { Search } from 'lucide-react';

/**
 * Reusable SearchInput with prefix search icon and suffix keyboard shortcut indicator
 */
const SearchInput = React.forwardRef(({
  placeholder = 'Search...',
  shortcut = '⌘K',
  onChange,
  value,
  className = '',
  ...props
}, ref) => {
  return (
    <div className={`relative w-full text-left ${className}`}>
      <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-neutral-450">
        <Search className="h-4 w-4" />
      </span>
      <input
        type="text"
        ref={ref}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="input-default pl-9 pr-12 py-1.5 text-xs bg-neutral-50/50 hover:bg-neutral-50 border-neutral-200/80 focus:bg-white dark:bg-neutral-900/50 dark:border-neutral-800/80 dark:focus:bg-neutral-900"
        {...props}
      />
      {shortcut && (
        <span className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none select-none">
          <kbd className="text-[9px] font-semibold bg-neutral-100/80 dark:bg-neutral-800 text-neutral-500 px-1.5 py-0.5 rounded border border-neutral-200/40 dark:border-neutral-700/40 font-mono">
            {shortcut}
          </kbd>
        </span>
      )}
    </div>
  );
});

SearchInput.displayName = 'SearchInput';

export default SearchInput;
