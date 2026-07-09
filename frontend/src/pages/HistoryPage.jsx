import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Search, Grid, List, Calendar as CalendarIcon, Video, 
  Calendar, Clock, Users, FolderOpen, ArrowRight, Share2, 
  Trash2, Download, ExternalLink, ChevronLeft, ChevronRight, ShieldAlert, Check
} from 'lucide-react';
import Card from '../components/Card';
import Avatar from '../components/Avatar';
import Button from '../components/Button';
import IconButton from '../components/IconButton';
import EmptyState from '../components/EmptyState';
import api from '../utils/api';

/**
 * ConnectHub Meeting History Page with Grid, Table, and Calendar Views
 */
const HistoryPage = () => {
  const navigate = useNavigate();

  // Page states
  const [viewMode, setViewMode] = useState('grid'); // 'grid' | 'table' | 'calendar'
  const [searchQuery, setSearchQuery] = useState('');
  const [recordFilter, setRecordFilter] = useState('all'); // 'all' | 'recorded'
  const [dateRange, setDateRange] = useState('all'); // 'all' | '7days' | '30days'
  const [sortOption, setSortOption] = useState('newest'); // 'newest' | 'duration'
  
  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 3;

  // Alerts
  const [toastMessage, setToastMessage] = useState('');

  // Dynamic canvas huddles state
  const [meetings, setMeetings] = useState([]);

  // Fetch histories list
  const fetchMeetingHistory = async () => {
    try {
      const response = await api.get('/meetings/history');
      if (response.data?.status === 'success') {
        const mapped = (response.data.history || []).map((m) => {
          const start = m.startedAt ? new Date(m.startedAt) : null;
          const end = m.endedAt ? new Date(m.endedAt) : null;
          const diffMins = start && end ? Math.round((end - start) / 60000) : null;

          return {
            id: m.meetingId,
            name: m.meetingName || 'Sprint Huddle Sync',
            date: new Date(m.createdAt).toLocaleDateString([], { month: 'long', day: 'numeric', year: 'numeric' }),
            daysAgo: Math.round((Date.now() - new Date(m.createdAt)) / (1000 * 60 * 60 * 24)),
            duration: diffMins ? `${diffMins} mins` : 'N/A',
            participants: (m.participants || []).map((p) => ({
              initials: p.user?.name ? p.user.name.split(' ').map(n => n[0]).join('').toUpperCase() : 'PE'
            })),
            filesCount: 0,
            recorded: m.status === 'concluded',
            roomId: m.meetingId,
          };
        });
        setMeetings(mapped);
      }
    } catch (err) {
      console.error('Failed to load huddle logs:', err);
    }
  };

  useEffect(() => {
    fetchMeetingHistory();
  }, []);

  // Handle actions
  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this huddle log?')) return;
    try {
      const response = await api.delete(`/meetings/${id}`);
      if (response.data?.status === 'success') {
        setMeetings(meetings.filter(m => m.id !== id));
        triggerToast('Meeting log deleted successfully.');
      }
    } catch (err) {
      console.error('Deletion failed:', err);
      alert(err.response?.data?.message || 'Unauthorized deletion.');
    }
  };

  const handleShare = (roomId) => {
    navigator.clipboard.writeText(`https://meet.connecthub.com/${roomId}`);
    triggerToast('Meeting share link copied to clipboard!');
  };

  const handleExport = (name) => {
    triggerToast(`Exported history sheet for "${name}"`);
  };

  const triggerToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(''), 3000);
  };

  // Filter & Sort Logic
  const filteredMeetings = meetings
    .filter(m => {
      const matchesSearch = m.name.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesRecord = recordFilter === 'all' ? true : m.recorded;
      
      let matchesDate = true;
      if (dateRange === '7days') matchesDate = m.daysAgo <= 7;
      if (dateRange === '30days') matchesDate = m.daysAgo <= 30;

      return matchesSearch && matchesRecord && matchesDate;
    })
    .sort((a, b) => {
      if (sortOption === 'newest') return a.daysAgo - b.daysAgo; // smaller daysAgo = newer
      if (sortOption === 'duration') return b.durationSec - a.durationSec;
      return 0;
    });

  // Pagination logic
  const totalPages = Math.ceil(filteredMeetings.length / itemsPerPage);
  const paginatedMeetings = filteredMeetings.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  return (
    <div className="space-y-6 text-left max-w-7xl mx-auto select-none">
      
      {/* Toast Alert popups */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 15, scale: 0.95 }}
            className="fixed bottom-5 right-5 z-50 bg-neutral-900 border border-neutral-800 text-white py-2.5 px-4 rounded-lg shadow-xl text-xs font-semibold flex items-center gap-2"
          >
            <Check className="h-4 w-4 text-success-500 shrink-0" />
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 1. Header Toolbar Title & View switcher */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="space-y-1">
          <h1 className="text-xl font-bold tracking-tight text-neutral-900 dark:text-white">Meeting History</h1>
          <p className="text-xs text-neutral-450">Review archived huddle recordings, shared drives, and attendee lists.</p>
        </div>

        {/* View mode toggle switches */}
        <div className="flex items-center gap-1 bg-white dark:bg-neutral-900 p-1 rounded-md border border-neutral-200/60 dark:border-neutral-850 shadow-sm shrink-0">
          <IconButton 
            icon={Grid} 
            variant={viewMode === 'grid' ? 'primary' : 'ghost'} 
            size="sm" 
            onClick={() => setViewMode('grid')}
            aria-label="Grid View"
          />
          <IconButton 
            icon={List} 
            variant={viewMode === 'table' ? 'primary' : 'ghost'} 
            size="sm" 
            onClick={() => setViewMode('table')}
            aria-label="Table View"
          />
          <IconButton 
            icon={CalendarIcon} 
            variant={viewMode === 'calendar' ? 'primary' : 'ghost'} 
            size="sm" 
            onClick={() => setViewMode('calendar')}
            aria-label="Calendar View"
          />
        </div>
      </div>

      {/* 2. Filters & Sort Controls */}
      {viewMode !== 'calendar' && (
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 bg-white dark:bg-neutral-900 border border-neutral-200/50 dark:border-neutral-850 p-4 rounded-xl shadow-xs">
          {/* Search input */}
          <div className="relative col-span-1 sm:col-span-2">
            <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-neutral-400">
              <Search className="h-4 w-4" />
            </span>
            <input
              type="text"
              placeholder="Search by meeting name..."
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setCurrentPage(1);
              }}
              className="input-default text-xs py-1.5 pl-9 bg-neutral-50 dark:bg-neutral-950 border-neutral-200/80 dark:border-neutral-900/60"
            />
          </div>

          {/* Recording filter */}
          <div>
            <select
              value={recordFilter}
              onChange={(e) => {
                setRecordFilter(e.target.value);
                setCurrentPage(1);
              }}
              className="select-default text-xs py-1.5 bg-neutral-50 dark:bg-neutral-950 border-neutral-200/80 dark:border-neutral-900/60"
            >
              <option value="all">All Recording Status</option>
              <option value="recorded">Recorded Only</option>
            </select>
          </div>

          {/* Sort options */}
          <div>
            <select
              value={sortOption}
              onChange={(e) => {
                setSortOption(e.target.value);
                setCurrentPage(1);
              }}
              className="select-default text-xs py-1.5 bg-neutral-50 dark:bg-neutral-950 border-neutral-200/80 dark:border-neutral-900/60"
            >
              <option value="newest">Sort by: Newest</option>
              <option value="duration">Sort by: Duration</option>
            </select>
          </div>
        </div>
      )}

      {/* 3. Render Views */}
      {filteredMeetings.length === 0 && viewMode !== 'calendar' ? (
        <EmptyState 
          title="No history logs found"
          description="Try modifying search queries or adjusting date filter criteria."
          actionText="Reset All Filters"
          onActionClick={() => {
            setSearchQuery('');
            setRecordFilter('all');
            setDateRange('all');
            setSortOption('newest');
          }}
          className="py-16 border border-dashed border-neutral-200 dark:border-neutral-850 rounded-xl bg-white dark:bg-neutral-950/20"
        />
      ) : (
        <div>
          {/* VIEW: GRID */}
          {viewMode === 'grid' && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {paginatedMeetings.map((m) => (
                <Card key={m.id} variant="default" className="border border-neutral-200/60 dark:border-neutral-900 hover:border-neutral-300 dark:hover:border-neutral-850 transition-colors p-5 flex flex-col justify-between h-[180px]">
                  
                  {/* Card Header info */}
                  <div className="flex items-start justify-between">
                    <div className="space-y-1">
                      <span className="badge badge-neutral text-[8px] font-mono select-none uppercase tracking-wider">{m.roomId}</span>
                      <h3 className="text-xs sm:text-sm font-bold text-neutral-850 dark:text-neutral-100 truncate max-w-[170px] leading-tight">
                        {m.name}
                      </h3>
                      <span className="block text-[10px] text-neutral-400 select-none font-mono mt-0.5">{m.date}</span>
                    </div>

                    {m.recorded ? (
                      <span className="badge badge-brand text-[8px] font-semibold flex items-center gap-0.5">Recorded</span>
                    ) : (
                      <span className="badge badge-neutral text-[8px] font-semibold flex items-center gap-0.5 text-neutral-450">Not Recorded</span>
                    )}
                  </div>

                  {/* Card Body stats */}
                  <div className="flex items-center gap-4 text-[10px] text-neutral-450 font-medium select-none mt-2">
                    <div className="flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5" />
                      <span>{m.duration}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <FolderOpen className="h-3.5 w-3.5" />
                      <span>{m.filesCount} shared</span>
                    </div>
                    
                    {/* Avatars stacks */}
                    <div className="flex -space-x-1 overflow-hidden shrink-0">
                      {m.participants.slice(0, 3).map((p, idx) => (
                        <div key={idx} className="avatar avatar-xs border border-white dark:border-neutral-950 shrink-0">
                          <span className="avatar-fallback text-[7px] bg-neutral-100 dark:bg-neutral-900">{p.initials}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Actions buttons */}
                  <div className="flex gap-1.5 pt-3 border-t border-neutral-100 dark:border-neutral-900 select-none mt-3 shrink-0">
                    <Button variant="secondary" size="xs" className="flex-1 text-[10px] py-1" onClick={() => window.location.href = '/room'}>
                      <ExternalLink className="h-3 w-3 shrink-0" />
                      <span>Open</span>
                    </Button>
                    <IconButton icon={Share2} variant="secondary" size="sm" onClick={() => handleShare(m.roomId)} aria-label="Share meeting link" />
                    <IconButton icon={Download} variant="secondary" size="sm" onClick={() => handleExport(m.name)} aria-label="Export metadata sheet" />
                    <IconButton icon={Trash2} variant="secondary" size="sm" className="hover:text-error-500" onClick={() => handleDelete(m.id)} aria-label="Delete logs" />
                  </div>

                </Card>
              ))}
            </div>
          )}

          {/* VIEW: TABLE */}
          {viewMode === 'table' && (
            <Card variant="default" className="border border-neutral-200/60 dark:border-neutral-900 overflow-x-auto p-1.5">
              <table className="w-full text-left border-collapse text-xs select-none">
                <thead>
                  <tr className="border-b border-neutral-150 dark:border-neutral-900 text-neutral-400 font-bold uppercase tracking-wider">
                    <th className="p-3">Meeting Name</th>
                    <th className="p-3">Date</th>
                    <th className="p-3">Duration</th>
                    <th className="p-3">Attendees</th>
                    <th className="p-3">Files</th>
                    <th className="p-3">Status</th>
                    <th className="p-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-100/50 dark:divide-neutral-900/50">
                  {paginatedMeetings.map((m) => (
                    <tr key={m.id} className="hover:bg-neutral-50/50 dark:hover:bg-neutral-900/30">
                      <td className="p-3 font-bold text-neutral-900 dark:text-white max-w-[150px] truncate">{m.name}</td>
                      <td className="p-3 text-neutral-450 font-mono">{m.date}</td>
                      <td className="p-3 text-neutral-500 font-medium">{m.duration}</td>
                      <td className="p-3 text-neutral-450">{m.participants.length} users</td>
                      <td className="p-3 text-neutral-450">{m.filesCount} files</td>
                      <td className="p-3">
                        {m.recorded ? (
                          <span className="badge badge-brand text-[8px] font-semibold">Recorded</span>
                        ) : (
                          <span className="badge badge-neutral text-[8px] font-semibold text-neutral-450">No Rec</span>
                        )}
                      </td>
                      <td className="p-3 text-right">
                        <div className="flex gap-1.5 justify-end">
                          <Button variant="secondary" size="xs" className="text-[10px] py-1 px-3.5" onClick={() => window.location.href = '/room'}>
                            <span>Open</span>
                          </Button>
                          <IconButton icon={Share2} variant="ghost" size="sm" onClick={() => handleShare(m.roomId)} aria-label="Share Link" />
                          <IconButton icon={Trash2} variant="ghost" size="sm" className="hover:text-error-500" onClick={() => handleDelete(m.id)} aria-label="Delete" />
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </Card>
          )}

          {/* VIEW: CALENDAR */}
          {viewMode === 'calendar' && (
            <div className="space-y-4">
              <span className="block text-[9px] font-bold text-neutral-455 uppercase tracking-widest text-center select-none">July 2026 Mock Schedule</span>
              
              <Card variant="default" className="border border-neutral-200/60 dark:border-neutral-900 p-4 max-w-4xl mx-auto shadow-sm">
                
                {/* Day Headers */}
                <div className="grid grid-cols-7 gap-1 text-center font-bold text-neutral-400 text-[10px] uppercase pb-2 border-b border-neutral-100 dark:border-neutral-900 select-none">
                  <div>Sun</div>
                  <div>Mon</div>
                  <div>Tue</div>
                  <div>Wed</div>
                  <div>Thu</div>
                  <div>Fri</div>
                  <div>Sat</div>
                </div>

                {/* Calendar Grid block cells */}
                <div className="grid grid-cols-7 gap-1 mt-2 text-[10px] font-medium leading-none text-left select-none">
                  {/* Empty slots for June offsets */}
                  <div className="h-20 bg-neutral-50/20 dark:bg-neutral-955/10 border border-neutral-100/50 dark:border-neutral-900/60 rounded p-1.5 opacity-30">28</div>
                  <div className="h-20 bg-neutral-50/20 dark:bg-neutral-955/10 border border-neutral-100/50 dark:border-neutral-900/60 rounded p-1.5 opacity-30">29</div>
                  <div className="h-20 bg-neutral-50/20 dark:bg-neutral-955/10 border border-neutral-100/50 dark:border-neutral-900/60 rounded p-1.5 opacity-30">30</div>
                  
                  {/* July Dates */}
                  <div className="h-20 border border-neutral-150 dark:border-neutral-900 rounded p-1.5 flex flex-col justify-between">
                    <span className="text-neutral-400">1</span>
                  </div>
                  
                  {/* July 2 (Billing API Bug Review) */}
                  <div className="h-20 border border-neutral-150 dark:border-neutral-900 rounded p-1.5 flex flex-col justify-between">
                    <span className="text-neutral-400">2</span>
                    <div 
                      onClick={() => handleShare('CH-BILL-BUG')}
                      className="bg-brand-500/10 border border-brand-500/25 p-1 rounded text-[8px] font-bold text-brand-500 truncate cursor-pointer leading-tight"
                    >
                      Bug Review
                    </div>
                  </div>

                  <div className="h-20 border border-neutral-150 dark:border-neutral-900 rounded p-1.5 flex flex-col justify-between">
                    <span className="text-neutral-400">3</span>
                  </div>
                  <div className="h-20 border border-neutral-150 dark:border-neutral-900 rounded p-1.5 flex flex-col justify-between">
                    <span className="text-neutral-400">4</span>
                  </div>

                  {/* July 5 (Strategy Alignment) */}
                  <div className="h-20 border border-neutral-150 dark:border-neutral-900 rounded p-1.5 flex flex-col justify-between">
                    <span className="text-neutral-400">5</span>
                    <div 
                      onClick={() => handleShare('CH-STRAT-Q3')}
                      className="bg-brand-500/10 border border-brand-500/25 p-1 rounded text-[8px] font-bold text-brand-500 truncate cursor-pointer leading-tight"
                    >
                      Q3 Strategy
                    </div>
                  </div>

                  <div className="h-20 border border-neutral-150 dark:border-neutral-900 rounded p-1.5 flex flex-col justify-between">
                    <span className="text-neutral-400">6</span>
                  </div>

                  {/* July 7 (API Standup) */}
                  <div className="h-20 border border-neutral-150 dark:border-neutral-900 rounded p-1.5 flex flex-col justify-between">
                    <span className="text-neutral-400">7</span>
                    <div 
                      onClick={() => handleShare('CH-GATE-DEV')}
                      className="bg-brand-500/10 border border-brand-500/25 p-1 rounded text-[8px] font-bold text-brand-500 truncate cursor-pointer leading-tight"
                    >
                      Gateway Sync
                    </div>
                  </div>

                  {/* July 8 (Sprint Sync) */}
                  <div className="h-20 border border-brand-500 bg-brand-50/20 dark:border-brand-900 rounded p-1.5 flex flex-col justify-between shadow-sm">
                    <span className="text-brand-500 font-bold">8</span>
                    <div 
                      onClick={() => handleShare('CH-DS-SYNC')}
                      className="bg-brand-500 text-white p-1 rounded text-[8px] font-bold truncate cursor-pointer leading-tight shadow-xs"
                    >
                      Sprint Sync
                    </div>
                  </div>

                  {/* Other standard cells */}
                  {[9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31].map((day) => (
                    <div key={day} className="h-20 border border-neutral-150 dark:border-neutral-900 rounded p-1.5 flex flex-col justify-between opacity-50">
                      <span className="text-neutral-450">{day}</span>
                    </div>
                  ))}
                  
                  {/* June placeholders */}
                  <div className="h-20 bg-neutral-50/20 dark:bg-neutral-955/10 border border-neutral-100/50 dark:border-neutral-900/60 rounded p-1.5 opacity-30">1</div>
                </div>

              </Card>
            </div>
          )}

          {/* PAGINATION CONTROLS */}
          {viewMode !== 'calendar' && totalPages > 1 && (
            <div className="flex items-center justify-between border-t border-neutral-200/80 dark:border-neutral-900 pt-4 mt-6 select-none text-xs font-semibold text-neutral-450">
              <span>
                Page {currentPage} of {totalPages}
              </span>
              <div className="flex gap-2">
                <Button
                  variant="secondary"
                  size="xs"
                  disabled={currentPage === 1}
                  onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                  className="py-1 px-3"
                >
                  <ChevronLeft className="h-4 w-4 shrink-0" />
                  <span>Previous</span>
                </Button>
                <Button
                  variant="secondary"
                  size="xs"
                  disabled={currentPage === totalPages}
                  onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                  className="py-1 px-3"
                >
                  <span>Next</span>
                  <ChevronRight className="h-4 w-4 shrink-0" />
                </Button>
              </div>
            </div>
          )}

        </div>
      )}

    </div>
  );
};

export default HistoryPage;
