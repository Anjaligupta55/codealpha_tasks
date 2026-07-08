import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Hash, MessageSquare, Radio, Search, Settings } from 'lucide-react';

/**
 * Reusable collapsible Sidebar component with Framer Motion animations
 */
const Sidebar = ({ className = '' }) => {
  const [collapsed, setCollapsed] = useState(false);

  const toggleSidebar = () => {
    setCollapsed(!collapsed);
  };

  // Nav item list
  const primaryLinks = [
    { label: 'Quick Jump', icon: Search, shortcut: '⌘K' },
    { label: 'Threads', icon: MessageSquare },
    { label: 'Huddle Room', icon: Radio },
  ];

  const channels = ['general', 'announcements', 'design-system'];

  return (
    <motion.aside
      animate={{ width: collapsed ? 72 : 240 }}
      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
      className={`bg-white dark:bg-neutral-950 border-r border-neutral-200/80 dark:border-neutral-900/80 flex flex-col h-full select-none shrink-0 z-20 overflow-hidden ${className}`}
    >
      {/* Workspace Header */}
      <div className="h-14 border-b border-neutral-100 dark:border-neutral-900 flex items-center px-4 justify-between shrink-0">
        <div className="flex items-center gap-2.5 overflow-hidden">
          <div className="h-7 w-7 rounded bg-brand-500 flex items-center justify-center text-white font-bold text-sm shrink-0">
            C
          </div>
          <AnimatePresence initial={false}>
            {!collapsed && (
              <motion.span
                initial={{ opacity: 0, width: 0 }}
                animate={{ opacity: 1, width: 'auto' }}
                exit={{ opacity: 0, width: 0 }}
                transition={{ duration: 0.2 }}
                className="font-bold text-neutral-900 dark:text-white text-sm whitespace-nowrap"
              >
                ConnectHub Devs
              </motion.span>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Navigation Links Scroll Container */}
      <div className="flex-1 overflow-y-auto p-3 space-y-6">
        
        {/* Primary Links */}
        <div className="space-y-1">
          {primaryLinks.map((item, index) => (
            <a
              key={index}
              href="#"
              className="flex items-center gap-2.5 px-3 py-2 text-sm font-medium text-neutral-700 hover:bg-neutral-100/70 hover:text-neutral-900 dark:text-neutral-300 dark:hover:bg-neutral-900/80 dark:hover:text-neutral-100 rounded-md transition-colors group relative"
            >
              <item.icon className="h-5 w-5 text-neutral-400 shrink-0 group-hover:text-neutral-600 dark:group-hover:text-neutral-200" />
              <AnimatePresence initial={false}>
                {!collapsed && (
                  <motion.span
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="whitespace-nowrap"
                  >
                    {item.label}
                  </motion.span>
                )}
              </AnimatePresence>
              
              {!collapsed && item.shortcut && (
                <span className="ml-auto text-[10px] font-semibold bg-neutral-100 text-neutral-500 px-1.5 py-0.5 rounded-md dark:bg-neutral-900 dark:text-neutral-400 font-mono">
                  {item.shortcut}
                </span>
              )}
            </a>
          ))}
        </div>

        {/* Channels */}
        <div>
          <div className="flex items-center justify-between px-3 py-1 text-[10px] font-bold text-neutral-400 uppercase tracking-widest h-6">
            {!collapsed && <span>Channels</span>}
            {collapsed && <hr className="border-t border-neutral-200 dark:border-neutral-800 w-6 mx-auto" />}
          </div>

          <div className="space-y-0.5 mt-1.5">
            {channels.map((chan, index) => (
              <a
                key={index}
                href="#"
                className={`flex items-center gap-2.5 px-3 py-2 text-sm rounded-md transition-colors font-medium hover:bg-neutral-100/70 dark:hover:bg-neutral-900/80 ${
                  index === 0 
                    ? 'text-neutral-900 bg-neutral-100/50 dark:text-white dark:bg-neutral-900/40' 
                    : 'text-neutral-650 dark:text-neutral-350'
                }`}
              >
                <Hash className="h-4 w-4 text-neutral-400 shrink-0" />
                <AnimatePresence initial={false}>
                  {!collapsed && (
                    <motion.span
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="whitespace-nowrap"
                    >
                      {chan}
                    </motion.span>
                  )}
                </AnimatePresence>
              </a>
            ))}
          </div>
        </div>

      </div>

      {/* Sidebar Footer settings / collapse button */}
      <div className="p-3 border-t border-neutral-100 dark:border-neutral-900 flex flex-col gap-1 shrink-0">
        <a
          href="#"
          className="flex items-center gap-2.5 px-3 py-2 text-sm font-medium text-neutral-700 hover:bg-neutral-100/70 hover:text-neutral-900 dark:text-neutral-300 dark:hover:bg-neutral-900/80 dark:hover:text-neutral-100 rounded-md transition-colors group"
        >
          <Settings className="h-5 w-5 text-neutral-400 shrink-0 group-hover:text-neutral-600 dark:group-hover:text-neutral-200" />
          <AnimatePresence initial={false}>
            {!collapsed && (
              <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="whitespace-nowrap"
              >
                Settings
              </motion.span>
            )}
          </AnimatePresence>
        </a>

        {/* Toggle Collapse */}
        <button
          onClick={toggleSidebar}
          className="flex items-center gap-2.5 px-3 py-2 text-sm font-medium text-neutral-450 hover:bg-neutral-100/70 hover:text-neutral-900 dark:text-neutral-500 dark:hover:bg-neutral-900/80 dark:hover:text-neutral-100 rounded-md transition-colors text-left focus-ring"
        >
          {collapsed ? (
            <ChevronRight className="h-5 w-5 text-neutral-400 shrink-0" />
          ) : (
            <ChevronLeft className="h-5 w-5 text-neutral-400 shrink-0" />
          )}
          <AnimatePresence initial={false}>
            {!collapsed && (
              <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="whitespace-nowrap"
              >
                Collapse Sidebar
              </motion.span>
            )}
          </AnimatePresence>
        </button>
      </div>

    </motion.aside>
  );
};

export default Sidebar;
