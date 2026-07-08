import React from 'react';
import { motion } from 'framer-motion';
import { Video, Monitor, Palette, MessageSquare, FolderOpen, Lock } from 'lucide-react';
import FeatureCard from './FeatureCard';

/**
 * Reusable Features grid section displaying the 6 key SaaS tools
 */
const Features = () => {
  const list = [
    {
      title: 'Video Calling',
      description: 'Crystal clear HD audio and video connections designed for developer huddles and engineering alignment syncs.',
      icon: Video,
    },
    {
      title: 'Screen Sharing',
      description: 'Instantly share browser tabs, design editors, or multiple screen frames with low latency and high quality.',
      icon: Monitor,
    },
    {
      title: 'Interactive Whiteboard',
      description: 'Draw, sketch, and wireframe flows collaboratively on top of active calls, saving canvasses automatically.',
      icon: Palette,
    },
    {
      title: 'Threaded Chat',
      description: 'Keep messaging organized. Convert any chat warning or message alert into a structured side drawer thread.',
      icon: MessageSquare,
    },
    {
      title: 'File Sharing',
      description: 'Quickly upload and distribute code scripts, layout specifications, and image previews directly in active rooms.',
      icon: FolderOpen,
    },
    {
      title: 'Secure Encryption',
      description: 'Fully protected connections utilizing WebRTC protocols and end-to-end SRTP encryption for complete data privacy.',
      icon: Lock,
    },
  ];

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] } },
  };

  return (
    <section id="features" className="py-24 px-6 max-w-7xl mx-auto scroll-mt-12 select-none">
      
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-3 mb-16">
        <span className="text-xs font-semibold text-brand-600 dark:text-brand-400 uppercase tracking-wider block">Unified Workspace</span>
        <h2 className="text-3xl sm:text-4xl font-bold text-neutral-900 dark:text-white tracking-tight">Everything you need for seamless work sessions.</h2>
        <p className="text-sm text-neutral-400 leading-relaxed">No more bouncing between Slack calls, Google Meet rooms, and Figma files.</p>
      </div>

      {/* Grid */}
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-100px' }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        {list.map((item, index) => (
          <motion.div key={index} variants={cardVariants}>
            <FeatureCard
              title={item.title}
              description={item.description}
              icon={item.icon}
              className="h-full border border-neutral-200/60 dark:border-neutral-900"
            />
          </motion.div>
        ))}
      </motion.div>

    </section>
  );
};

export default Features;
