import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import Card from './Card';
import IconButton from './IconButton';

/**
 * Reusable animated Modal component using Framer Motion
 */
const Modal = ({
  isOpen = false,
  onClose,
  title,
  size = 'md', // 'sm' | 'md' | 'lg' | 'xl'
  children,
  className = '',
}) => {
  const sizeClasses = {
    sm: 'max-w-sm',
    md: 'max-w-md',
    lg: 'max-w-lg',
    xl: 'max-w-xl',
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4">
          
          {/* Backdrop overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-neutral-950/40 backdrop-blur-[2px]"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ scale: 0.95, opacity: 0, y: 15 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 15 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className={`w-full ${sizeClasses[size] || 'max-w-md'} z-50`}
          >
            <Card variant="default" className={`shadow-xl max-h-[90vh] flex flex-col overflow-hidden bg-white dark:bg-neutral-900 border-neutral-200/90 dark:border-neutral-900 ${className}`}>
              
              {/* Header */}
              {(title || onClose) && (
                <Card.Header className="flex items-center justify-between py-3.5 px-5 shrink-0">
                  {title && (
                    <h3 className="text-sm font-bold text-neutral-900 dark:text-white leading-tight">
                      {title}
                    </h3>
                  )}
                  {onClose && (
                    <IconButton 
                      icon={X} 
                      variant="ghost" 
                      size="sm" 
                      onClick={onClose} 
                      aria-label="Close Modal"
                    />
                  )}
                </Card.Header>
              )}

              {/* Body */}
              <div className="overflow-y-auto flex-1 p-5">
                {children}
              </div>

            </Card>
          </motion.div>

        </div>
      )}
    </AnimatePresence>
  );
};

export default Modal;
