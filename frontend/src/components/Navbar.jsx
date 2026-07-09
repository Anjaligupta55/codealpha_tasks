import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Menu, Search, Bell, Sun, Moon, Settings, LogOut, User, Check } from 'lucide-react';
import Avatar from './Avatar';
import { useAuth } from '../context/AuthContext';

/**
 * Top Navbar component for ConnectHub
 */
const Navbar = ({ onMobileToggle, onRightToggle, onSearchToggle }) => {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const [dark, setDark] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);

  // Read theme on mount
  useEffect(() => {
    const isDark = document.documentElement.classList.contains('dark');
    setDark(isDark);
  }, []);

  const toggleTheme = () => {
    const html = document.documentElement;
    if (html.classList.contains('dark')) {
      html.classList.remove('dark');
      localStorage.setItem('theme', 'light');
      setDark(false);
    } else {
      html.classList.add('dark');
      localStorage.setItem('theme', 'dark');
      setDark(true);
    }
  };

  const handleLogout = async () => {
    const confirm = window.confirm('Are you sure you want to log out of ConnectHub?');
    if (confirm) {
      await logout();
      navigate('/login');
    }
  };

  return (
    <header className="h-14 border-b border-neutral-200/80 dark:border-neutral-900/80 bg-white dark:bg-neutral-950 px-4 flex items-center justify-between shrink-0 select-none z-10">
      
      {/* Left items: Mobile trigger & Breadcrumbs */}
      <div className="flex items-center gap-3 overflow-hidden">
        <button 
          onClick={onMobileToggle}
          className="p-1 rounded-md hover:bg-neutral-100 dark:hover:bg-neutral-900 text-neutral-500 dark:text-neutral-400 lg:hidden focus-ring"
        >
          <Menu className="h-5 w-5" />
        </button>

        {/* Breadcrumb Path */}
        <nav className="flex items-center gap-2 text-xs font-medium text-neutral-400 dark:text-neutral-550 overflow-hidden">
          <Link to="/app" className="hover:text-neutral-700 dark:hover:text-neutral-350 truncate">ConnectHub</Link>
          <span className="text-neutral-300 dark:text-neutral-700">/</span>
          <span className="text-neutral-900 dark:text-white font-semibold truncate">Dashboard</span>
        </nav>
      </div>

      {/* Center Search Input Trigger */}
      <div 
        onClick={onSearchToggle}
        className="hidden sm:block w-72 lg:w-96 max-w-lg relative cursor-pointer"
      >
        <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-neutral-400">
          <Search className="h-4 w-4" />
        </span>
        <input 
          type="text" 
          readOnly
          className="input-default pl-9 py-1.5 text-xs bg-neutral-50/50 hover:bg-neutral-50 border-neutral-200/80 cursor-pointer dark:bg-neutral-900/50 dark:border-neutral-800/80" 
          placeholder="Search workspace (⌘K)" 
        />
      </div>

      {/* Right User actions */}
      <div className="flex items-center gap-2 relative">
        
        {/* Theme Button */}
        <button 
          onClick={toggleTheme}
          className="p-1.5 rounded-md hover:bg-neutral-100 dark:hover:bg-neutral-900 text-neutral-455 hover:text-neutral-800 dark:hover:text-neutral-200 focus-ring"
          title="Toggle Theme"
        >
          {dark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
        </button>

        {/* Toggle Right Panel Settings Drawer */}
        <Link 
          to="/app/settings"
          className="p-1.5 rounded-md hover:bg-neutral-100 dark:hover:bg-neutral-900 text-neutral-455 hover:text-neutral-800 dark:hover:text-neutral-200 focus-ring"
          title="Workspace Settings"
        >
          <Settings className="h-5 w-5" />
        </Link>

        {/* Notifications Page Link */}
        <Link 
          to="/app/notifications"
          className="p-1.5 rounded-md hover:bg-neutral-100 dark:hover:bg-neutral-900 text-neutral-455 hover:text-neutral-800 dark:hover:text-neutral-200 focus-ring relative"
          title="Notifications Page"
        >
          <Bell className="h-5 w-5" />
          <span className="absolute top-1 right-1 block h-2 w-2 rounded-full bg-error-500 ring-2 ring-white dark:ring-neutral-950"></span>
        </Link>

        <div className="h-4 w-px bg-neutral-200 dark:bg-neutral-800 mx-1"></div>

        {/* User Profile dropdown */}
        <div className="relative">
          <button 
            onClick={() => {
              setProfileOpen(!profileOpen);
              setNotifOpen(false);
            }}
            className="avatar avatar-md cursor-pointer border border-neutral-200 dark:border-neutral-800 focus-ring relative"
          >
            <span className="avatar-fallback font-bold text-xs bg-brand-50 text-brand-900 dark:bg-brand-950/40 dark:text-brand-350">
              {user?.name ? user.name.split(' ').map(n => n[0]).join('').toUpperCase() : 'ME'}
            </span>
            <span className="avatar-status status-online ring-offset-2 ring-white"></span>
          </button>

          {profileOpen && (
            <div className="dropdown-menu absolute right-0 mt-2.5 w-56 shadow-xl z-30 block">
              <div className="p-3 border-b border-neutral-100 dark:border-neutral-800 flex flex-col gap-0.5">
                <span className="text-sm font-semibold text-neutral-900 dark:text-white">{user?.name || 'Developer'}</span>
                <span className="text-xs text-neutral-400 truncate">{user?.email || 'authenticated'}</span>
              </div>
              
              <Link 
                to="/app/profile" 
                onClick={() => setProfileOpen(false)}
                className="dropdown-item w-full flex items-center gap-2"
              >
                <User className="h-4 w-4 text-neutral-400" />
                <span>My Profile</span>
              </Link>
              
              <Link 
                to="/app/settings" 
                onClick={() => setProfileOpen(false)}
                className="dropdown-item w-full flex items-center gap-2"
              >
                <Settings className="h-4 w-4 text-neutral-400" />
                <span>Account Settings</span>
              </Link>

              <div className="dropdown-divider"></div>
              
              <button 
                onClick={() => {
                  setProfileOpen(false);
                  handleLogout();
                }}
                className="dropdown-item-danger w-full flex items-center gap-2"
              >
                <LogOut className="h-4 w-4" />
                <span>Log out</span>
              </button>
            </div>
          )}
        </div>

      </div>
    </header>
  );
};

export default Navbar;
