import React from 'react';
import { Link } from 'react-router-dom';

/**
 * Reusable Footer component for ConnectHub Landing Page
 */
const Footer = () => {
  return (
    <footer className="border-t border-neutral-200/80 dark:border-neutral-900 bg-white dark:bg-neutral-955 py-16 px-6 transition-colors select-none text-xs">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-5 gap-10">
        
        {/* Info & Newsletter */}
        <div className="md:col-span-2 space-y-4">
          <div className="flex items-center gap-2">
            <div className="h-6 w-6 rounded bg-brand-500 flex items-center justify-center text-white font-bold text-sm shrink-0">C</div>
            <span className="font-bold text-neutral-900 dark:text-white text-sm tracking-tight">ConnectHub</span>
          </div>
          <p className="text-neutral-450 leading-relaxed max-w-sm">Create meetings, collaborate, and resolve code loops together in real-time. Handcrafted for remote product teams.</p>
          
          <div className="flex flex-col gap-2 max-w-xs pt-2">
            <span className="font-semibold text-neutral-800 dark:text-neutral-200 text-[10px] uppercase tracking-wider block">Get product updates</span>
            <div className="flex gap-2">
              <input type="email" className="input-default py-1 px-3 text-[11px]" placeholder="you@domain.com" />
              <button className="btn btn-primary btn-sm px-4 shrink-0">Subscribe</button>
            </div>
          </div>
        </div>

        {/* Links tables */}
        <div className="space-y-3">
          <span className="font-semibold text-neutral-400 uppercase tracking-widest block text-[10px]">Product</span>
          <ul className="space-y-2">
            <li><a href="#features" className="text-neutral-500 hover:text-brand-500 dark:text-neutral-450 dark:hover:text-brand-400 font-medium">Features</a></li>
            <li><a href="#" className="text-neutral-500 hover:text-brand-500 dark:text-neutral-450 dark:hover:text-brand-400 font-medium">Pricing</a></li>
          </ul>
        </div>

        <div className="space-y-3">
          <span className="font-semibold text-neutral-400 uppercase tracking-widest block text-[10px]">Resources</span>
          <ul className="space-y-2">
            <li><a href="#" className="text-neutral-500 hover:text-brand-500 dark:text-neutral-450 dark:hover:text-brand-400 font-medium">Design System</a></li>
            <li><Link to="/app" className="text-neutral-500 hover:text-brand-500 dark:text-neutral-450 dark:hover:text-brand-400 font-medium">App Workspace</Link></li>
          </ul>
        </div>

        <div className="space-y-3">
          <span className="font-semibold text-neutral-400 uppercase tracking-widest block text-[10px]">Legal</span>
          <ul className="space-y-2">
            <li><a href="#" class="text-neutral-500 hover:text-brand-500 dark:text-neutral-450 dark:hover:text-brand-400 font-medium">Privacy Policy</a></li>
            <li><a href="#" class="text-neutral-500 hover:text-brand-500 dark:text-neutral-450 dark:hover:text-brand-400 font-medium">Terms of Service</a></li>
          </ul>
        </div>

      </div>
      
      <div className="max-w-7xl mx-auto border-t border-neutral-100 dark:border-neutral-900 mt-12 pt-6 flex flex-col sm:flex-row items-center justify-between text-neutral-400 gap-4">
        <span>&copy; 2026 ConnectHub Inc. All rights reserved.</span>
        <div className="flex gap-4">
          <a href="#" className="hover:text-neutral-600 dark:hover:text-white font-medium">Twitter</a>
          <a href="#" className="hover:text-neutral-600 dark:hover:text-white font-medium">GitHub</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
