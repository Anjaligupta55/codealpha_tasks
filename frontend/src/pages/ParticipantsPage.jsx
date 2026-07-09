import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Users, UserPlus, Search, Shield, Mic, MicOff, Video, VideoOff, 
  Signal, Hand, MoreVertical, Volume2, Check
} from 'lucide-react';
import Card from '../components/Card';
import Avatar from '../components/Avatar';
import Button from '../components/Button';
import IconButton from '../components/IconButton';
import EmptyState from '../components/EmptyState';
import { useAuth } from '../context/AuthContext';
import api from '../utils/api';

// Animated Speaking Sound Wave component
const SpeakingWave = () => (
  <div className="flex items-center gap-0.5 select-none shrink-0" aria-label="Speaking">
    <div className="w-0.5 h-3 bg-brand-500 rounded-full animate-bounce shrink-0" style={{ animationDelay: '0s', animationDuration: '0.6s' }}></div>
    <div className="w-0.5 h-4 bg-brand-500 rounded-full animate-bounce shrink-0" style={{ animationDelay: '0.15s', animationDuration: '0.5s' }}></div>
    <div className="w-0.5 h-2 bg-brand-500 rounded-full animate-bounce shrink-0" style={{ animationDelay: '0.3s', animationDuration: '0.7s' }}></div>
  </div>
);

/**
 * ConnectHub Workspace Huddle Participants Directory Page
 */
const ParticipantsPage = () => {
  const { user: localUser } = useAuth();
  const [searchQuery, setSearchQuery] = useState('');
  const [showInviteAlert, setShowInviteAlert] = useState(false);
  const [participants, setParticipants] = useState([]);

  // Fetch list on mount
  const fetchParticipants = async () => {
    try {
      const response = await api.get('/users');
      if (response.data?.status === 'success') {
        const usersList = response.data.users || [];
        const mapped = usersList.map((u, index) => {
          const isCurrentUser = localUser && (u._id === localUser.id || u._id === localUser._id);
          const displayName = u.name || 'Unknown Teammate';

          return {
            id: u._id || `user-key-${index}`,
            name: isCurrentUser ? `${displayName} (You)` : displayName,
            role: u.role === 'admin' ? 'Admin / Host' : 'Teammate',
            initials: displayName ? displayName.split(' ').map(n => n[0]).join('').toUpperCase() : 'PE',
            active: u.status === 'online',
            speaking: false,
            isHost: u.role === 'admin',
            micMuted: false,
            cameraMuted: false,
            signal: 'good',
            handRaised: false,
          };
        });
        setParticipants(mapped);
      }
    } catch (err) {
      console.error('Failed to load workspace directory:', err);
    }
  };

  useEffect(() => {
    fetchParticipants();
  }, [localUser]);

  const handleInviteClick = () => {
    setShowInviteAlert(true);
    navigator.clipboard.writeText(window.location.origin + '/room?roomId=CH-DS-SYNC');
    setTimeout(() => setShowInviteAlert(false), 3000);
  };

  const getSignalColor = (level) => {
    switch (level) {
      case 'good':
        return 'text-success-500';
      case 'fair':
        return 'text-warning-500';
      case 'poor':
        return 'text-error-500';
      default:
        return 'text-neutral-400';
    }
  };

  // Filter list by search query safely to prevent crashes on missing names/roles
  const filteredList = (participants || []).filter(p => {
    const nameStr = p?.name || '';
    const roleStr = p?.role || '';
    return nameStr.toLowerCase().includes(searchQuery.toLowerCase()) ||
           roleStr.toLowerCase().includes(searchQuery.toLowerCase());
  });

  // Group by Host vs Guests
  const hosts = filteredList.filter(p => p.isHost);
  const guests = filteredList.filter(p => !p.isHost);

  return (
    <div className="space-y-6 text-left max-w-4xl mx-auto select-none">
      
      {/* 1. Header & Quick Invite Action */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="space-y-1">
          <h1 className="text-xl font-bold tracking-tight text-neutral-900 dark:text-white">Huddle Directory</h1>
          <p className="text-xs text-neutral-455">View status flags, speaking cues, and connectivity metrics.</p>
        </div>

        <div className="relative flex items-center shrink-0">
          <Button 
            variant="primary" 
            size="sm" 
            className="text-xs font-semibold px-4 py-1.5 shadow-sm"
            onClick={handleInviteClick}
          >
            <UserPlus className="h-4 w-4 shrink-0" />
            <span>Invite Teammates</span>
          </Button>

          {/* Copy alert notification */}
          <AnimatePresence>
            {showInviteAlert && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -5 }}
                className="absolute right-0 top-full mt-2 bg-neutral-900 text-white border border-neutral-800 rounded-md py-1 px-3 text-[10px] flex items-center gap-1.5 shadow-lg select-none whitespace-nowrap z-25"
              >
                <Check className="h-3.5 w-3.5 text-success-500" />
                <span>Huddle URL copied to clipboard!</span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* 2. Search Toolbar Bar */}
      <div className="relative w-full">
        <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-neutral-450">
          <Search className="h-4 w-4" />
        </span>
        <input
          type="text"
          placeholder="Search by name or team role..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="input-default text-xs py-2 pl-9 bg-white dark:bg-neutral-900 border-neutral-200/80 dark:border-neutral-850"
        />
      </div>

      {/* 3. Grouped Participants Rows */}
      {filteredList.length === 0 ? (
        <EmptyState 
          title="No teammates found"
          description="Try adjusting your query syntax to locate other meeting attendees."
          actionText="Clear Search"
          onActionClick={() => setSearchQuery('')}
          className="py-12 border border-dashed border-neutral-200 dark:border-neutral-850 rounded-xl bg-white dark:bg-neutral-955/20"
        />
      ) : (
        <div className="space-y-6">
          
          {/* HOSTS GROUP */}
          {hosts.length > 0 && (
            <div className="space-y-3">
              <div className="flex justify-between items-center select-none border-b border-neutral-100 dark:border-neutral-900 pb-1.5">
                <span className="text-xs font-bold text-neutral-455 uppercase tracking-wider">Hosts ({hosts.length})</span>
              </div>
              <Card variant="default" className="border border-neutral-200/60 dark:border-neutral-900 p-2 divide-y divide-neutral-100 dark:divide-neutral-900">
                {hosts.map((p) => (
                  <div key={p.id} className="p-3 flex items-center justify-between gap-3">
                    
                    {/* User profile detail */}
                    <div className="flex items-center gap-3 min-w-0">
                      <Avatar name={p.name} size="md" status={p.active ? 'online' : 'offline'} className="bg-neutral-80 shrink-0" />
                      <div className="min-w-0 text-left">
                        <span className="block text-xs font-bold text-neutral-850 dark:text-neutral-100 leading-tight truncate">
                          {p.name}
                        </span>
                        <span className="block text-[10px] text-neutral-455 mt-0.5 truncate leading-none uppercase font-mono">
                          {p.role}
                        </span>
                      </div>
                    </div>

                    {/* Badge details */}
                    <div className="flex items-center gap-3 select-none shrink-0">
                      {p.speaking && <SpeakingWave />}
                      
                      <span className="badge badge-brand text-[8px] flex items-center gap-0.5 font-semibold">
                        <Shield className="h-2.5 w-2.5" /> Host
                      </span>
                      
                      <div className="flex items-center gap-1.5">
                        {p.micMuted ? (
                          <span className="p-1 rounded bg-error-500/10 border border-error-500/20 text-error-500"><MicOff className="h-3.5 w-3.5" /></span>
                        ) : (
                          <span className="p-1 rounded bg-neutral-100 dark:bg-neutral-900 text-neutral-455"><Mic className="h-3.5 w-3.5" /></span>
                        )}
                        {p.cameraMuted ? (
                          <span className="p-1 rounded bg-error-500/10 border border-error-500/20 text-error-500"><VideoOff className="h-3.5 w-3.5" /></span>
                        ) : (
                          <span className="p-1 rounded bg-neutral-100 dark:bg-neutral-900 text-neutral-455"><Video className="h-3.5 w-3.5" /></span>
                        )}
                        <span className="p-1 rounded bg-neutral-100 dark:bg-neutral-900">
                          <Signal className={`h-3.5 w-3.5 ${getSignalColor(p.signal)}`} />
                        </span>
                      </div>

                      <IconButton icon={MoreVertical} variant="ghost" size="sm" aria-label="Actions" />
                    </div>

                  </div>
                ))}
              </Card>
            </div>
          )}

          {/* GUESTS GROUP */}
          {guests.length > 0 && (
            <div className="space-y-3">
              <div className="flex justify-between items-center select-none border-b border-neutral-100 dark:border-neutral-900 pb-1.5">
                <span className="text-xs font-bold text-neutral-455 uppercase tracking-wider">Guests ({guests.length})</span>
              </div>
              <Card variant="default" className="border border-neutral-200/60 dark:border-neutral-900 p-2 divide-y divide-neutral-100 dark:divide-neutral-900">
                {guests.map((p) => (
                  <div key={p.id} className="p-3 flex items-center justify-between gap-3">
                    
                    {/* User profile detail */}
                    <div className="flex items-center gap-3 min-w-0">
                      <Avatar name={p.name} size="md" status={p.active ? 'online' : 'offline'} className="bg-neutral-80 shrink-0" />
                      <div className="min-w-0 text-left">
                        <span className="block text-xs font-bold text-neutral-850 dark:text-neutral-100 leading-tight truncate">
                          {p.name}
                        </span>
                        <span className="block text-[10px] text-neutral-455 mt-0.5 truncate leading-none uppercase font-mono">
                          {p.role}
                        </span>
                      </div>
                    </div>

                    {/* Badge details */}
                    <div className="flex items-center gap-3 select-none shrink-0">
                      {p.speaking && <SpeakingWave />}
                      
                      {p.handRaised && (
                        <span className="badge bg-warning-500/10 border border-warning-500/25 text-warning-600 dark:text-warning-400 text-[8px] flex items-center gap-0.5 font-semibold">
                          <Hand className="h-2.5 w-2.5 fill-current" /> Hand Raised
                        </span>
                      )}

                      <div className="flex items-center gap-1.5">
                        {p.micMuted ? (
                          <span className="p-1 rounded bg-error-500/10 border border-error-500/20 text-error-500"><MicOff className="h-3.5 w-3.5" /></span>
                        ) : (
                          <span className="p-1 rounded bg-neutral-100 dark:bg-neutral-900 text-neutral-455"><Mic className="h-3.5 w-3.5" /></span>
                        )}
                        {p.cameraMuted ? (
                          <span className="p-1 rounded bg-error-500/10 border border-error-500/20 text-error-500"><VideoOff className="h-3.5 w-3.5" /></span>
                        ) : (
                          <span className="p-1 rounded bg-neutral-100 dark:bg-neutral-900 text-neutral-455"><Video className="h-3.5 w-3.5" /></span>
                        )}
                        <span className="p-1 rounded bg-neutral-100 dark:bg-neutral-900">
                          <Signal className={`h-3.5 w-3.5 ${getSignalColor(p.signal)}`} />
                        </span>
                      </div>

                      <IconButton icon={MoreVertical} variant="ghost" size="sm" aria-label="Actions" />
                    </div>

                  </div>
                ))}
              </Card>
            </div>
          )}

        </div>
      )}

    </div>
  );
};

export default ParticipantsPage;
