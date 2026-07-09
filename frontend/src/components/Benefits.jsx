import React from 'react';
import { ShieldCheck, Zap, Heart, MessageSquare, Code, TrendingUp } from 'lucide-react';
import Card from './Card';

/**
 * Reusable benefits / product value propositions grid
 */
const Benefits = () => {
  const benefits = [
    {
      title: 'Zero Latency WebRTC Core',
      desc: 'ConnectHub utilizes modern mesh peer-to-peer pipelines to route feeds directly between attendee browsers, reducing lag.',
      icon: Zap,
      color: 'text-brand-500 bg-brand-50 dark:bg-brand-950/20'
    },
    {
      title: 'AES-128 Peer Encryption',
      desc: 'All audio, video stream feeds, screen presentations, and shared documents are protected with strong local keys.',
      icon: ShieldCheck,
      color: 'text-success-500 bg-success-50 dark:bg-success-950/20'
    },
    {
      title: 'Context-Aware Integrations',
      desc: 'Generate Linear tasks, log GitHub commits, or write Slack digests directly from meeting whiteboards.',
      icon: Code,
      color: 'text-info-500 bg-info-50 dark:bg-info-950/20'
    },
  ];

  return (
    <section id="benefits" className="py-24 border-t border-neutral-200/80 dark:border-neutral-900 bg-white dark:bg-neutral-955/20 transition-colors">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-16">
          <span className="text-xs font-semibold text-brand-600 dark:text-brand-400 uppercase tracking-wider block">Why ConnectHub</span>
          <h2 className="text-3xl sm:text-4xl font-bold text-neutral-900 dark:text-white tracking-tight">Built for modern developer huddles.</h2>
          <p className="text-xs text-neutral-450">Everything your product team needs to work synchronously in one central workspace.</p>
        </div>

        {/* Benefits Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left items-stretch">
          {benefits.map((b, index) => {
            const Icon = b.icon;
            return (
              <Card key={index} variant="default" className="border border-neutral-200/60 dark:border-neutral-900 p-6 flex flex-col gap-4">
                <span className={`h-10 w-10 rounded-lg flex items-center justify-center shrink-0 ${b.color}`}>
                  <Icon className="h-5 w-5" />
                </span>
                <div className="space-y-1.5 flex-1">
                  <h3 className="text-sm font-bold text-neutral-900 dark:text-white leading-tight">{b.title}</h3>
                  <p className="text-xs text-neutral-500 dark:text-neutral-450 leading-relaxed font-medium">
                    {b.desc}
                  </p>
                </div>
              </Card>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default Benefits;
