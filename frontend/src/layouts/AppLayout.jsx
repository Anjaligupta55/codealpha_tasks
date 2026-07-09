import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Hash, Search } from 'lucide-react';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import GlobalSearchModal from '../components/GlobalSearchModal';

/**
 * Main Application Layout Component
 */
const AppLayout = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [rightOpen, setRightOpen] = useState(true);
  const [searchOpen, setSearchOpen] = useState(false);

  const toggleMobile = () => setMobileOpen(!mobileOpen);
  const toggleRight = () => setRightOpen(!rightOpen);

  return (
    <div className="h-screen w-screen flex overflow-hidden bg-neutral-50 dark:bg-neutral-955 text-neutral-550 dark:text-neutral-400 font-sans transition-colors duration-200">
      
      {/* 1. DESKTOP SIDEBAR */}
      <Sidebar className="hidden lg:flex" />

      {/* 2. MOBILE SIDEBAR DRAWER OVERLAY */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={toggleMobile}
              className="fixed inset-0 z-40 bg-neutral-950/40 backdrop-blur-[1px] lg:hidden"
            />
            {/* Drawer */}
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'tween', duration: 0.25 }}
              className="fixed top-0 bottom-0 left-0 z-50 w-72 max-w-[80vw] bg-white dark:bg-neutral-950 border-r border-neutral-200 dark:border-neutral-900 flex flex-col h-full lg:hidden"
            >
              <div className="h-14 border-b border-neutral-100 dark:border-neutral-900 flex items-center px-4 justify-between shrink-0">
                <span className="font-bold text-neutral-900 dark:text-white text-sm">ConnectHub Devs</span>
                <button 
                  onClick={toggleMobile}
                  className="p-1 rounded-md hover:bg-neutral-100 dark:hover:bg-neutral-900 text-neutral-500 dark:text-neutral-400 hover:text-neutral-800 dark:hover:text-white"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <div className="flex-1 overflow-y-auto p-4 space-y-6">
                <div>
                  <span className="block px-3 py-1 text-[10px] font-bold text-neutral-450 uppercase tracking-widest">Channels</span>
                  <div className="space-y-0.5 mt-2">
                    <a href="#" onClick={(e) => e.preventDefault()} className="flex items-center gap-2.5 px-3 py-2 text-sm font-semibold text-neutral-900 bg-neutral-50 dark:text-white dark:bg-neutral-900/40 rounded-md">
                      <Hash className="h-4 w-4 text-neutral-400" />
                      <span>general</span>
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* 3. MAIN WORKSPACE CONTAINER */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden h-full">
        {/* Header Navigation */}
        <Navbar 
          onMobileToggle={toggleMobile} 
          onRightToggle={toggleRight} 
          onSearchToggle={() => setSearchOpen(true)}
        />

        {/* Outer Workspace Shell */}
        <div className="flex-1 flex overflow-hidden min-w-0 h-full relative">
          
          {/* Scrollable Children Routing View */}
          <main className="flex-1 overflow-y-auto p-6 md:p-8 min-w-0 bg-neutral-50 dark:bg-neutral-955 transition-colors">
            <Outlet />
          </main>

          {/* 4. RIGHT DETAIL PANEL */}
          <AnimatePresence>
            {rightOpen && (
              <motion.aside
                initial={{ width: 0, opacity: 0 }}
                animate={{ width: 320, opacity: 1 }}
                exit={{ width: 0, opacity: 0 }}
                transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                className="bg-white dark:bg-neutral-955 border-l border-neutral-200/80 dark:border-neutral-900/80 flex flex-col h-full shrink-0 select-none z-10 overflow-hidden hidden sm:flex animate-none"
              >
                {/* Header */}
                <div className="h-14 border-b border-neutral-100 dark:border-neutral-900 flex items-center justify-between px-5 shrink-0">
                  <span className="text-sm font-semibold text-neutral-900 dark:text-white">Workspace Details</span>
                  <button 
                    onClick={toggleRight}
                    className="p-1 rounded-md hover:bg-neutral-100 dark:hover:bg-neutral-900 text-neutral-450 hover:text-neutral-800 dark:hover:text-white"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>
                {/* Content */}
                <div className="flex-1 overflow-y-auto p-5 space-y-6 text-xs leading-relaxed text-left">
                  <div>
                    <h4 className="font-bold text-neutral-400 uppercase tracking-widest mb-2.5">Workspace Channels</h4>
                    <p className="text-neutral-700 dark:text-neutral-300">Choose from channels list in the left sidebar huddle settings to start chatting with teammates.</p>
                  </div>
                </div>
              </motion.aside>
            )}
          </AnimatePresence>

        </div>
      </div>

      {/* Workspace wide Global Search Modal */}
      <GlobalSearchModal isOpen={searchOpen} onClose={() => setSearchOpen(false)} />

    </div>
  );
};

export default AppLayout;
