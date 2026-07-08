import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Bell, Check, Trash2, Calendar, FolderOpen, Users, 
  Tv, Video, ShieldAlert, Sparkles, X, UserPlus, FileText
} from 'lucide-react';
import Card from '../components/Card';
import Button from '../components/Button';
import IconButton from '../components/IconButton';
import EmptyState from '../components/EmptyState';

/**
 * ConnectHub Workspace Notification Center Page
 */
const NotificationsPage = () => {
  // Mock notifications state (with dates and types to allow deletions and status toggling)
  const [notifications, setNotifications] = useState([
    {
      id: 1,
      type: 'invitation',
      title: 'Design System Sprint Sync',
      desc: 'Sarah Jenkins invited you to join the huddle session.',
      time: '10 mins ago',
      timeline: 'Today',
      unread: true,
      sender: 'Sarah Jenkins',
    },
    {
      id: 2,
      type: 'upload',
      title: 'File uploaded to Drive',
      desc: 'Alex Mercer uploaded database-schema.sql to API Documentation.',
      time: '1 hour ago',
      timeline: 'Today',
      unread: true,
      fileName: 'database-schema.sql',
    },
    {
      id: 3,
      type: 'recording',
      title: 'Recording Started',
      desc: 'Meeting recording was started by the huddle organizer.',
      time: '3 hours ago',
      timeline: 'Today',
      unread: false,
    },
    {
      id: 4,
      type: 'join',
      title: 'Member joined huddle',
      desc: 'Emily Watson joined the design-spec huddle room.',
      time: 'Yesterday',
      timeline: 'Yesterday',
      unread: false,
    },
    {
      id: 5,
      type: 'share',
      title: 'Screen share started',
      desc: 'Mike Rossi started presenting layout specs.',
      time: 'Yesterday',
      timeline: 'Yesterday',
      unread: false,
    },
    {
      id: 6,
      type: 'alert',
      title: 'Workspace storage warning',
      desc: 'Your unified huddle drive storage limit is nearing capacity limits (92% used).',
      time: '3 days ago',
      timeline: 'Earlier',
      unread: false,
    },
  ]);

  // Actions
  const handleMarkAllRead = () => {
    setNotifications(notifications.map(n => ({ ...n, unread: false })));
  };

  const handleClearAll = () => {
    setNotifications([]);
  };

  const handleDelete = (id) => {
    setNotifications(notifications.filter(n => n.id !== id));
  };

  const handleMarkRead = (id) => {
    setNotifications(notifications.map(n => n.id === id ? { ...n, unread: false } : n));
  };

  // Get matching notification type styling
  const getTypeConfig = (type) => {
    switch (type) {
      case 'invitation':
        return {
          icon: Calendar,
          color: 'text-brand-500 bg-brand-50 dark:bg-brand-950/20 border-brand-200 dark:border-brand-900',
        };
      case 'upload':
        return {
          icon: FolderOpen,
          color: 'text-success-500 bg-success-50 dark:bg-success-950/20 border-success-200 dark:border-success-900',
        };
      case 'recording':
        return {
          icon: Video,
          color: 'text-error-500 bg-error-50 dark:bg-error-950/20 border-error-200 dark:border-error-900',
        };
      case 'join':
        return {
          icon: Users,
          color: 'text-info-500 bg-info-50 dark:bg-info-950/20 border-info-200 dark:border-info-900',
        };
      case 'share':
        return {
          icon: Tv,
          color: 'text-warning-500 bg-warning-50 dark:bg-warning-950/20 border-warning-200 dark:border-warning-900',
        };
      case 'alert':
      default:
        return {
          icon: ShieldAlert,
          color: 'text-error-500 bg-error-50 dark:bg-error-950/20 border-error-200 dark:border-error-900',
        };
    }
  };

  // Unread count
  const unreadCount = notifications.filter(n => n.unread).length;

  // Timeline separators list
  const timelines = ['Today', 'Yesterday', 'Earlier'];

  return (
    <div className="space-y-6 text-left max-w-3xl mx-auto select-none">
      
      {/* 1. Header with Badge & Clear All */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-neutral-100 dark:border-neutral-900 pb-4">
        <div className="flex items-center gap-3 text-left">
          <h1 className="text-xl font-bold tracking-tight text-neutral-900 dark:text-white">Notifications</h1>
          {unreadCount > 0 && (
            <span className="badge badge-brand text-[10px] font-mono font-bold leading-none py-1 px-2 shrink-0 animate-pulse">
              {unreadCount} unread
            </span>
          )}
        </div>

        {notifications.length > 0 && (
          <div className="flex gap-2">
            <Button 
              variant="secondary" 
              size="xs" 
              className="text-[10px] font-bold px-3 py-1 bg-white hover:bg-neutral-50"
              onClick={handleMarkAllRead}
            >
              <Check className="h-3.5 w-3.5 shrink-0 text-neutral-400" />
              <span>Mark all read</span>
            </Button>
            
            <Button 
              variant="secondary" 
              size="xs" 
              className="text-[10px] font-bold px-3 py-1 bg-white hover:bg-neutral-50 text-error-500 border-error-500/10 hover:bg-error-500/5 hover:border-error-500/25"
              onClick={handleClearAll}
            >
              <Trash2 className="h-3.5 w-3.5 shrink-0" />
              <span>Clear all</span>
            </Button>
          </div>
        )}
      </div>

      {/* 2. Group timelines */}
      {notifications.length === 0 ? (
        <EmptyState 
          title="All caught up!"
          description="No huddle alerts or invitations are pending."
          className="py-16 border border-dashed border-neutral-200 dark:border-neutral-850 rounded-xl bg-white dark:bg-neutral-950/20"
        />
      ) : (
        <div className="space-y-6">
          {timelines.map((timeline) => {
            const list = notifications.filter(n => n.timeline === timeline);
            if (list.length === 0) return null;

            return (
              <div key={timeline} className="space-y-3.5">
                <span className="block text-[10px] font-bold text-neutral-455 uppercase tracking-wider select-none border-b border-neutral-100 dark:border-neutral-900 pb-1.5">{timeline}</span>
                
                <div className="space-y-3.5">
                  <AnimatePresence initial={false}>
                    {list.map((n) => {
                      const config = getTypeConfig(n.type);
                      const Icon = config.icon;

                      return (
                        <motion.div
                          key={n.id}
                          initial={{ opacity: 0, height: 0, y: -10 }}
                          animate={{ opacity: 1, height: 'auto', y: 0 }}
                          exit={{ opacity: 0, height: 0, x: 80 }}
                          transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                          className="overflow-hidden"
                        >
                          <Card 
                            variant="default"
                            onClick={() => handleMarkRead(n.id)}
                            className={`border relative p-4 flex items-start gap-3.5 text-left transition-all ${
                              n.unread 
                                ? 'border-brand-500/40 bg-brand-500/5 dark:bg-brand-500/5 ring-1 ring-brand-500/25' 
                                : 'border-neutral-200/60 dark:border-neutral-900'
                            }`}
                          >
                            {/* Type Icon indicator */}
                            <span className={`h-9 w-9 rounded-lg border flex items-center justify-center shrink-0 ${config.color}`}>
                              <Icon className="h-4.5 w-4.5" />
                            </span>

                            {/* Content */}
                            <div className="flex-1 min-w-0 space-y-1">
                              <div className="flex items-center justify-between gap-3">
                                <span className="block text-xs font-bold text-neutral-850 dark:text-neutral-100 truncate">
                                  {n.title}
                                </span>
                                <span className="text-[9px] text-neutral-400 font-mono select-none">{n.time}</span>
                              </div>
                              <p className="text-xs text-neutral-500 dark:text-neutral-400 leading-normal">
                                {n.desc}
                              </p>

                              {/* Nested custom action buttons for spec details */}
                              {n.type === 'invitation' && n.unread && (
                                <div className="flex gap-2 pt-2 select-none">
                                  <Button variant="primary" size="xs" className="text-[9px] font-bold py-1 px-3" onClick={(e) => { e.stopPropagation(); handleMarkRead(n.id); }}>
                                    Accept Invite
                                  </Button>
                                  <Button variant="secondary" size="xs" className="text-[9px] font-bold py-1 px-3 bg-white" onClick={(e) => { e.stopPropagation(); handleDelete(n.id); }}>
                                    Decline
                                  </Button>
                                </div>
                              )}

                              {n.type === 'upload' && (
                                <div className="flex gap-2 pt-2 select-none">
                                  <Button variant="secondary" size="xs" className="text-[9px] font-bold py-1 px-3 bg-white" onClick={(e) => { e.stopPropagation(); window.location.href = '/app/files'; }}>
                                    <span>View File</span>
                                  </Button>
                                </div>
                              )}
                            </div>

                            {/* Dismiss button */}
                            <IconButton
                              icon={X}
                              variant="ghost"
                              size="sm"
                              onClick={(e) => {
                                e.stopPropagation();
                                handleDelete(n.id);
                              }}
                              className="text-neutral-400 hover:text-white shrink-0"
                              aria-label="Dismiss Notification"
                            />

                          </Card>
                        </motion.div>
                      );
                    })}
                  </AnimatePresence>
                </div>
              </div>
            );
          })}
        </div>
      )}

    </div>
  );
};

export default NotificationsPage;
