import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, AlertTriangle, XCircle, Info, X } from 'lucide-react';

/**
 * Reusable animated Toast notification component using Framer Motion
 */
const Toast = ({
  isOpen = false,
  onClose,
  title,
  description,
  type = 'success', // 'success' | 'warning' | 'error' | 'info'
  duration = 4000,
}) => {
  // Auto close trigger
  useEffect(() => {
    if (isOpen && onClose && duration > 0) {
      const timer = setTimeout(onClose, duration);
      return () => clearTimeout(timer);
    }
  }, [isOpen, onClose, duration]);

  const getIcon = () => {
    switch (type) {
      case 'success':
        return <CheckCircle2 className="h-5 w-5 text-success-500 shrink-0" />;
      case 'warning':
        return <AlertTriangle className="h-5 w-5 text-warning-500 shrink-0" />;
      case 'error':
        return <XCircle className="h-5 w-5 text-error-500 shrink-0" />;
      default:
        return <Info className="h-5 w-5 text-info-500 shrink-0" />;
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.95 }}
          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="fixed bottom-5 right-5 z-50 flex items-start gap-3 w-80 max-w-sm p-4 bg-white dark:bg-neutral-900 border border-neutral-200/90 dark:border-neutral-800 rounded-lg shadow-lg text-left"
        >
          {getIcon()}
          
          <div className="flex-1 min-w-0 space-y-0.5 select-none">
            {title && (
              <span className="block text-xs font-bold text-neutral-900 dark:text-white leading-tight">
                {title}
              </span>
            )}
            {description && (
              <span className="block text-[11px] text-neutral-450 leading-relaxed">
                {description}
              </span>
            )}
          </div>

          {onClose && (
            <button
              onClick={onClose}
              className="text-neutral-400 hover:text-neutral-600 dark:hover:text-neutral-200 focus-ring rounded p-0.5 shrink-0"
              aria-label="Close Toast"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Toast;
