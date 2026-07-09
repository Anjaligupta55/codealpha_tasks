import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ChevronLeft, ChevronRight, Hash, MessageSquare, Radio, 
  Settings, LayoutDashboard, Palette, FolderOpen, Users, History, 
  Sparkles, User, Bell
} from 'lucide-react';

/**
 * Collapsible Navigation Sidebar with active path highlighting
 */
const Sidebar = ({ className = '' }) => {
  const [collapsed, setCollapsed] = useState(false);
  const location = useLocation();

  const toggleSidebar = () => {
    setCollapsed(!collapsed);
  };

  // ConnectHub App Navigation Link configuration
  const navigationItems = [
    { label: 'Dashboard', path: '/app', icon: LayoutDashboard },
    { label: 'Huddle Room', path: '/room', icon: Radio },
    { label: 'Whiteboard', path: '/app/whiteboard', icon: Palette },
    { label: 'File Sharing', path: '/app/files', icon: FolderOpen },
    { label: 'Team Chat', path: '/app/chat', icon: MessageSquare },
    { label: 'Participants', path: '/app/participants', icon: Users },
    { label: 'Meeting History', path: '/app/history', icon: History },
    { label: 'Profile', path: '/app/profile', icon: User },
    { label: 'Notifications', path: '/app/notifications', icon: Bell },
    { label: 'Settings', path: '/app/settings', icon: Settings },
  ];

  const channels = ['general', 'announcements', 'design-system'];

  return (
    <motion.aside
      animate={{ width: collapsed ? 72 : 240 }}
      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
      className={`bg-white dark:bg-neutral-955 border-r border-neutral-200/80 dark:border-neutral-900/80 flex flex-col h-full select-none shrink-0 z-20 overflow-hidden ${className}`}
    >
      {/* Workspace Header */}
      <div className="h-14 border-b border-neutral-100 dark:border-neutral-900 flex items-center px-4 justify-between shrink-0 bg-neutral-50/10 dark:bg-neutral-950">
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
        
        {/* Navigation Items */}
        <div className="space-y-1">
          {navigationItems.map((item, index) => {
            // Check active match
            const isActive = location.pathname === item.path;
            
            return (
              <Link
                key={index}
                to={item.path}
                className={`flex items-center gap-2.5 px-3 py-2 text-sm font-semibold rounded-md transition-colors group relative ${
                  isActive
                    ? 'text-brand-500 bg-brand-500/10 dark:bg-brand-500/15'
                    : 'text-neutral-700 hover:bg-neutral-100/70 hover:text-neutral-900 dark:text-neutral-300 dark:hover:bg-neutral-900/80 dark:hover:text-neutral-100'
                }`}
              >
                <item.icon className={`h-4.5 w-4.5 shrink-0 transition-colors ${
                  isActive
                    ? 'text-brand-500'
                    : 'text-neutral-400 group-hover:text-neutral-600 dark:group-hover:text-neutral-200'
                }`} />
                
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
                
                {/* Active indicator dot */}
                {isActive && collapsed && (
                  <span className="absolute right-2.5 h-1.5 w-1.5 rounded-full bg-brand-500" />
                )}
              </Link>
            );
          })}
        </div>

        {/* Channels */}
        <div>
          <div className="flex items-center justify-between px-3 py-1 text-[10px] font-bold text-neutral-405 uppercase tracking-widest h-6">
            {!collapsed && <span>Channels</span>}
            {collapsed && <hr className="border-t border-neutral-200 dark:border-neutral-800 w-6 mx-auto" />}
          </div>

          <div className="space-y-0.5 mt-1.5">
            {channels.map((chan, index) => {
              const isActive = location.search === `?channel=${chan}` || (chan === 'general' && location.pathname === '/app/chat' && !location.search);
              return (
                <Link
                  key={index}
                  to={`/app/chat?channel=${chan}`}
                  className={`flex items-center gap-2.5 px-3 py-1.5 text-xs rounded-md transition-colors font-semibold ${
                    isActive
                      ? 'text-brand-500 bg-brand-500/10 dark:bg-brand-500/15'
                      : 'text-neutral-650 dark:text-neutral-350 hover:bg-neutral-100/70 dark:hover:bg-neutral-900/80'
                  }`}
                >
                  <Hash className="h-3.5 w-3.5 text-neutral-455 shrink-0" />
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
                </Link>
              );
            })}
          </div>
        </div>

      </div>

      {/* Sidebar Footer settings / collapse button */}
      <div className="p-3 border-t border-neutral-100 dark:border-neutral-900 flex flex-col gap-1 shrink-0 bg-neutral-50/10 dark:bg-neutral-950">
        
        {/* Toggle Collapse */}
        <button
          onClick={toggleSidebar}
          className="flex items-center gap-2.5 px-3 py-2 text-sm font-semibold text-neutral-450 hover:bg-neutral-100/70 hover:text-neutral-900 dark:text-neutral-500 dark:hover:bg-neutral-900/80 dark:hover:text-neutral-100 rounded-md transition-colors text-left focus-ring"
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
