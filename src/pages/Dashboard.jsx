import React from 'react';
import { motion } from 'framer-motion';
import { Video, Calendar, Clock, Users, FolderOpen, ArrowRight, GitCommit, FileText, CheckCircle2 } from 'lucide-react';
import Card from '../components/Card';
import StatsCard from '../components/StatsCard';
import MeetingCard from '../components/MeetingCard';
import FileCard from '../components/FileCard';
import Button from '../components/Button';

/**
 * ConnectHub Workspace Dashboard
 */
const Dashboard = () => {
  // Mock data structures
  const stats = [
    { title: 'Meetings', value: '24', trend: '+12%', trendType: 'up', description: 'Concluded this week' },
    { title: 'Huddle Hours', value: '42.5h', trend: '+8%', trendType: 'up', description: 'Total screen minutes' },
    { title: 'Participants', value: '182', trend: '+15%', trendType: 'up', description: 'Unique workspace users' },
    { title: 'Files Shared', value: '64', trend: '-2%', trendType: 'down', description: 'Shared in channel drives' },
  ];

  const activeMeetings = [
    {
      title: 'Design System Sprint Sync',
      roomId: 'CH-DS-SYNC',
      isLive: true,
      participants: [
        { initials: 'SJ' },
        { initials: 'AM' },
        { initials: 'MR' },
      ],
    },
    {
      title: 'API Gateway Refactoring',
      roomId: 'CH-GATE-DEV',
      isLive: true,
      participants: [
        { initials: 'AL' },
        { initials: 'RK' },
      ],
    },
  ];

  const upcomingMeetings = [
    { title: 'Weekly Product Alignment', time: 'Today at 3:00 PM', duration: '45 mins' },
    { title: 'Client Feedback Demo', time: 'Tomorrow at 10:30 AM', duration: '60 mins' },
    { title: 'Database Migration Huddle', time: 'July 11, 4:00 PM', duration: '30 mins' },
  ];

  const recentFiles = [
    { name: 'figma-layout-spec.png', size: '4.2 MB', type: 'image' },
    { name: 'api-gateway-routes.js', size: '124 KB', type: 'code' },
    { name: 'workspace-architecture.md', size: '12 KB', type: 'text' },
  ];

  const timelineEvents = [
    { 
      type: 'commit',
      title: 'Alex Mercer committed to main', 
      detail: 'feat: integrated framer-motion collapsible sidebars', 
      time: '12 minutes ago',
      icon: GitCommit,
      iconColor: 'text-brand-500 bg-brand-50 dark:bg-brand-950/20'
    },
    { 
      type: 'file',
      title: 'Sarah Jenkins uploaded design-system-spec.pdf', 
      detail: 'Shared inside #design-system channel drive', 
      time: '1 hour ago',
      icon: FileText,
      iconColor: 'text-info-500 bg-info-50 dark:bg-info-950/20'
    },
    { 
      type: 'meeting',
      title: 'Standup Sync Concluded', 
      detail: 'Meeting recording uploaded successfully (18 mins)', 
      time: '2 hours ago',
      icon: CheckCircle2,
      iconColor: 'text-success-500 bg-success-50 dark:bg-success-950/20'
    },
  ];

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.05,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: [0.16, 1, 0.3, 1] } },
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-6 text-left max-w-7xl mx-auto"
    >
      
      {/* Responsive Grid layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Left/Center Column (8 columns) */}
        <div className="lg:col-span-8 space-y-6">
          
          {/* Welcome Banner */}
          <motion.div variants={itemVariants}>
            <div className="rounded-lg bg-brand-500 dark:bg-brand-600/90 text-white p-6 shadow-sm flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div className="space-y-1">
                <h1 className="text-xl font-bold tracking-tight">Welcome back, Alex!</h1>
                <p className="text-xs text-brand-100 max-w-md">You have 2 active huddle channels in your workspace. Select a room below to join your team synchronously.</p>
              </div>
              <Button variant="secondary" size="sm" className="bg-white text-brand-600 hover:bg-brand-50 border-none shrink-0 text-xs font-semibold">
                <span>View Workspace Calendar</span>
                <Calendar className="h-4 w-4" />
              </Button>
            </div>
          </motion.div>

          {/* Stats Grid */}
          <motion.div variants={itemVariants} className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {stats.map((s, idx) => (
              <StatsCard
                key={idx}
                title={s.title}
                value={s.value}
                trend={s.trend}
                trendType={s.trendType}
                description={s.description}
                className="border border-neutral-200/50 dark:border-neutral-900"
              />
            ))}
          </motion.div>

          {/* Meetings Split Grids (Active vs Upcoming) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
            
            {/* Active Meetings */}
            <motion.div variants={itemVariants} className="space-y-3.5">
              <h3 className="text-xs font-bold text-neutral-450 uppercase tracking-wider select-none">Active Huddles</h3>
              <div className="grid grid-cols-1 gap-4">
                {activeMeetings.map((m, idx) => (
                  <MeetingCard
                    key={idx}
                    title={m.title}
                    roomId={m.roomId}
                    isLive={m.isLive}
                    participants={m.participants}
                    className="border border-neutral-200/60 dark:border-neutral-900"
                  />
                ))}
              </div>
            </motion.div>

            {/* Upcoming Meetings List */}
            <motion.div variants={itemVariants} className="space-y-3.5">
              <h3 className="text-xs font-bold text-neutral-450 uppercase tracking-wider select-none">Upcoming Schedule</h3>
              <Card variant="default" className="border border-neutral-200/60 dark:border-neutral-900 p-4">
                <div className="divide-y divide-neutral-100 dark:divide-neutral-850/60">
                  {upcomingMeetings.map((meet, idx) => (
                    <div key={idx} className={`flex items-start justify-between py-3 ${idx === 0 ? 'pt-0' : ''} ${idx === upcomingMeetings.length - 1 ? 'pb-0' : ''}`}>
                      <div className="space-y-0.5">
                        <span className="block text-xs font-bold text-neutral-900 dark:text-white leading-tight">
                          {meet.title}
                        </span>
                        <span className="block text-[10px] text-neutral-400">
                          {meet.time}
                        </span>
                      </div>
                      <span className="badge badge-neutral text-[9px] font-semibold tracking-tight shrink-0 select-none">
                        {meet.duration}
                      </span>
                    </div>
                  ))}
                </div>
              </Card>
            </motion.div>

          </div>

          {/* Recent Files Section */}
          <motion.div variants={itemVariants} className="space-y-3.5">
            <h3 className="text-xs font-bold text-neutral-450 uppercase tracking-wider select-none">Shared Workspace Files</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {recentFiles.map((file, idx) => (
                <FileCard
                  key={idx}
                  name={file.name}
                  size={file.size}
                  type={file.type}
                  onDownload={() => console.log('Downloading', file.name)}
                  onShare={() => console.log('Sharing', file.name)}
                  className="border border-neutral-200/60 dark:border-neutral-900"
                />
              ))}
            </div>
          </motion.div>

        </div>

        {/* Right Column (4 columns) */}
        <div className="lg:col-span-4 space-y-6">
          
          {/* Quick Actions */}
          <motion.div variants={itemVariants}>
            <Card variant="default" className="p-5 space-y-4 border border-neutral-200/60 dark:border-neutral-900">
              <h3 className="text-xs font-bold text-neutral-450 uppercase tracking-wider select-none leading-none">
                Huddle Quick Actions
              </h3>
              <div className="space-y-2 select-none">
                <Button variant="primary" className="w-full text-xs font-semibold">
                  <Video className="h-4 w-4 shrink-0" />
                  <span>Start Instant Meeting</span>
                </Button>
                <Button variant="secondary" className="w-full text-xs font-semibold">
                  <Calendar className="h-4 w-4 shrink-0" />
                  <span>Schedule Call</span>
                </Button>
              </div>
            </Card>
          </motion.div>

          {/* Activity Timeline */}
          <motion.div variants={itemVariants} className="space-y-3.5">
            <h3 className="text-xs font-bold text-neutral-450 uppercase tracking-wider select-none">Activity Timeline</h3>
            <Card variant="default" className="p-5 border border-neutral-200/60 dark:border-neutral-900">
              
              {/* Timeline Tree */}
              <div className="relative border-l border-neutral-100 dark:border-neutral-850 pl-5 space-y-6 text-xs text-left">
                {timelineEvents.map((event, idx) => {
                  const Icon = event.icon;
                  return (
                    <div key={idx} className="relative">
                      {/* Circle icon placement */}
                      <span className={`absolute -left-[30px] top-0 rounded-full p-1 border border-white dark:border-neutral-900 flex items-center justify-center shrink-0 ${event.iconColor}`}>
                        <Icon className="h-3.5 w-3.5" />
                      </span>
                      
                      <div className="space-y-1">
                        <div className="flex items-center justify-between select-none gap-2">
                          <span className="font-bold text-neutral-900 dark:text-white leading-tight">
                            {event.title}
                          </span>
                          <span className="text-[9px] text-neutral-400 font-mono tracking-tight shrink-0">
                            {event.time}
                          </span>
                        </div>
                        {event.detail && (
                          <p className="text-[11px] text-neutral-450 leading-relaxed">
                            {event.detail}
                          </p>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>

            </Card>
          </motion.div>

        </div>

      </div>

    </motion.div>
  );
};

export default Dashboard;
