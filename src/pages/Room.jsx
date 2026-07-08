import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Video, Mic, MicOff, VideoOff, Monitor, Palette, MessageSquare, Users, FolderOpen, 
  Settings, PhoneOff, Wifi, Info, Send, Download, Paperclip, ChevronRight, X,
  Pin, MoreHorizontal, Shield, Signal, Volume2
} from 'lucide-react';
import Card from '../components/Card';
import Avatar from '../components/Avatar';
import Button from '../components/Button';
import IconButton from '../components/IconButton';
import FileCard from '../components/FileCard';
import MeetingToolbar from '../components/MeetingToolbar';
import MeetingSidebar from '../components/MeetingSidebar';

/**
 * Enhanced ConnectHub Google Meet-style Meeting Room
 */
const Room = () => {
  // UI states (for mock toggles)
  const [micActive, setMicActive] = useState(true);
  const [videoActive, setVideoActive] = useState(true);
  const [screenSharing, setScreenSharing] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [activeTab, setActiveTab] = useState('chat'); // 'chat' | 'participants' | 'files'
  const [chatMessage, setChatMessage] = useState('');
  
  // Interactive Grid count state
  const [gridCount, setGridCount] = useState(4); // 1 | 2 | 4 | 6 | 9
  const [pinnedId, setPinnedId] = useState(null);
  const [raiseHandActive, setRaiseHandActive] = useState(false);
  const [recordActive, setRecordActive] = useState(false);

  // Full 9-participant mock dataset
  const allParticipants = [
    { id: 1, name: 'Sarah Jenkins', role: 'Presenter', initials: 'SJ', active: true, speaking: true, isHost: true, micMuted: false, cameraMuted: false, signal: 'good' },
    { id: 2, name: 'Alex Mercer (You)', role: 'Developer', initials: 'AM', active: true, speaking: false, isHost: false, micMuted: !micActive, cameraMuted: !videoActive, signal: 'good' },
    { id: 3, name: 'Emily Watson', role: 'Product Manager', initials: 'EW', active: true, speaking: false, isHost: false, micMuted: true, cameraMuted: true, signal: 'fair' },
    { id: 4, name: 'Mike Rossi', role: 'Designer', initials: 'MR', active: true, speaking: false, isHost: false, micMuted: false, cameraMuted: true, signal: 'good' },
    { id: 5, name: 'David Lee', role: 'Backend Lead', initials: 'DL', active: true, speaking: false, isHost: false, micMuted: false, cameraMuted: false, signal: 'poor' },
    { id: 6, name: 'Rachel Green', role: 'QA Lead', initials: 'RG', active: true, speaking: false, isHost: false, micMuted: true, cameraMuted: false, signal: 'good' },
    { id: 7, name: 'John Doe', role: 'DevOps', initials: 'JD', active: true, speaking: false, isHost: false, micMuted: false, cameraMuted: true, signal: 'fair' },
    { id: 8, name: 'Clara Oswald', role: 'Copywriter', initials: 'CO', active: true, speaking: false, isHost: false, micMuted: true, cameraMuted: true, signal: 'good' },
    { id: 9, name: 'James Smith', role: 'Security', initials: 'JS', active: true, speaking: false, isHost: false, micMuted: false, cameraMuted: false, signal: 'good' },
  ];

  // Slice participants list depending on selected layout count
  const currentParticipants = allParticipants.slice(0, gridCount);

  const messages = [
    { sender: 'Sarah Jenkins', text: 'I am sharing my Figma layout spec now.', time: '14:24' },
    { sender: 'Alex Mercer', text: 'Looks clean! The typography matches the design system perfectly.', time: '14:24' },
    { sender: 'Emily Watson', text: 'Great. Let’s make sure we document these spacings in the workspace wiki.', time: '14:25' },
  ];

  const filesShared = [
    { name: 'landing-page-wireframe.png', size: '1.8 MB', type: 'image' },
    { name: 'brand-identity.pdf', size: '4.5 MB', type: 'text' },
  ];

  const toggleSidebar = (tab) => {
    if (sidebarOpen && activeTab === tab) {
      setSidebarOpen(false);
    } else {
      setSidebarOpen(true);
      setActiveTab(tab);
    }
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

  // Grid responsiveness builder
  const getGridClasses = () => {
    // If someone is pinned, render a split: pinned takes left/top, others stack
    if (pinnedId && currentParticipants.some(p => p.id === pinnedId)) {
      return 'grid grid-cols-1 lg:grid-cols-4 gap-4';
    }

    switch (gridCount) {
      case 1:
        return 'grid grid-cols-1 max-w-2xl mx-auto h-[400px] gap-4';
      case 2:
        return 'grid grid-cols-1 md:grid-cols-2 max-w-4xl mx-auto h-[360px] gap-4';
      case 6:
        return 'grid grid-cols-2 md:grid-cols-3 max-w-5xl mx-auto gap-4';
      case 9:
        return 'grid grid-cols-3 max-w-5xl mx-auto gap-4';
      case 4:
      default:
        return 'grid grid-cols-2 max-w-4xl mx-auto gap-4';
    }
  };

  return (
    <div className="h-screen bg-neutral-950 text-white flex flex-col justify-between overflow-hidden font-sans select-none">
      
      {/* 1. TOP HEADER */}
      <header className="h-14 border-b border-neutral-900 bg-neutral-955/85 px-4 flex items-center justify-between shrink-0">
        
        {/* Left: Title & Room identifier */}
        <div className="flex items-center gap-3">
          <div className="flex flex-col text-left">
            <span className="text-xs font-bold tracking-tight">Design System Sprint Sync</span>
            <span className="text-[10px] text-neutral-450 font-mono flex items-center gap-1">
              <span>02:14:25</span>
              <span className="h-1 w-1 rounded-full bg-neutral-600"></span>
              <span>CH-DS-SYNC</span>
            </span>
          </div>
          <span className="badge badge-brand animate-pulse text-[9px] font-semibold tracking-tight uppercase">Live</span>
        </div>

        {/* Center: Interactive Grid Count Selectors (Wow factor demo) */}
        <div className="flex items-center gap-1.5 bg-neutral-900 p-1 rounded-md border border-neutral-850">
          <span className="text-[9px] text-neutral-500 font-bold uppercase tracking-wider px-2 select-none">Grid Test:</span>
          {[1, 2, 4, 6, 9].map((num) => (
            <button
              key={num}
              onClick={() => {
                setGridCount(num);
                // Clear pin state if participant no longer visible
                if (pinnedId && num < pinnedId) setPinnedId(null);
              }}
              className={`px-2.5 py-1 text-[10px] font-bold rounded transition-colors ${
                gridCount === num 
                  ? 'bg-brand-500 text-white' 
                  : 'text-neutral-400 hover:text-white hover:bg-neutral-800'
              }`}
            >
              {num}P
            </button>
          ))}
        </div>

        {/* Right: Actions */}
        <div className="flex items-center gap-2">
          <IconButton 
            icon={Settings} 
            variant="ghost" 
            size="sm" 
            className="text-neutral-400 hover:text-white"
            aria-label="Settings"
          />
          <Button 
            variant="danger" 
            size="sm" 
            className="text-xs font-semibold px-4 animate-fade-in"
            onClick={() => window.location.href = '/app'}
          >
            <PhoneOff className="h-4 w-4" />
            <span>Leave</span>
          </Button>
        </div>

      </header>

      {/* CENTER WORKSPACE LAYOUT (Video grid + right panel) */}
      <div className="flex-1 flex overflow-hidden">
        
        {/* 2. VIDEO GRID */}
        <main className="flex-1 p-6 bg-neutral-960 flex flex-col justify-center items-center overflow-hidden">
          
          <div className="w-full h-full max-w-6xl mx-auto flex flex-col justify-center gap-4 min-h-0">
            
            {pinnedId && currentParticipants.some(p => p.id === pinnedId) ? (
              /* PINNED VIEW SPLIT CONTAINER */
              <div className="flex-1 grid grid-cols-1 lg:grid-cols-4 gap-4 min-h-0">
                {/* Left/Main Pinned frame */}
                <div className="lg:col-span-3 h-full">
                  {(() => {
                    const pinnedUser = currentParticipants.find(p => p.id === pinnedId);
                    return (
                      <div className={`relative rounded-lg overflow-hidden border-2 h-full flex flex-col items-center justify-center bg-neutral-900 ${
                        pinnedUser.speaking ? 'border-brand-500' : 'border-neutral-850'
                      }`}>
                        
                        {/* Video / Avatar Mock */}
                        {pinnedUser.cameraMuted ? (
                          <Avatar name={pinnedUser.name} size="xl" className="bg-neutral-800" />
                        ) : (
                          <div className="h-full w-full bg-neutral-950 flex flex-col items-center justify-center select-none text-neutral-500 gap-1.5">
                            <Avatar name={pinnedUser.name} size="xl" className="border border-neutral-800" />
                            <span className="text-[10px]">Camera active</span>
                          </div>
                        )}

                        {/* Top bar indicators */}
                        <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
                          <div className="flex items-center gap-1.5">
                            {pinnedUser.isHost && (
                              <span className="badge badge-brand text-[8px] flex items-center gap-0.5"><Shield className="h-2.5 w-2.5" /> Host</span>
                            )}
                            {pinnedUser.speaking && (
                              <span className="badge badge-brand text-[8px] flex items-center gap-0.5"><Volume2 className="h-2.5 w-2.5 animate-pulse" /> Speaking</span>
                            )}
                          </div>
                          
                          {/* Connection bars */}
                          <div className="flex items-center gap-1.5 bg-neutral-900/60 p-1 rounded-md">
                            <Signal className={`h-3 w-3 ${getSignalColor(pinnedUser.signal)}`} />
                          </div>
                        </div>

                        {/* Bottom bar overlays */}
                        <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between">
                          <span className="bg-neutral-900/80 px-2 py-0.5 rounded text-[9px] text-white truncate max-w-[150px]">{pinnedUser.name}</span>
                          <div className="flex items-center gap-1.5">
                            {pinnedUser.micMuted ? (
                              <span className="p-1 rounded bg-error-500 text-white shrink-0"><MicOff className="h-3 w-3" /></span>
                            ) : (
                              <span className="p-1 rounded bg-neutral-900 text-white shrink-0"><Mic className="h-3 w-3" /></span>
                            )}
                            <button
                              onClick={() => setPinnedId(null)}
                              className="p-1 rounded bg-brand-500 text-white focus-ring"
                            >
                              <Pin className="h-3 w-3 fill-current" />
                            </button>
                            <button className="p-1 rounded bg-neutral-900 text-neutral-400 hover:text-white"><MoreHorizontal className="h-3 w-3" /></button>
                          </div>
                        </div>

                      </div>
                    );
                  })()}
                </div>

                {/* Right Stack for other participants */}
                <div className="lg:col-span-1 flex flex-col gap-3 overflow-y-auto pr-1">
                  {currentParticipants.filter(p => p.id !== pinnedId).map((p) => (
                    <div key={p.id} className={`relative rounded-lg overflow-hidden border bg-neutral-900 h-32 flex flex-col items-center justify-center shrink-0 ${
                      p.speaking ? 'border-brand-500' : 'border-neutral-850'
                    }`}>
                      {p.cameraMuted ? (
                        <Avatar name={p.name} size="md" className="bg-neutral-800" />
                      ) : (
                        <div className="h-full w-full bg-neutral-950 flex flex-col items-center justify-center select-none text-neutral-500 gap-1">
                          <Avatar name={p.name} size="md" className="border border-neutral-800" />
                        </div>
                      )}
                      
                      {/* Name tags */}
                      <div className="absolute bottom-2 left-2 right-2 flex items-center justify-between">
                        <span className="bg-neutral-900/80 px-1.5 py-0.5 rounded text-[8px] text-white truncate max-w-[80px]">{p.name}</span>
                        <div className="flex items-center gap-1 shrink-0">
                          {p.micMuted && (
                            <span className="p-0.5 rounded bg-error-500 text-white shrink-0"><MicOff className="h-2.5 w-2.5" /></span>
                          )}
                          <button onClick={() => setPinnedId(p.id)} className="p-0.5 rounded bg-neutral-900 text-neutral-400 hover:text-white"><Pin className="h-2.5 w-2.5" /></button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              /* SYMMETRIC GRID WITH SMOOTH MOVEMENT */
              <div className={getGridClasses()}>
                {currentParticipants.map((p) => (
                  <motion.div
                    layout
                    key={p.id}
                    className={`relative rounded-lg overflow-hidden border-2 bg-neutral-900 flex flex-col items-center justify-center min-h-[140px] shadow-sm transition-all duration-300 ${
                      p.speaking ? 'border-brand-500 shadow-brand-500/5' : 'border-neutral-850'
                    }`}
                  >
                    
                    {/* Video Placeholder / Camera Muted Fallback */}
                    {p.cameraMuted ? (
                      <Avatar name={p.name} size="xl" className="bg-neutral-850" />
                    ) : (
                      <div className="h-full w-full bg-neutral-950 flex flex-col items-center justify-center select-none text-neutral-500 gap-1.5">
                        <Avatar name={p.name} size="xl" className="border border-neutral-850" />
                        <span className="text-[10px] text-neutral-600">Video Canvas</span>
                      </div>
                    )}

                    {/* Top status bar overlays */}
                    <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
                      <div className="flex items-center gap-1.5 select-none">
                        {p.isHost && (
                          <span className="badge badge-brand text-[8px] flex items-center gap-0.5"><Shield className="h-2.5 w-2.5" /> Host</span>
                        )}
                        {p.speaking && (
                          <span className="badge badge-brand text-[8px] flex items-center gap-0.5 bg-brand-500 text-white animate-pulse"><Volume2 className="h-2.5 w-2.5" /> Speaking</span>
                        )}
                      </div>
                      
                      {/* Connection quality signal */}
                      <div className="flex items-center gap-1 bg-neutral-900/60 p-1 rounded">
                        <Signal className={`h-3 w-3 ${getSignalColor(p.signal)}`} />
                      </div>
                    </div>

                    {/* Bottom overlay controllers */}
                    <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between">
                      <span className="bg-neutral-900/80 px-2 py-0.5 rounded text-[9px] text-white truncate max-w-[120px] select-none">
                        {p.name}
                      </span>
                      
                      <div className="flex items-center gap-1.5 select-none">
                        {p.micMuted ? (
                          <span className="p-1 rounded bg-error-500 text-white shrink-0">
                            <MicOff className="h-3 w-3" />
                          </span>
                        ) : (
                          <span className="p-1 rounded bg-neutral-900 text-white shrink-0">
                            <Mic className="h-3 w-3" />
                          </span>
                        )}
                        <button
                          onClick={() => setPinnedId(p.id)}
                          className="p-1 rounded bg-neutral-900 text-neutral-400 hover:text-white hover:bg-neutral-800 transition-colors focus-ring"
                          aria-label="Pin User"
                        >
                          <Pin className="h-3 w-3" />
                        </button>
                        <button 
                          className="p-1 rounded bg-neutral-900 text-neutral-400 hover:text-white hover:bg-neutral-800 transition-colors focus-ring"
                          aria-label="More options"
                        >
                          <MoreHorizontal className="h-3 w-3" />
                        </button>
                      </div>
                    </div>

                  </motion.div>
                ))}
              </div>
            )}

          </div>

        </main>        {/* 3. RIGHT SIDEBAR */}
        <MeetingSidebar
          isOpen={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          participants={currentParticipants}
          messages={messages}
          filesShared={filesShared}
          onSendMessage={(msg) => console.log('Mock sendMessage', msg)}
          onUploadFile={() => console.log('Mock uploadFile')}
        />

      </div>

      {/* 4. BOTTOM MEETING CONTROLS */}
      <footer className="h-18 border-t border-neutral-900 bg-neutral-955/80 px-6 flex items-center shrink-0">
        <MeetingToolbar
          micActive={micActive}
          onToggleMic={() => setMicActive(!micActive)}
          videoActive={videoActive}
          onToggleVideo={() => setVideoActive(!videoActive)}
          screenSharing={screenSharing}
          onToggleScreenShare={() => setScreenSharing(!screenSharing)}
          sidebarOpen={sidebarOpen}
          activeTab={activeTab}
          onToggleSidebar={toggleSidebar}
          raiseHandActive={raiseHandActive}
          onToggleRaiseHand={() => setRaiseHandActive(!raiseHandActive)}
          recordActive={recordActive}
          onToggleRecord={() => setRecordActive(!recordActive)}
          onLeave={() => window.location.href = '/app'}
          onSettings={() => console.log('Open Settings')}
          onWhiteboard={() => console.log('Open Whiteboard')}
        />
      </footer>

    </div>
  );
};

export default Room;
