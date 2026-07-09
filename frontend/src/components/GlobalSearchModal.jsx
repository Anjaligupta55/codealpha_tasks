import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, X, Video, FileText, User, ArrowRight } from 'lucide-react';
import Card from './Card';

/**
 * Reusable modal for workspace-wide global search (Quick Jump)
 */
const GlobalSearchModal = ({ isOpen = false, onClose }) => {
  const navigate = useNavigate();
  const [query, setQuery] = useState('');

  // Handle hotkeys (⌘K or Ctrl+K)
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        if (isOpen) onClose();
        else onClose(); // parent handles toggle
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const searchResults = [
    { id: 1, name: 'Design System Sprint Sync', category: 'huddles', path: '/room', icon: Video },
    { id: 2, name: 'API Gateway Refactoring', category: 'huddles', path: '/room', icon: Video },
    { id: 3, name: 'database-schema.sql', category: 'files', path: '/app/files', icon: FileText },
    { id: 4, name: 'user-journey-flow.pdf', category: 'files', path: '/app/files', icon: FileText },
    { id: 5, name: 'Sarah Jenkins', category: 'teammates', path: '/app/participants', icon: User },
    { id: 6, name: 'Emily Watson', category: 'teammates', path: '/app/participants', icon: User },
  ];

  // Filter matching
  const matches = searchResults.filter(item => 
    item.name.toLowerCase().includes(query.toLowerCase())
  );

  const handleNavigate = (path) => {
    navigate(path);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-start justify-center p-6 pt-20 select-none bg-neutral-950/40 backdrop-blur-[1.5px]">
          {/* Backdrop click close */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-transparent"
            onClick={onClose}
          />

          <motion.div
            initial={{ opacity: 0, y: -15, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="w-full max-w-lg z-10"
          >
            <Card variant="default" className="border border-neutral-200 dark:border-neutral-900 bg-white dark:bg-neutral-900 p-4 shadow-2xl flex flex-col gap-4 text-left overflow-hidden">
              
              {/* Search Bar Input */}
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-neutral-400">
                  <Search className="h-4.5 w-4.5" />
                </span>
                <input
                  type="text"
                  placeholder="Jump to a room, file, or teammate... (Ctrl+K)"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  className="w-full input-default py-2.5 pl-10 pr-10 text-xs bg-neutral-50 dark:bg-neutral-950 border-neutral-200/80 dark:border-neutral-900/60"
                  autoFocus
                />
                <button 
                  onClick={onClose}
                  className="absolute inset-y-0 right-3 flex items-center text-[10px] font-bold text-neutral-400 hover:text-white"
                  title="Close search"
                >
                  <X className="h-4 w-4 shrink-0" />
                </button>
              </div>

              {/* Matching lists */}
              <div className="max-h-[300px] overflow-y-auto pr-1">
                {matches.length === 0 ? (
                  <div className="py-8 text-center text-xs text-neutral-450 select-none">
                    No matches found for "{query}"
                  </div>
                ) : (
                  <div className="space-y-4">
                    {/* Groups */}
                    {['huddles', 'files', 'teammates'].map((group) => {
                      const items = matches.filter(m => m.category === group);
                      if (items.length === 0) return null;

                      return (
                        <div key={group} className="space-y-1.5">
                          <span className="block text-[9px] font-bold text-neutral-450 uppercase tracking-widest leading-none select-none pl-2.5 mb-1">{group}</span>
                          <div className="divide-y divide-neutral-100 dark:divide-neutral-900">
                            {items.map((item) => {
                              const Icon = item.icon;
                              return (
                                <div
                                  key={item.id}
                                  onClick={() => handleNavigate(item.path)}
                                  className="flex items-center justify-between gap-3 p-2.5 hover:bg-neutral-50 dark:hover:bg-neutral-955/30 rounded-md cursor-pointer transition-colors"
                                >
                                  <div className="flex items-center gap-2.5 min-w-0">
                                    <span className="h-7 w-7 rounded bg-neutral-100 dark:bg-neutral-950 border border-neutral-200/40 dark:border-neutral-900 flex items-center justify-center text-neutral-500 shrink-0">
                                      <Icon className="h-4 w-4" />
                                    </span>
                                    <span className="text-xs font-semibold text-neutral-850 dark:text-neutral-200 truncate">{item.name}</span>
                                  </div>
                                  <ArrowRight className="h-3.5 w-3.5 text-neutral-300 dark:text-neutral-700 shrink-0" />
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Footer hotkeys indicator */}
              <div className="border-t border-neutral-100 dark:border-neutral-900 pt-3 text-[9px] text-neutral-450 select-none flex justify-between items-center leading-none">
                <span>Select result to jump directly to route workspace.</span>
                <span>ESC to close</span>
              </div>

            </Card>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default GlobalSearchModal;
