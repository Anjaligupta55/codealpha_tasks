import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Video, Calendar as CalendarIcon, Clock, Users, FolderOpen, ArrowRight, 
  GitCommit, FileText, CheckCircle2, Search, Pin, Bell, Calendar,
  Sparkles, Check, X, Shield, Plus
} from 'lucide-react';
import Card from '../components/Card';
import StatsCard from '../components/StatsCard';
import MeetingCard from '../components/MeetingCard';
import FileCard from '../components/FileCard';
import Button from '../components/Button';
import IconButton from '../components/IconButton';
import { useAuth } from '../context/AuthContext';
import api from '../utils/api';

/**
 * ConnectHub Workspace Dashboard
 */
const Dashboard = () => {
  const navigate = useNavigate();
  const { user: localUser } = useAuth();
  
  const [searchQuery, setSearchQuery] = useState('');
  const [filterMode, setFilterMode] = useState('all'); // 'all' | 'pinned'
  
  // Dynamic states populated from database
  const [huddles, setHuddles] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [recentFiles, setRecentFiles] = useState([]);

  // Fetch initial dashboards components
  const fetchDashboardData = async () => {
    try {
      // 1. Fetch meeting history/rooms list
      const meetingsRes = await api.get('/meetings/history');
      if (meetingsRes.data?.status === 'success') {
        const mappedMeetings = (meetingsRes.data.history || []).map((m) => ({
          id: m._id,
          title: m.meetingName || 'Sprint Huddle Sync',
          roomId: m.meetingId,
          isLive: m.status === 'active' || m.status === 'scheduled',
          pinned: false,
          participants: (m.participants || []).map((p) => ({
            initials: p.user?.name ? p.user.name.split(' ').map(n => n[0]).join('').toUpperCase() : 'PE'
          })),
        }));
        setHuddles(mappedMeetings);
      }

      // 2. Fetch notifications
      const notifyRes = await api.get('/notifications');
      if (notifyRes.data?.status === 'success') {
        setNotifications(notifyRes.data.notifications || []);
      }

      // 3. Fetch recent workspace files
      const filesRes = await api.get('/files');
      if (filesRes.data?.status === 'success') {
        const mappedFiles = (filesRes.data.files || []).slice(0, 3).map((f) => ({
          name: f.originalName,
          size: f.fileSize,
          type: f.fileType,
        }));
        setRecentFiles(mappedFiles);
      }
    } catch (err) {
      console.error('Failed to load dashboard statistics:', err);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const handleStartInstantHuddle = async () => {
    try {
      const roomNum = Math.round(1000 + Math.random() * 9000);
      const generatedId = `CH-SYNC-${roomNum}`;
      
      const response = await api.post('/meetings/', {
        meetingName: `${localUser?.name || 'User'}'s Standup`,
        description: 'Instant ad-hoc collaboration room',
        customId: generatedId,
      });

      if (response.data?.status === 'success') {
        // Register client in participant list
        await api.post(`/meetings/${generatedId}/join`);
        navigate(`/room?roomId=${generatedId}`);
      }
    } catch (err) {
      console.error('Failed to initialize meeting:', err);
      // Fallback redirection directly to roomId in development
      const roomNum = Math.round(1000 + Math.random() * 9000);
      navigate(`/room?roomId=CH-SYNC-${roomNum}`);
    }
  };

  const handleTogglePin = (id) => {
    setHuddles(huddles.map(h => h.id === id ? { ...h, pinned: !h.pinned } : h));
  };

  const handleDismissNotify = async (id) => {
    try {
      await api.delete(`/notifications/${id}`);
      setNotifications(notifications.filter((n) => n._id !== id));
    } catch (err) {
      console.error('Failed to delete notification:', err);
      // Fallback local deletion
      setNotifications(notifications.filter((n) => n._id !== id));
    }
  };

  // Stats aggregate calculations
  const stats = [
    { title: 'Meetings', value: `${huddles.length}`, trend: '+4%', trendType: 'up', description: 'Total rooms available' },
    { title: 'Huddle Core', value: 'Active', trend: 'Secure', trendType: 'up', description: 'WebRTC mesh connection status' },
    { title: 'Drive limits', value: `${recentFiles.length}`, trend: 'Cloud', trendType: 'up', description: 'Files in folder directory' },
    { title: 'Unread Alerts', value: `${notifications.length}`, trend: 'Bell', trendType: 'down', description: 'Notifications remaining' },
  ];

  // Filter lists
  const filteredHuddles = huddles.filter(h => {
    const matchesSearch = h.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
      h.roomId.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = filterMode === 'all' ? true : h.pinned;
    return matchesSearch && matchesFilter;
  });

  const activeMeetings = filteredHuddles.filter(h => h.isLive);
  const upcomingMeetings = filteredHuddles.filter(h => !h.isLive);

  const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.05 } },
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
      
      {/* Grid Layout Dashboard */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Main Column (8 columns) */}
        <div className="lg:col-span-8 space-y-6">
          
          {/* Welcome Banner */}
          <motion.div variants={itemVariants}>
            <div className="rounded-lg bg-brand-500 dark:bg-brand-600/90 text-white p-6 shadow-sm flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div className="space-y-1">
                <h1 className="text-xl font-bold tracking-tight">Welcome back, {localUser?.name || 'Developer'}!</h1>
                <p className="text-xs text-brand-100 max-w-md">You have {activeMeetings.length} active huddle channels in your workspace. Select a room below to join your team synchronously.</p>
              </div>
              <Button 
                variant="secondary" 
                size="sm" 
                className="bg-white text-brand-600 hover:bg-brand-50 border-none shrink-0 text-xs font-semibold"
                onClick={() => navigate('/app/history')}
              >
                <span>View Workspace Calendar</span>
                <CalendarIcon className="h-4 w-4" />
              </Button>
            </div>
          </motion.div>

          {/* Stats Cards Row */}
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

          {/* Huddles Search & Filters Toolbar */}
          <motion.div 
            variants={itemVariants}
            className="flex flex-col sm:flex-row gap-3 items-stretch justify-between bg-white dark:bg-neutral-900 border border-neutral-200/50 dark:border-neutral-850/70 p-3 rounded-lg shadow-xs select-none"
          >
            <div className="relative flex-1">
              <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-neutral-400">
                <Search className="h-4 w-4" />
              </span>
              <input
                type="text"
                placeholder="Search huddles by name or ID..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="input-default text-xs py-1.5 pl-9 bg-neutral-50 dark:bg-neutral-955 border-neutral-200/80 dark:border-neutral-900/60"
              />
            </div>
            
            <div className="flex gap-1.5 shrink-0">
              {['all', 'pinned'].map((m) => (
                <button
                  key={m}
                  onClick={() => setFilterMode(m)}
                  className={`px-3 py-1 rounded text-xs font-bold border transition-colors shrink-0 uppercase tracking-wider ${
                    filterMode === m
                      ? 'bg-brand-500/15 border-brand-500/30 text-brand-500'
                      : 'border-transparent text-neutral-450 hover:text-white hover:bg-neutral-800'
                  }`}
                >
                  {m} Huddles
                </button>
              ))}
            </div>
          </motion.div>

          {/* Live vs Pinned / Upcoming Meetings */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
            
            {/* Active Meetings Column */}
            <motion.div variants={itemVariants} className="space-y-3.5">
              <div className="flex justify-between items-center select-none">
                <h3 className="text-xs font-bold text-neutral-455 uppercase tracking-wider">Active Meetings</h3>
                <span className="text-[10px] text-neutral-400 font-bold bg-neutral-100 dark:bg-neutral-900 px-2 py-0.5 rounded">
                  {activeMeetings.length} rooms
                </span>
              </div>

              {activeMeetings.length === 0 ? (
                <Card className="border border-neutral-200/50 dark:border-neutral-900 p-8 text-center text-xs text-neutral-455">
                  No active huddles matching current filter search query.
                </Card>
              ) : (
                <div className="grid grid-cols-1 gap-4">
                  {activeMeetings.map((m) => (
                    <div key={m.id} className="relative group">
                      <MeetingCard
                        title={m.title}
                        roomId={m.roomId}
                        isLive={m.isLive}
                        participants={m.participants}
                        onJoin={() => navigate(`/room?roomId=${m.roomId}`)}
                        className="border border-neutral-200/60 dark:border-neutral-900"
                      />
                      
                      {/* Floating pin toggle button */}
                      <button
                        onClick={() => handleTogglePin(m.id)}
                        className={`absolute top-3.5 right-3.5 p-1 rounded-md transition-colors border select-none ${
                          m.pinned 
                            ? 'bg-brand-500/10 border-brand-500/20 text-brand-500' 
                            : 'bg-white dark:bg-neutral-900 border-neutral-200 dark:border-neutral-800 text-neutral-450 hover:text-white'
                        }`}
                        title={m.pinned ? 'Unpin huddle' : 'Pin huddle'}
                      >
                        <Pin className="h-3.5 w-3.5 fill-current shrink-0" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </motion.div>

            {/* Upcoming/Pinned Meetings Column */}
            <motion.div variants={itemVariants} className="space-y-3.5">
              <div className="flex justify-between items-center select-none">
                <h3 className="text-xs font-bold text-neutral-455 uppercase tracking-wider">Pinned & Scheduled</h3>
                <span className="text-[10px] text-neutral-400 font-bold bg-neutral-100 dark:bg-neutral-900 px-2 py-0.5 rounded">
                  {upcomingMeetings.length} upcoming
                </span>
              </div>

              {upcomingMeetings.length === 0 ? (
                <Card className="border border-neutral-200/50 dark:border-neutral-900 p-8 text-center text-xs text-neutral-455">
                  No scheduled huddles matching current filters.
                </Card>
              ) : (
                <div className="grid grid-cols-1 gap-3.5">
                  {upcomingMeetings.map((meet) => (
                    <Card key={meet.id} variant="default" className="border border-neutral-200/60 dark:border-neutral-900 p-4 relative group">
                      <div className="text-left space-y-1 pr-10">
                        <div className="flex items-center gap-1.5">
                          <span className="text-xs font-bold text-neutral-900 dark:text-white leading-tight">
                            {meet.title}
                          </span>
                          {meet.pinned && (
                            <Pin className="h-3 w-3 text-brand-500 fill-current shrink-0" />
                          )}
                        </div>
                        <div className="flex gap-4 text-[10px] text-neutral-450 select-none">
                          <span className="font-mono">Room: {meet.roomId}</span>
                          <span>Time: Dynamic schedule</span>
                        </div>
                      </div>

                      {/* Join Action button */}
                      <button 
                        onClick={() => navigate(`/room?roomId=${meet.roomId}`)}
                        className="absolute right-4 top-1/2 -translate-y-1/2 p-2 rounded-md bg-neutral-100 dark:bg-neutral-900 text-neutral-455 hover:text-white hover:bg-brand-500 shadow-sm transition-all focus-ring shrink-0"
                      >
                        <ArrowRight className="h-4 w-4" />
                      </button>
                    </Card>
                  ))}
                </div>
              )}
            </motion.div>

          </div>

          {/* Shared Files list */}
          <motion.div variants={itemVariants} className="space-y-3.5">
            <h3 className="text-xs font-bold text-neutral-455 uppercase tracking-wider select-none">Shared Workspace Files</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {recentFiles.map((file, idx) => (
                <FileCard
                  key={idx}
                  name={file.name}
                  size={file.size}
                  type={file.type}
                  onDownload={() => navigate('/app/files')}
                  onShare={() => navigate('/app/files')}
                  className="border border-neutral-200/60 dark:border-neutral-900"
                />
              ))}
            </div>
          </motion.div>

        </div>

        {/* Sidebar Column (4 columns) */}
        <div className="lg:col-span-4 space-y-6">
          
          {/* Quick Actions Card */}
          <motion.div variants={itemVariants}>
            <Card variant="default" className="p-5 space-y-4 border border-neutral-200/60 dark:border-neutral-900">
              <h3 className="text-xs font-bold text-neutral-455 uppercase tracking-wider select-none leading-none">
                Huddle Quick Actions
              </h3>
              <div className="space-y-2 select-none">
                <Button variant="primary" className="w-full text-xs font-semibold" onClick={handleStartInstantHuddle}>
                  <Video className="h-4 w-4 shrink-0" />
                  <span>Start Instant Meeting</span>
                </Button>
                <Button variant="secondary" className="w-full text-xs font-semibold bg-white" onClick={() => navigate('/app/history')}>
                  <CalendarIcon className="h-4 w-4 shrink-0" />
                  <span>Schedule Call</span>
                </Button>
              </div>
            </Card>
          </motion.div>

          {/* Miniature Calendar Widget */}
          <motion.div variants={itemVariants}>
            <Card variant="default" className="p-4 border border-neutral-200/60 dark:border-neutral-900 space-y-3 text-left">
              <div className="flex items-center justify-between text-xs font-bold text-neutral-900 dark:text-white select-none">
                <div className="flex items-center gap-1.5">
                  <CalendarIcon className="h-4 w-4 text-brand-500" />
                  <span>Calendar Overview</span>
                </div>
              </div>
              
              {/* Mini Calendar Grid */}
              <div className="grid grid-cols-7 gap-1 text-[9px] font-bold text-center select-none text-neutral-450">
                <div>Su</div><div>Mo</div><div>Tu</div><div>We</div><div>Th</div><div>Fr</div><div>Sa</div>
                <div className="opacity-20 py-1">28</div><div className="opacity-20 py-1">29</div><div className="opacity-20 py-1">30</div>
                <div className="py-1">1</div><div className="py-1">2</div><div className="py-1">3</div><div className="py-1">4</div>
                <div className="py-1">5</div><div className="py-1">6</div><div className="py-1">7</div>
                <div className="py-1 bg-brand-500 text-white rounded font-bold shadow-xs">8</div>
                {[9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31].map(d => (
                  <div key={d} className="py-1 text-neutral-500 dark:text-neutral-400">{d}</div>
                ))}
              </div>
            </Card>
          </motion.div>

          {/* Notifications Widget */}
          {notifications.length > 0 && (
            <motion.div variants={itemVariants}>
              <Card variant="default" className="p-4 border border-neutral-200/60 dark:border-neutral-900 space-y-3.5 text-left">
                <div className="flex justify-between items-center select-none leading-none">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-neutral-900 dark:text-white">
                    <Bell className="h-4 w-4 text-brand-500 shrink-0" />
                    <span>Huddle Alerts</span>
                  </div>
                  <span className="text-[9px] font-mono text-brand-500 bg-brand-500/10 px-1.5 py-0.5 rounded leading-none shrink-0 font-bold">{notifications.length} new</span>
                </div>

                <div className="divide-y divide-neutral-100 dark:divide-neutral-900 overflow-y-auto max-h-52 pr-1">
                  {notifications.map((notify) => (
                    <div key={notify._id} className="py-3 flex items-start justify-between gap-3 group relative">
                      <div className="space-y-1 text-left min-w-0 pr-6">
                        <span className="block text-xs font-bold text-neutral-850 dark:text-neutral-200 leading-tight truncate">{notify.title}</span>
                        <p className="text-[10px] text-neutral-450 leading-normal">{notify.desc}</p>
                      </div>
                      <IconButton 
                        icon={X} 
                        size="xs" 
                        variant="ghost" 
                        onClick={() => handleDismissNotify(notify._id)}
                        className="absolute right-0 top-2.5 opacity-100 sm:opacity-0 group-hover:opacity-100 transition-opacity text-neutral-400 hover:text-white"
                        aria-label="Dismiss Notification"
                      />
                    </div>
                  ))}
                </div>
              </Card>
            </motion.div>
          )}

        </div>

      </div>

    </motion.div>
  );
};

export default Dashboard;
