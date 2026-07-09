import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Button from './Button';

/**
 * Call to Action component placed above the footer on the landing page
 */
const CTA = () => {
  return (
    <section className="py-24 border-t border-neutral-200/80 dark:border-neutral-900 bg-brand-500 text-white relative overflow-hidden select-none text-center">
      {/* Background visual sparkles */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.15),transparent)] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-6 relative z-10 space-y-8">
        
        <div className="space-y-3.5 max-w-2xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Ready to upgrade your team's real-time communication?
          </h2>
          <p className="text-xs text-white/80 leading-relaxed font-medium">
            Start collaborating synchronously with whiteboards, high-resolution screenshares, and context channels. Instantly invite teammates in one secure link.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row justify-center items-center gap-3">
          <Link 
            to="/register" 
            className="btn btn-md bg-white text-brand-600 hover:bg-neutral-50 shadow-md font-semibold text-xs py-2 px-5 rounded-md flex items-center gap-1.5 active:scale-[0.98] transition-all"
          >
            <span>Launch Free Huddle</span>
            <ArrowRight className="h-4 w-4 shrink-0" />
          </Link>
          
          <a 
            href="#contact"
            className="btn btn-md border border-white/20 text-white hover:bg-white/10 font-semibold text-xs py-2 px-5 rounded-md active:scale-[0.98] transition-all"
          >
            Contact Sales
          </a>
        </div>

      </div>
    </section>
  );
};

export default CTA;
