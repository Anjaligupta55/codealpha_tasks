import React from 'react';
import { Link } from 'react-router-dom';
import { Plus, MousePointerClick, ChevronRight, Video, Mic, Share2, PhoneOff } from 'lucide-react';
import Button from './Button';

/**
 * Hero section for ConnectHub SaaS Landing Page
 */
const Hero = () => {
  return (
    <section className="relative pt-20 pb-16 px-6 max-w-7xl mx-auto text-center overflow-hidden select-none">
      
      {/* Hero Contents */}
      <div className="max-w-3xl mx-auto space-y-6">
        
        {/* Badge Announcement */}
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-brand-50 text-brand-700 dark:bg-brand-950/30 dark:text-brand-300 border border-brand-200/50 dark:border-brand-900/30">
          <span className="h-1.5 w-1.5 rounded-full bg-brand-500 animate-pulse"></span>
          <span>Introducing ConnectHub 2.0</span>
          <span className="text-neutral-300 dark:text-neutral-800">|</span>
          <a href="#features" className="hover:underline ml-1">See what's new &rarr;</a>
        </div>

        {/* Headline */}
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-neutral-900 dark:text-white leading-[1.1] tracking-tight">
          Create meetings, collaborate and work together.
        </h1>

        {/* Subtitle */}
        <p className="text-base sm:text-lg md:text-xl text-neutral-500 dark:text-neutral-450 max-w-2xl mx-auto leading-relaxed">
          ConnectHub combines high-fidelity video meetings, persistent developer channels, and live whiteboards in one beautifully clean workspace.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 pt-4">
          <Link to="/app" className="w-full sm:w-auto">
            <Button variant="primary" size="md" className="w-full shadow-md">
              <Plus className="h-4.5 w-4.5 shrink-0 stroke-[2.5]" />
              <span>Create Meeting</span>
            </Button>
          </Link>

          <Link to="/app" className="w-full sm:w-auto">
            <Button variant="secondary" size="md" className="w-full">
              <MousePointerClick className="h-4.5 w-4.5 shrink-0" />
              <span>Join Meeting</span>
            </Button>
          </Link>

          <Link to="/app" className="w-full sm:w-auto">
            <Button variant="ghost" size="md" className="w-full">
              <span>Book Demo</span>
              <ChevronRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>

      </div>

      {/* Interactive CSS Dashboard Representation */}
      <div className="mt-16 max-w-5xl mx-auto border border-neutral-200/90 dark:border-neutral-900 bg-white dark:bg-neutral-900 rounded-xl overflow-hidden shadow-lg h-[460px] flex flex-col text-left text-xs">
        
        {/* Mock Top bar Header */}
        <div className="h-10 border-b border-neutral-100 dark:border-neutral-850/60 bg-neutral-50/50 dark:bg-neutral-950/20 px-4 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-1.5">
            <span className="h-3 w-3 rounded-full bg-red-400"></span>
            <span className="h-3 w-3 rounded-full bg-yellow-400"></span>
            <span className="h-3 w-3 rounded-full bg-green-400"></span>
            <div className="h-4 w-px bg-neutral-200 dark:bg-neutral-850 mx-2"></div>
            <span className="font-semibold text-neutral-900 dark:text-white text-[11px]">ConnectHub Desktop</span>
          </div>
          <div className="h-6 w-80 bg-neutral-100 dark:bg-neutral-955 rounded-md border border-neutral-200/50 dark:border-neutral-800/80 flex items-center justify-center text-[10px] text-neutral-400">
            https://meet.connecthub.com/general
          </div>
          <div className="flex items-center gap-2">
            <span className="badge badge-brand font-semibold text-[9px]">Live meeting</span>
          </div>
        </div>

        {/* Mock Body Container */}
        <div className="flex-1 flex overflow-hidden">
          
          {/* Channels Sidebar Mock */}
          <div className="w-48 border-r border-neutral-100 dark:border-neutral-850/60 bg-white dark:bg-neutral-955 p-3 hidden sm:flex flex-col gap-5 shrink-0">
            <div className="space-y-1">
              <span className="block px-2 text-[9px] font-bold text-neutral-400 uppercase tracking-widest">Channels</span>
              <div className="space-y-0.5 mt-1 text-neutral-600 dark:text-neutral-400">
                <div className="flex items-center gap-2 px-2 py-1 bg-neutral-100/70 dark:bg-neutral-900/60 text-neutral-900 dark:text-white rounded font-semibold"><span className="font-normal font-mono text-neutral-450">#</span>general</div>
                <div className="flex items-center gap-2 px-2 py-1"><span class="font-normal font-mono text-neutral-450">#</span>announcements</div>
                <div className="flex items-center gap-2 px-2 py-1"><span class="font-normal font-mono text-neutral-450">#</span>design-system</div>
              </div>
            </div>

            <div className="space-y-1">
              <span className="block px-2 text-[9px] font-bold text-neutral-400 uppercase tracking-widest">Active Calls (3)</span>
              <div className="space-y-1.5 mt-1 text-neutral-700 dark:text-neutral-355 font-medium">
                <div className="flex items-center gap-2 px-2"><span className="h-1.5 w-1.5 rounded-full bg-success-500"></span>Sarah Jenkins</div>
                <div className="flex items-center gap-2 px-2"><span className="h-1.5 w-1.5 rounded-full bg-success-500"></span>Alex Mercer</div>
                <div className="flex items-center gap-2 px-2"><span className="h-1.5 w-1.5 rounded-full bg-success-500"></span>Mike Rossi</div>
              </div>
            </div>
          </div>

          {/* Meeting Room Mock */}
          <div className="flex-1 bg-neutral-50 dark:bg-neutral-900 p-4 flex flex-col gap-4 overflow-hidden">
            
            {/* Video Grids */}
            <div className="flex-1 grid grid-cols-2 gap-4">
              
              {/* Presenter Screen */}
              <div className="relative rounded-lg overflow-hidden border-2 border-brand-500 bg-neutral-900 flex items-center justify-center">
                <div className="absolute inset-0 bg-neutral-950 p-4 flex flex-col justify-between opacity-80">
                  <div className="flex items-center justify-between">
                    <span className="badge badge-brand text-[9px]">Sarah's Screen</span>
                  </div>
                  <div className="flex-1 flex flex-col justify-center gap-2 max-w-xs mx-auto">
                    <div className="h-3 w-2/3 bg-neutral-800 rounded"></div>
                    <div className="grid grid-cols-3 gap-2">
                      <div className="h-10 bg-neutral-800 rounded"></div>
                      <div className="h-10 bg-neutral-800 rounded"></div>
                      <div className="h-10 bg-neutral-800 rounded"></div>
                    </div>
                  </div>
                </div>
                <div className="absolute bottom-2 left-2 flex items-center gap-1.5 bg-neutral-900/80 px-2 py-1 rounded-md text-[10px] text-white">
                  <span className="h-1.5 w-1.5 rounded-full bg-brand-500"></span>
                  <span>Sarah Jenkins (Presenting)</span>
                </div>
              </div>

              {/* Participant Box */}
              <div className="relative rounded-lg overflow-hidden border border-neutral-200/50 dark:border-neutral-800 bg-white dark:bg-neutral-955 flex items-center justify-center">
                <div className="avatar avatar-lg">
                  <span className="avatar-fallback font-bold bg-brand-50 text-brand-900 dark:bg-brand-950/40 dark:text-brand-350">AM</span>
                </div>
                <div className="absolute bottom-2 left-2 flex items-center gap-1.5 bg-neutral-900/80 px-2 py-1 rounded-md text-[10px] text-white">
                  <span className="h-1.5 w-1.5 rounded-full bg-success-500"></span>
                  <span>Alex Mercer (You)</span>
                </div>
              </div>

            </div>

            {/* Controls Toolbar */}
            <div className="h-12 bg-white dark:bg-neutral-955 rounded-lg border border-neutral-200/60 dark:border-neutral-850/60 shadow-md flex items-center justify-between px-4 shrink-0">
              <span className="text-[10px] text-neutral-400 font-mono">Room: CH-DEV-ROOM</span>
              <div className="flex items-center gap-2">
                <button className="p-2 rounded bg-neutral-100 hover:bg-neutral-200 text-neutral-600 dark:bg-neutral-900 dark:hover:bg-neutral-800">
                  <Mic className="h-4 w-4" />
                </button>
                <button className="p-2 rounded bg-neutral-100 hover:bg-neutral-200 text-neutral-600 dark:bg-neutral-900 dark:hover:bg-neutral-800">
                  <Video className="h-4 w-4" />
                </button>
                <button className="p-2 rounded bg-brand-500 hover:bg-brand-600 text-white shadow-sm">
                  <Share2 className="h-4 w-4" />
                </button>
                <button className="p-2 rounded bg-error-500 hover:bg-error-600 text-white">
                  <PhoneOff className="h-4 w-4" />
                </button>
              </div>
              <button className="btn btn-secondary btn-xs">Invite link</button>
            </div>

          </div>

        </div>

      </div>

    </section>
  );
};

export default Hero;
