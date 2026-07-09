import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { User, Settings, LogOut } from 'lucide-react';
import Avatar from './Avatar';

/**
 * Reusable animated UserMenu settings dropdown menu
 */
const UserMenu = ({
  isOpen = false,
  onClose,
  userName = 'User',
  userEmail = 'user@domain.com',
  avatarSrc,
  onLogout,
  onProfile,
  onSettings,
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
            className={`dropdown-menu absolute right-0 mt-2.5 w-56 shadow-xl z-35 block text-left ${className}`}
          >
            {/* Header info */}
            <div className="p-3 border-b border-neutral-100 dark:border-neutral-800 flex flex-col gap-0.5 select-none">
              <span className="text-sm font-bold text-neutral-900 dark:text-white leading-tight">
                {userName}
              </span>
              <span className="text-xs text-neutral-400 truncate leading-none">
                {userEmail}
              </span>
            </div>

            <span className="dropdown-label select-none">Settings</span>

            {/* Profile Action */}
            <button 
              onClick={() => {
                if (onProfile) onProfile();
                onClose();
              }}
              className="dropdown-item"
            >
              <User className="h-4 w-4 text-neutral-400" />
              <span>My Profile</span>
            </button>

            {/* Settings Action */}
            <button 
              onClick={() => {
                if (onSettings) onSettings();
                onClose();
              }}
              className="dropdown-item"
            >
              <Settings className="h-4 w-4 text-neutral-400" />
              <span>Preferences</span>
            </button>

            <div className="dropdown-divider" />

            {/* Logout Action */}
            <button 
              onClick={() => {
                if (onLogout) onLogout();
                onClose();
              }}
              className="dropdown-item-danger"
            >
              <LogOut className="h-4 w-4" />
              <span>Log out</span>
            </button>

          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default UserMenu;
