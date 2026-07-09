import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  X, MessageSquare, Users, FolderOpen, Send, Paperclip, 
  Smile, Shield, MicOff, Search, Upload, Download, ExternalLink, Info
} from 'lucide-react';
import Avatar from './Avatar';
import FileCard from './FileCard';

// Animated Speaking Sound Wave component
const SpeakingWave = () => (
  <div className="flex items-center gap-0.5 select-none shrink-0" aria-label="Speaking">
    <div className="w-0.5 h-3 bg-brand-500 rounded-full animate-bounce shrink-0" style={{ animationDelay: '0s', animationDuration: '0.6s' }}></div>
    <div className="w-0.5 h-4 bg-brand-500 rounded-full animate-bounce shrink-0" style={{ animationDelay: '0.15s', animationDuration: '0.5s' }}></div>
    <div className="w-0.5 h-2 bg-brand-500 rounded-full animate-bounce shrink-0" style={{ animationDelay: '0.3s', animationDuration: '0.7s' }}></div>
  </div>
);

/**
 * Reusable animated tabbed MeetingSidebar component
 */
const MeetingSidebar = ({
  isOpen = false,
  onClose,
  activeTab = 'chat',
  setActiveTab,
  participants = [],
  messages = [],
  filesShared = [],
  onSendMessage,
  onUploadFile,
  className = '',
}) => {
  // Local state for searches and filters
  const [chatInput, setChatInput] = useState('');
  const [memberSearch, setMemberSearch] = useState('');
  const [fileSearch, setFileSearch] = useState('');
  const [fileCategory, setFileCategory] = useState('All'); // 'All' | 'Images' | 'Code' | 'Docs'

  // Typing status mock (Sarah typing...)
  const isTyping = true;

  // Filter members list
  const filteredMembers = participants.filter(p => 
    p.name.toLowerCase().includes(memberSearch.toLowerCase())
  );

  // Filter files list
  const filteredFiles = filesShared.filter(f => {
    const matchesSearch = f.name.toLowerCase().includes(fileSearch.toLowerCase());
    if (fileCategory === 'All') return matchesSearch;
    if (fileCategory === 'Images') return matchesSearch && f.type === 'image';
    if (fileCategory === 'Code') return matchesSearch && f.type === 'code';
    if (fileCategory === 'Docs') return matchesSearch && f.type === 'text';
    return matchesSearch;
  });

  const handleSend = (e) => {
    e.preventDefault();
    if (chatInput.trim() && onSendMessage) {
      onSendMessage(chatInput.trim());
      setChatInput('');
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.aside
          initial={{ width: 0, opacity: 0 }}
          animate={{ width: 330, opacity: 1 }}
          exit={{ width: 0, opacity: 0 }}
          transition={{ type: 'tween', duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className={`border-l border-neutral-900 bg-neutral-955 flex flex-col h-full shrink-0 select-none overflow-hidden ${className}`}
        >
          {/* 1. Header & Tab Navigation */}
          <div className="h-14 border-b border-neutral-900 px-4 flex items-center justify-between shrink-0 bg-neutral-955/40">
            <div className="flex gap-4 text-xs font-bold text-neutral-455">
              <button 
                onClick={() => setActiveTab('chat')}
                className={`pb-4 border-b-2 mt-4 transition-colors flex items-center gap-1.5 ${
                  activeTab === 'chat' ? 'text-brand-500 border-brand-500' : 'border-transparent hover:text-white'
                }`}
              >
                <MessageSquare className="h-3.5 w-3.5" />
                <span>Chat</span>
              </button>
              <button 
                onClick={() => setActiveTab('participants')}
                className={`pb-4 border-b-2 mt-4 transition-colors flex items-center gap-1.5 ${
                  activeTab === 'participants' ? 'text-brand-500 border-brand-500' : 'border-transparent hover:text-white'
                }`}
              >
                <Users className="h-3.5 w-3.5" />
                <span>Members</span>
              </button>
              <button 
                onClick={() => setActiveTab('files')}
                className={`pb-4 border-b-2 mt-4 transition-colors flex items-center gap-1.5 ${
                  activeTab === 'files' ? 'text-brand-500 border-brand-500' : 'border-transparent hover:text-white'
                }`}
              >
                <FolderOpen className="h-3.5 w-3.5" />
                <span>Files</span>
              </button>
              <button 
                onClick={() => setActiveTab('info')}
                className={`pb-4 border-b-2 mt-4 transition-colors flex items-center gap-1.5 ${
                  activeTab === 'info' ? 'text-brand-500 border-brand-500' : 'border-transparent hover:text-white'
                }`}
              >
                <Info className="h-3.5 w-3.5" />
                <span>Info</span>
              </button>
            </div>
            
            <button 
              onClick={onClose}
              className="p-1 rounded hover:bg-neutral-900 text-neutral-450 hover:text-white focus-ring shrink-0"
              aria-label="Close sidebar"
            >
              <X className="h-4.5 w-4.5" />
            </button>
          </div>

          {/* 2. Scrollable Body Content */}
          <div className="flex-1 overflow-y-auto p-4 text-left min-h-0 flex flex-col justify-between">
            
            {/* Tab Panel: Chat */}
            {activeTab === 'chat' && (
              <div className="flex flex-col h-full justify-between gap-4 min-h-0">
                
                {/* Message feeds */}
                <div className="flex-1 overflow-y-auto space-y-4 pr-1 min-h-0">
                  {messages.map((m, idx) => (
                    <div key={idx} className="space-y-1">
                      <div className="flex items-center justify-between select-none">
                        <span className="text-[10px] font-bold text-brand-400">{m.sender}</span>
                        <span className="text-[8px] text-neutral-550 font-mono">{m.time}</span>
                      </div>
                      <div className="text-xs text-neutral-300 leading-relaxed bg-neutral-900/50 p-2.5 rounded border border-neutral-900 max-w-[280px]">
                        {m.text}
                      </div>
                    </div>
                  ))}
                  
                  {/* Typing Indicator */}
                  {isTyping && (
                    <div className="flex items-center gap-2 text-neutral-500 text-[10px] select-none pt-1">
                      <div className="flex items-center gap-1">
                        <span className="h-1.5 w-1.5 rounded-full bg-neutral-500 animate-pulse" style={{ animationDelay: '0s' }}></span>
                        <span className="h-1.5 w-1.5 rounded-full bg-neutral-500 animate-pulse" style={{ animationDelay: '0.15s' }}></span>
                        <span className="h-1.5 w-1.5 rounded-full bg-neutral-500 animate-pulse" style={{ animationDelay: '0.3s' }}></span>
                      </div>
                      <span>Sarah Jenkins is typing...</span>
                    </div>
                  )}
                </div>

                {/* Send toolbar input */}
                <form onSubmit={handleSend} className="flex gap-2 pt-2 border-t border-neutral-900 shrink-0">
                  <div className="relative flex-1">
                    <input
                      type="text"
                      placeholder="Send a message..."
                      value={chatInput}
                      onChange={(e) => setChatInput(e.target.value)}
                      className="input-default text-xs py-2 pl-3 pr-16 bg-neutral-900 border-neutral-800 text-white animate-none"
                    />
                    <div className="absolute inset-y-0 right-2 flex items-center gap-1.5 text-neutral-550">
                      <button type="button" className="hover:text-white" aria-label="Emoji"><Smile className="h-4 w-4" /></button>
                      <button type="button" className="hover:text-white" aria-label="Attach File"><Paperclip className="h-4 w-4" /></button>
                    </div>
                  </div>
                  <button type="submit" className="p-2.5 rounded-md bg-brand-500 text-white hover:bg-brand-600 focus-ring shadow-sm shrink-0">
                    <Send className="h-4.5 w-4.5" />
                  </button>
                </form>

              </div>
            )}

            {/* Tab Panel: Participants */}
            {activeTab === 'participants' && (
              <div className="space-y-4 flex-1 min-h-0 flex flex-col justify-start">
                
                {/* Search members bar */}
                <div className="relative shrink-0">
                  <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-neutral-500">
                    <Search className="h-3.5 w-3.5" />
                  </span>
                  <input
                    type="text"
                    placeholder="Search participants..."
                    value={memberSearch}
                    onChange={(e) => setMemberSearch(e.target.value)}
                    className="input-default text-xs py-1.5 pl-9 bg-neutral-900 border-neutral-850"
                  />
                </div>

                <div className="flex-1 overflow-y-auto pr-1">
                  <span className="block text-[9px] font-bold text-neutral-455 uppercase tracking-wider select-none mb-2">Members ({filteredMembers.length})</span>
                  <div className="divide-y divide-neutral-900">
                    {filteredMembers.map((p) => (
                      <div key={p.id} className="py-2.5 flex items-center justify-between gap-3">
                        <div className="flex items-center gap-2.5 min-w-0">
                          <Avatar name={p.name} size="sm" status={p.active ? 'online' : 'offline'} className="bg-neutral-850 shrink-0" />
                          <div className="min-w-0 space-y-0.5">
                            <span className="block text-xs font-bold text-neutral-200 truncate leading-tight">{p.name}</span>
                            <span className="block text-[9px] text-neutral-455 truncate leading-none uppercase font-mono">{p.role}</span>
                          </div>
                        </div>
                        
                        <div className="flex items-center gap-2 shrink-0">
                          {p.speaking && <SpeakingWave />}
                          {p.isHost && (
                            <span className="badge badge-brand text-[8px] flex items-center gap-0.5 shrink-0"><Shield className="h-2.5 w-2.5" /> Host</span>
                          )}
                          {p.micMuted && (
                            <span className="p-0.5 rounded bg-error-500/10 border border-error-500/20 text-error-400 shrink-0">
                              <MicOff className="h-3.5 w-3.5" />
                            </span>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

              </div>
            )}

            {/* Tab Panel: Files */}
            {activeTab === 'files' && (
              <div className="space-y-4 flex-1 min-h-0 flex flex-col justify-start">
                
                {/* Search files bar */}
                <div className="relative shrink-0">
                  <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-neutral-500">
                    <Search className="h-3.5 w-3.5" />
                  </span>
                  <input
                    type="text"
                    placeholder="Search files..."
                    value={fileSearch}
                    onChange={(e) => setFileSearch(e.target.value)}
                    className="input-default text-xs py-1.5 pl-9 bg-neutral-900 border-neutral-850"
                  />
                </div>

                {/* Category tags selector */}
                <div className="flex gap-1 overflow-x-auto shrink-0 select-none no-scrollbar">
                  {['All', 'Images', 'Code', 'Docs'].map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setFileCategory(cat)}
                      className={`px-2 py-0.5 rounded text-[9px] font-bold border transition-colors shrink-0 ${
                        fileCategory === cat
                          ? 'bg-brand-500/15 border-brand-500/20 text-brand-400'
                          : 'border-transparent text-neutral-455 hover:text-white hover:bg-neutral-800'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>

                {/* Dropzone Upload block */}
                <div 
                  onClick={onUploadFile}
                  className="border border-dashed border-neutral-850 hover:border-neutral-700 bg-neutral-900/35 hover:bg-neutral-900/50 transition-colors rounded-lg p-4 flex flex-col items-center justify-center text-center cursor-pointer select-none gap-2 shrink-0"
                >
                  <Upload className="h-5 w-5 text-neutral-500" />
                  <div className="space-y-0.5">
                    <span className="block text-[10px] font-bold text-neutral-300">Upload code or mock specs</span>
                    <span className="block text-[8px] text-neutral-500">Drag or click to choose file</span>
                  </div>
                </div>

                {/* Shared list */}
                <div className="flex-1 overflow-y-auto pr-1">
                  <span className="block text-[9px] font-bold text-neutral-455 uppercase tracking-wider select-none mb-2">Drive Files ({filteredFiles.length})</span>
                  <div className="space-y-3">
                    {filteredFiles.map((file, idx) => (
                      <FileCard
                        key={idx}
                        name={file.name}
                        size={file.size}
                        type={file.type}
                        onDownload={() => console.log('Downloading', file.name)}
                        className="bg-neutral-900/60 border border-neutral-900"
                      />
                    ))}
                  </div>
                </div>

              </div>
            )}

            {/* Tab Panel: Meeting Info */}
            {activeTab === 'info' && (
              <div className="space-y-4 flex-1 min-h-0 flex flex-col justify-start">
                <span className="block text-[9px] font-bold text-neutral-455 uppercase tracking-wider select-none">Huddle Details</span>
                <div className="space-y-4 text-xs">
                  <div className="space-y-1 bg-neutral-900/40 p-3 rounded border border-neutral-900">
                    <span className="block text-[10px] text-neutral-500 font-bold uppercase tracking-wider">Secure Access Link</span>
                    <div className="flex items-center justify-between gap-2 mt-1">
                      <span className="truncate text-neutral-350 font-mono text-[10px] max-w-[200px]">https://connecthub.com/room/CH-DS-SYNC</span>
                      <button 
                        onClick={() => {
                          navigator.clipboard.writeText('https://connecthub.com/room/CH-DS-SYNC');
                          alert('Room link copied to clipboard!');
                        }}
                        className="px-2 py-0.5 rounded bg-brand-500 text-white font-bold text-[9px] hover:bg-brand-600 transition-colors shrink-0"
                      >
                        Copy
                      </button>
                    </div>
                  </div>

                  <div className="space-y-2 text-neutral-400">
                    <div className="flex justify-between items-center py-1.5 border-b border-neutral-900/40">
                      <span>Room ID</span>
                      <span className="font-mono text-neutral-300 font-bold">CH-DS-SYNC</span>
                    </div>
                    <div className="flex justify-between items-center py-1.5 border-b border-neutral-900/40">
                      <span>Dial-in Number</span>
                      <span className="font-mono text-neutral-300 font-bold">+1 (555) 019-2831</span>
                    </div>
                    <div className="flex justify-between items-center py-1.5 border-b border-neutral-900/40">
                      <span>PIN Access Code</span>
                      <span className="font-mono text-neutral-300 font-bold">482 192#</span>
                    </div>
                    <div className="flex justify-between items-center py-1.5 border-b border-neutral-900/40">
                      <span>Host Owner</span>
                      <span className="text-neutral-300 font-bold">Sarah Jenkins</span>
                    </div>
                  </div>
                </div>
              </div>
            )}

          </div>

        </motion.aside>
      )}
    </AnimatePresence>
  );
};

export default MeetingSidebar;
