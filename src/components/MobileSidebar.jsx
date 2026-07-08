import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';

/**
 * Reusable slide-over MobileSidebar component
 */
const MobileSidebar = ({ isOpen, onClose, title = 'Navigation', children }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-40 bg-neutral-950/40 backdrop-blur-[1px] lg:hidden"
          />
          {/* Drawer Panel */}
          <motion.div
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ type: 'tween', duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="fixed top-0 bottom-0 left-0 z-50 w-72 max-w-[80vw] bg-white dark:bg-neutral-950 border-r border-neutral-200 dark:border-neutral-900 flex flex-col h-full lg:hidden"
          >
            <div className="h-14 border-b border-neutral-100 dark:border-neutral-900 flex items-center px-4 justify-between shrink-0">
              <span className="font-bold text-neutral-900 dark:text-white text-sm truncate">{title}</span>
              <button 
                onClick={onClose}
                className="p-1 rounded-md hover:bg-neutral-100 dark:hover:bg-neutral-900 text-neutral-500 dark:text-neutral-400 hover:text-neutral-800 dark:hover:text-white focus-ring"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {children}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default MobileSidebar;
