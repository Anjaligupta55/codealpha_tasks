import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Plus, MousePointerClick, Video, Mic, Share2, PhoneOff } from 'lucide-react';
import Button from './Button';

/**
 * Reusable Two-Column Hero section for ConnectHub Landing Page
 */
const Hero = () => {
  return (
    <section className="relative py-16 lg:py-24 px-6 max-w-7xl mx-auto overflow-hidden select-none">
      
      {/* Responsive Two-Column Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        
        {/* Left Column:Slogan & Actions */}
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-5 space-y-6 text-left"
        >
          {/* Announcement Pill */}
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-brand-50 text-brand-700 dark:bg-brand-950/30 dark:text-brand-300 border border-brand-200/50 dark:border-brand-900/30">
            <span className="h-1.5 w-1.5 rounded-full bg-brand-500 animate-pulse"></span>
            <span>ConnectHub 2.0 is Live</span>
          </div>

          {/* Slogan */}
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-neutral-900 dark:text-white leading-[1.15] tracking-tight">
            Create meetings, collaborate and work together.
          </h1>

          {/* Description */}
          <p className="text-sm md:text-base text-neutral-500 dark:text-neutral-450 leading-relaxed">
            Bring your developers, designers, and managers together in real-time. HD video, threaded messaging, and visual work sessions in a single workspace.
          </p>

          {/* Action CTAs */}
          <div className="flex flex-col sm:flex-row items-center gap-3 pt-2">
            <Link to="/app" className="w-full sm:w-auto">
              <Button variant="primary" size="md" className="w-full shadow-md font-semibold">
                <Plus className="h-4.5 w-4.5 stroke-[2.5]" />
                <span>Create Meeting</span>
              </Button>
            </Link>

            <Link to="/app" className="w-full sm:w-auto">
              <Button variant="secondary" size="md" className="w-full font-semibold">
                <MousePointerClick className="h-4.5 w-4.5" />
                <span>Join Meeting</span>
              </Button>
            </Link>
          </div>
        </motion.div>

        {/* Right Column: High-Fidelity CSS Product Preview */}
        <motion.div 
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
          className="lg:col-span-7"
        >
          <div className="border border-neutral-200/90 dark:border-neutral-900 bg-white dark:bg-neutral-900 rounded-xl overflow-hidden shadow-lg h-[360px] flex flex-col text-[11px] text-left">
            
            {/* Window Header */}
            <div className="h-9 border-b border-neutral-100 dark:border-neutral-850/60 bg-neutral-50/50 dark:bg-neutral-950/20 px-3.5 flex items-center justify-between shrink-0">
              <div className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-red-400"></span>
                <span className="h-2.5 w-2.5 rounded-full bg-yellow-400"></span>
                <span className="h-2.5 w-2.5 rounded-full bg-green-400"></span>
                <div className="h-3 w-px bg-neutral-200 dark:bg-neutral-850 mx-1.5"></div>
                <span className="font-semibold text-neutral-900 dark:text-white text-[10px]">ConnectHub Huddle</span>
              </div>
              <div className="h-5 w-60 bg-neutral-100 dark:bg-neutral-955 rounded border border-neutral-200/40 dark:border-neutral-800/80 flex items-center justify-center text-[9px] text-neutral-400">
                https://meet.connecthub.com/dev-huddle
              </div>
              <span className="badge badge-brand text-[8px] font-semibold">Live</span>
            </div>

            {/* Inner frame */}
            <div className="flex-1 flex overflow-hidden">
              
              {/* Left Sidebar Menu Mini */}
              <div className="w-36 border-r border-neutral-100 dark:border-neutral-850/60 bg-white dark:bg-neutral-955 p-2.5 hidden sm:flex flex-col gap-4 shrink-0 text-[10px]">
                <div className="space-y-1">
                  <span className="block px-1.5 text-[8px] font-bold text-neutral-400 uppercase tracking-widest">Channels</span>
                  <div className="space-y-0.5 text-neutral-600 dark:text-neutral-405">
                    <div className="px-1.5 py-0.5 bg-neutral-100/70 dark:bg-neutral-900/60 text-neutral-900 dark:text-white rounded font-bold">#general</div>
                    <div className="px-1.5 py-0.5">#design-spec</div>
                  </div>
                </div>
                <div className="space-y-1">
                  <span className="block px-1.5 text-[8px] font-bold text-neutral-400 uppercase tracking-widest font-mono">Members (2)</span>
                  <div className="space-y-0.5 font-medium text-neutral-700 dark:text-neutral-350">
                    <div className="px-1.5 py-0.5 truncate">Sarah Jenkins</div>
                    <div className="px-1.5 py-0.5 truncate">Alex Mercer</div>
                  </div>
                </div>
              </div>

              {/* Call Room view */}
              <div className="flex-1 bg-neutral-50 dark:bg-neutral-900 p-3 flex flex-col gap-3 overflow-hidden">
                
                {/* Videos */}
                <div className="flex-1 grid grid-cols-2 gap-3 min-h-0">
                  {/* Speaker screenshare */}
                  <div className="relative rounded-md overflow-hidden border border-brand-500/80 bg-neutral-950 flex items-center justify-center">
                    <div className="absolute inset-0 bg-neutral-950/70 p-3 flex flex-col justify-between">
                      <span className="badge badge-brand text-[8px]">Sarah's Screen</span>
                      <div className="space-y-1 max-w-[120px] mx-auto">
                        <div className="h-2 w-16 bg-neutral-800 rounded"></div>
                        <div className="grid grid-cols-2 gap-1">
                          <div className="h-8 bg-neutral-800 rounded"></div>
                          <div className="h-8 bg-neutral-800 rounded"></div>
                        </div>
                      </div>
                    </div>
                    <span className="absolute bottom-1.5 left-1.5 bg-neutral-900/80 px-1.5 py-0.5 rounded text-[8px] text-white">Sarah Jenkins</span>
                  </div>

                  {/* Camera view */}
                  <div className="relative rounded-md overflow-hidden border border-neutral-200/50 dark:border-neutral-800 bg-white dark:bg-neutral-955 flex items-center justify-center">
                    <div className="avatar avatar-md border border-neutral-100 dark:border-neutral-800">
                      <span className="avatar-fallback font-bold bg-brand-50 text-brand-900 dark:bg-brand-950/40 dark:text-brand-350">AM</span>
                    </div>
                    <span className="absolute bottom-1.5 left-1.5 bg-neutral-900/80 px-1.5 py-0.5 rounded text-[8px] text-white">Alex Mercer (You)</span>
                  </div>
                </div>

                {/* Call toolbar */}
                <div className="h-10 bg-white dark:bg-neutral-955 rounded-md border border-neutral-200/60 dark:border-neutral-850/60 shadow-sm flex items-center justify-between px-3 shrink-0">
                  <span className="text-[9px] text-neutral-450 font-mono">CH-DEV-ROOM</span>
                  <div className="flex items-center gap-1.5">
                    <span className="p-1 rounded bg-neutral-50 text-neutral-600 dark:bg-neutral-900 dark:text-neutral-400"><Mic className="h-3.5 w-3.5" /></span>
                    <span className="p-1 rounded bg-neutral-50 text-neutral-600 dark:bg-neutral-900 dark:text-neutral-400"><Video className="h-3.5 w-3.5" /></span>
                    <span className="p-1 rounded bg-brand-500 text-white shadow-xs"><Share2 className="h-3.5 w-3.5" /></span>
                    <span className="p-1 rounded bg-error-500 text-white"><PhoneOff className="h-3.5 w-3.5" /></span>
                  </div>
                  <span className="text-[9px] text-neutral-400">Copy Link</span>
                </div>

              </div>

            </div>

          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default Hero;
