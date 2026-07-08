import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Sun, Moon } from 'lucide-react';

/**
 * Reusable marketing Navbar component for ConnectHub Landing Page
 */
const LandingNavbar = () => {
  const [dark, setDark] = useState(false);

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

  return (
    <header className="sticky top-0 z-50 bg-white/80 dark:bg-neutral-955/80 border-b border-neutral-200/80 dark:border-neutral-900/80 backdrop-blur-md transition-colors select-none">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        
        {/* Logo */}
        <div className="flex items-center gap-6">
          <Link to="/" className="flex items-center gap-2.5">
            <div className="h-8 w-8 rounded-lg bg-brand-500 flex items-center justify-center text-white font-bold text-lg">C</div>
            <span className="font-bold text-neutral-900 dark:text-white text-base tracking-tight">ConnectHub</span>
          </Link>
          
          {/* Nav Links */}
          <nav className="hidden md:flex items-center gap-1">
            <a href="#features" className="px-3 py-1.5 text-sm font-medium text-neutral-500 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-white rounded-md transition-colors">Features</a>
            <a href="#how-it-works" class="px-3 py-1.5 text-sm font-medium text-neutral-500 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-white rounded-md transition-colors">How it works</a>
            <a href="#faq" class="px-3 py-1.5 text-sm font-medium text-neutral-500 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-white rounded-md transition-colors">FAQ</a>
          </nav>
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-3">
          {/* Theme Switcher */}
          <button 
            onClick={toggleTheme}
            className="p-2 rounded-md hover:bg-neutral-100 dark:hover:bg-neutral-900 text-neutral-450 hover:text-neutral-800 dark:hover:text-neutral-200 transition-colors focus-ring"
            aria-label="Toggle Dark Mode"
          >
            {dark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
          </button>

          <Link to="/app" className="btn btn-secondary btn-sm hidden sm:inline-flex">Sign In</Link>
          <Link to="/app" className="btn btn-primary btn-sm">Launch App</Link>
        </div>

      </div>
    </header>
  );
};

export default LandingNavbar;
