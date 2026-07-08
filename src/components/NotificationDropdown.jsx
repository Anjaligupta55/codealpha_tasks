import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bell, Info } from 'lucide-react';

/**
 * Reusable animated NotificationDropdown list component
 */
const NotificationDropdown = ({
  isOpen = false,
  onClose,
  items = [],
  onItemClick,
  className = '',
}) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Transparent Backdrop to close on click outside */}
          <div className="fixed inset-0 z-20" onClick={onClose} />
          
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className={`dropdown-menu absolute right-0 mt-2.5 w-80 max-w-sm shadow-xl z-35 block text-left ${className}`}
          >
            {/* Header */}
            <div className="px-3.5 py-2.5 border-b border-neutral-100 dark:border-neutral-800 flex items-center justify-between select-none">
              <span className="text-xs font-bold text-neutral-900 dark:text-white leading-tight">
                Notifications
              </span>
              <span className="badge badge-brand text-[9px] font-semibold">
                {items.length} new
              </span>
            </div>

            {/* List */}
            <div className="max-h-60 overflow-y-auto p-1 divide-y divide-neutral-100/50 dark:divide-neutral-850/50">
              {items.length === 0 ? (
                <div className="py-6 text-center select-none space-y-1">
                  <Bell className="h-5 w-5 text-neutral-300 dark:text-neutral-700 mx-auto" />
                  <p className="text-[10px] text-neutral-400 font-medium">All caught up!</p>
                </div>
              ) : (
                items.map((item, idx) => (
                  <div
                    key={idx}
                    onClick={() => {
                      if (onItemClick) onItemClick(item);
                      onClose();
                    }}
                    className="p-2.5 flex items-start gap-2.5 hover:bg-neutral-50 dark:hover:bg-neutral-900 rounded-md transition-colors cursor-pointer"
                  >
                    <div className="h-7 w-7 rounded-full bg-brand-50 text-brand-600 dark:bg-brand-950/20 dark:text-brand-400 flex items-center justify-center shrink-0 select-none">
                      <Info className="h-4 w-4" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs text-neutral-800 dark:text-neutral-200 leading-normal">
                        {item.message}
                      </p>
                      <span className="block text-[9px] text-neutral-400 mt-0.5 font-mono select-none">
                        {item.time}
                      </span>
                    </div>
                  </div>
                ))
              )}
            </div>

          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default NotificationDropdown;
