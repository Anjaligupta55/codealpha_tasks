import React from 'react';
import { Video, Hash, Clipboard } from 'lucide-react';

/**
 * Reusable Features section for ConnectHub SaaS Landing Page
 */
const Features = () => {
  const list = [
    {
      title: 'HD Video Meetings',
      description: 'Crystal clear audio and video connections. Instantly share tabs, code displays, or entire desktop frames with zero configuration lag.',
      icon: Video,
    },
    {
      title: 'Threaded Channels',
      description: 'Keep workspace messaging focused. Turn any message notification into a structured thread drawer to solve bugs or design loops.',
      icon: Hash,
    },
    {
      title: 'Interactive Canvas',
      description: 'Draw and whiteboard directly on screen during calls. Wireframe user flows, note backend database architectures, and save boards.',
      icon: Clipboard,
    },
  ];

  return (
    <section id="features" className="py-24 px-6 max-w-7xl mx-auto scroll-mt-12 select-none">
      <div className="text-center max-w-3xl mx-auto space-y-3 mb-16">
        <span className="text-xs font-semibold text-brand-600 dark:text-brand-400 uppercase tracking-wider block">Unified Platform</span>
        <h2 className="text-3xl sm:text-4xl font-bold text-neutral-900 dark:text-white tracking-tight">Everything you need for seamless work sessions.</h2>
        <p className="text-sm text-neutral-400 leading-relaxed">No more bouncing between Slack calls, Google Meet rooms, and Figma files.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {list.map((item, index) => (
          <div key={index} className="card p-6 flex flex-col gap-4">
            <div className="h-10 w-10 rounded-lg bg-brand-50 text-brand-600 dark:bg-brand-950/20 dark:text-brand-400 flex items-center justify-center shrink-0">
              <item.icon className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-base font-semibold text-neutral-900 dark:text-white mb-2">{item.title}</h3>
              <p className="text-xs text-neutral-400 leading-relaxed">{item.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Features;
