import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  MessageSquare, Send, Paperclip, Smile, Mic, Play, Pause, 
  Search, Pin, CornerUpRight, Trash2, Heart, SmilePlus, Sparkles, Check
} from 'lucide-react';
import Avatar from '../components/Avatar';
import Card from '../components/Card';
import IconButton from '../components/IconButton';
import Button from '../components/Button';

/**
 * ConnectHub Production-Quality Team Chat Interface Page
 */
const ChatPage = () => {
  // Search & Filters
  const [searchQuery, setSearchQuery] = useState('');
  const [showPinnedOnly, setShowPinnedOnly] = useState(false);
  const [chatInput, setChatInput] = useState('');
  
  // Audio state simulation
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);

  // Chat message dataset (with reactions, long messages, code blocks, images)
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: 'Sarah Jenkins',
      initials: 'SJ',
      avatarStatus: 'online',
      text: 'Good morning team! Let’s lock down the spacing layouts and typography rules for the ConnectHub huddle UI today. I shared the mock specs in the #files drive earlier.',
      time: '09:30 AM',
      pinned: true,
      reactions: [{ emoji: '👍', count: 3, reacted: true }, { emoji: '🔥', count: 1, reacted: false }],
    },
    {
      id: 2,
      sender: 'Alex Mercer (You)',
      initials: 'AM',
      avatarStatus: 'online',
      text: 'Acknowledged. I expanded the custom spacing classes under tailwind configs. Here is the variables structure I am initializing:',
      codeBlock: `theme: {
  extend: {
    spacing: {
      '4.5': '18px',
      '5.5': '22px',
      '18': '72px',
    }
  }
}`,
      time: '09:32 AM',
      pinned: false,
      reactions: [{ emoji: '🚀', count: 2, reacted: true }],
    },
    {
      id: 3,
      sender: 'Sarah Jenkins',
      initials: 'SJ',
      avatarStatus: 'online',
      isVoice: true,
      text: 'Recorded a quick explanation of how the screenshare aspect ratio grid will adapt.',
      duration: '0:18',
      time: '09:35 AM',
      pinned: false,
      reactions: [],
    },
    {
      id: 4,
      sender: 'Emily Watson',
      initials: 'EW',
      avatarStatus: 'busy',
      text: 'Check out the refreshed meeting background details. Looks extremely premium.',
      imagePreview: 'figma-layout-spec.png',
      time: '10:02 AM',
      pinned: true,
      reactions: [{ emoji: '❤️', count: 4, reacted: true }],
    },
    {
      id: 5,
      sender: 'Mike Rossi',
      initials: 'MR',
      avatarStatus: 'online',
      text: 'Agreed, the dark-mode layout overrides look great. Clean margins.',
      time: '10:15 AM',
      pinned: false,
      reactions: [],
    },
  ]);

  // Handle send message
  const handleSend = (e) => {
    e.preventDefault();
    if (!chatInput.trim()) return;

    const newMsg = {
      id: Date.now(),
      sender: 'Alex Mercer (You)',
      initials: 'AM',
      avatarStatus: 'online',
      text: chatInput.trim(),
      time: 'Just now',
      pinned: false,
      reactions: [],
    };

    setMessages([...messages, newMsg]);
    setChatInput('');
  };

  // Toggle Pinned status
  const handleTogglePin = (id) => {
    setMessages(messages.map(m => m.id === id ? { ...m, pinned: !m.pinned } : m));
  };

  // Increment reactions
  const handleReact = (msgId, emoji) => {
    setMessages(messages.map(m => {
      if (m.id !== msgId) return m;
      
      const reactionIdx = m.reactions.findIndex(r => r.emoji === emoji);
      if (reactionIdx > -1) {
        // Toggle reaction count
        const rx = m.reactions[reactionIdx];
        const newReactions = [...m.reactions];
        if (rx.reacted) {
          newReactions[reactionIdx] = { ...rx, count: rx.count - 1, reacted: false };
        } else {
          newReactions[reactionIdx] = { ...rx, count: rx.count + 1, reacted: true };
        }
        return { ...m, reactions: newReactions.filter(r => r.count > 0) };
      } else {
        // Add new reaction
        return { ...m, reactions: [...m.reactions, { emoji, count: 1, reacted: true }] };
      }
    }));
  };

  // Filter messages list
  const filteredMessages = messages.filter(m => {
    const matchesSearch = m.text.toLowerCase().includes(searchQuery.toLowerCase()) || 
      (m.codeBlock && m.codeBlock.toLowerCase().includes(searchQuery.toLowerCase()));
    
    const matchesPin = showPinnedOnly ? m.pinned : true;
    return matchesSearch && matchesPin;
  });

  return (
    <div className="h-[calc(100vh-56px)] bg-neutral-50 dark:bg-neutral-955 relative overflow-hidden flex flex-col justify-between select-none border border-neutral-200/50 dark:border-neutral-900 rounded-lg">
      
      {/* 1. Header Toolbar */}
      <header className="h-14 border-b border-neutral-200/80 dark:border-neutral-900 bg-white dark:bg-neutral-950 px-4 flex items-center justify-between z-10 shrink-0 select-none">
        
        <div className="flex items-center gap-2.5">
          <div className="h-7 w-7 bg-brand-500 rounded flex items-center justify-center text-white text-xs font-bold font-mono shadow-sm">#</div>
          <div className="text-left leading-none">
            <span className="text-xs font-bold text-neutral-900 dark:text-white leading-tight">#design-spec-huddle</span>
            <span className="block text-[9px] text-neutral-450 mt-0.5">Workspace channel drive chat logs</span>
          </div>
        </div>

        {/* Search Messages */}
        <div className="flex items-center gap-2">
          <div className="relative w-48 sm:w-60">
            <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-neutral-400">
              <Search className="h-3.5 w-3.5" />
            </span>
            <input
              type="text"
              placeholder="Search messages..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="input-default text-xs py-1 pl-9 bg-neutral-50 dark:bg-neutral-955 border-neutral-200/80 dark:border-neutral-900/60"
            />
          </div>
          
          <IconButton 
            icon={Pin} 
            variant={showPinnedOnly ? 'primary' : 'ghost'} 
            size="sm" 
            onClick={() => setShowPinnedOnly(!showPinnedOnly)}
            className="text-neutral-450 hover:text-white"
            aria-label="Filter Pinned Messages"
          />
        </div>

      </header>

      {/* 2. Message Column Flow Area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-white dark:bg-neutral-960 min-h-0 text-left">
        
        {/* Date separator */}
        <div className="flex items-center gap-3 my-4 select-none">
          <hr className="flex-1 border-t border-neutral-100 dark:border-neutral-850" />
          <span className="text-[9px] text-neutral-450 font-bold uppercase tracking-wider font-mono">July 8, 2026</span>
          <hr className="flex-1 border-t border-neutral-100 dark:border-neutral-850" />
        </div>

        {/* Render message flow items */}
        {filteredMessages.map((msg, index) => {
          const isYou = msg.sender.includes('You');
          
          return (
            <div key={msg.id} className="group relative flex items-start gap-3 hover:bg-neutral-50/50 dark:hover:bg-neutral-950/20 p-2 rounded-md transition-colors">
              
              {/* Avatar */}
              <Avatar name={msg.sender} size="sm" status={msg.avatarStatus} className="bg-neutral-850 shrink-0 mt-0.5" />

              {/* Message block */}
              <div className="flex-1 min-w-0 space-y-1.5 pr-8">
                
                {/* Meta details */}
                <div className="flex items-center gap-2 select-none leading-none">
                  <span className={`text-xs font-bold ${isYou ? 'text-brand-500' : 'text-neutral-850 dark:text-neutral-200'}`}>
                    {msg.sender}
                  </span>
                  <span className="text-[9px] text-neutral-450 font-mono">{msg.time}</span>
                  {msg.pinned && (
                    <Pin className="h-3 w-3 text-brand-500 fill-current shrink-0" />
                  )}
                </div>

                {/* Message texts */}
                {msg.text && (
                  <p className="text-xs text-neutral-600 dark:text-neutral-350 leading-relaxed font-medium">
                    {msg.text}
                  </p>
                )}

                {/* Code Block Mock */}
                {msg.codeBlock && (
                  <pre className="text-[10px] font-mono bg-neutral-900 border border-neutral-800 text-neutral-200 p-3 rounded-lg overflow-x-auto select-text leading-relaxed mt-2 shadow-sm">
                    <code>{msg.codeBlock}</code>
                  </pre>
                )}

                {/* Voice Message waveform mock */}
                {msg.isVoice && (
                  <div className="flex items-center gap-3 bg-neutral-50 dark:bg-neutral-900 border border-neutral-200/50 dark:border-neutral-800 p-2.5 rounded-lg max-w-xs mt-2 select-none">
                    <button 
                      onClick={() => setIsPlayingAudio(!isPlayingAudio)}
                      className="h-8 w-8 rounded-full bg-brand-500 hover:bg-brand-600 text-white flex items-center justify-center shrink-0 shadow-sm focus-ring"
                    >
                      {isPlayingAudio ? <Pause className="h-4.5 w-4.5" /> : <Play className="h-4.5 w-4.5 pl-0.5" />}
                    </button>
                    
                    {/* Simulated Waveform sound waves */}
                    <div className="flex-1 flex items-end justify-between h-6 gap-0.5 px-1 pr-3">
                      {[3, 5, 2, 6, 8, 4, 3, 6, 9, 2, 4, 7, 5, 8, 2, 4, 6, 3, 5, 8, 3].map((val, idx) => (
                        <div 
                          key={idx} 
                          style={{ height: `${val * 10}%` }}
                          className={`w-0.5 rounded-full shrink-0 ${
                            isPlayingAudio && idx % 3 === 0 
                              ? 'bg-brand-500 animate-pulse' 
                              : 'bg-neutral-300 dark:bg-neutral-700'
                          }`}
                        />
                      ))}
                    </div>
                    <span className="text-[9px] text-neutral-450 font-mono shrink-0">{msg.duration}</span>
                  </div>
                )}

                {/* Image Attachment mock */}
                {msg.imagePreview && (
                  <div className="border border-neutral-200 dark:border-neutral-800 rounded-lg overflow-hidden max-w-xs mt-2 shadow-sm bg-neutral-100 dark:bg-neutral-900/60 select-none">
                    <div className="h-32 bg-neutral-950 flex items-center justify-center relative text-neutral-600">
                      <Sparkles className="h-8 w-8 text-neutral-700" />
                      <span className="absolute bottom-2 left-2 bg-neutral-900/80 px-2 py-0.5 rounded text-[8px] text-white">Visual specification layout</span>
                    </div>
                    <div className="p-2.5 flex items-center justify-between text-[10px] bg-white dark:bg-neutral-900/80">
                      <span className="font-bold text-neutral-800 dark:text-neutral-200 truncate max-w-[150px]">{msg.imagePreview}</span>
                      <span className="text-neutral-450 font-mono text-[9px]">2.4 MB</span>
                    </div>
                  </div>
                )}

                {/* Emoji reactions row list */}
                {msg.reactions.length > 0 && (
                  <div className="flex gap-1.5 select-none pt-1">
                    {msg.reactions.map((rx, rIdx) => (
                      <button
                        key={rIdx}
                        onClick={() => handleReact(msg.id, rx.emoji)}
                        className={`px-2 py-0.5 rounded-full text-[10px] font-bold border flex items-center gap-1 transition-all ${
                          rx.reacted
                            ? 'bg-brand-500/10 border-brand-500/25 text-brand-500'
                            : 'bg-neutral-50 border-neutral-200 text-neutral-500 hover:border-neutral-300 dark:bg-neutral-900 dark:border-neutral-800 dark:hover:border-neutral-700'
                        }`}
                      >
                        <span>{rx.emoji}</span>
                        <span>{rx.count}</span>
                      </button>
                    ))}
                  </div>
                )}

              </div>

              {/* Hover Bubble quick action controls */}
              <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity select-none bg-white dark:bg-neutral-900 border border-neutral-200/90 dark:border-neutral-800/80 rounded-md p-1 shadow-sm flex items-center gap-1 z-10">
                <button 
                  onClick={() => handleReact(msg.id, '👍')}
                  className="p-1 hover:bg-neutral-50 dark:hover:bg-neutral-800 rounded text-neutral-400 hover:text-white"
                  title="Thump up"
                >
                  👍
                </button>
                <button 
                  onClick={() => handleReact(msg.id, '🔥')}
                  className="p-1 hover:bg-neutral-50 dark:hover:bg-neutral-800 rounded text-neutral-400 hover:text-white"
                  title="Fire"
                >
                  🔥
                </button>
                <div className="h-4 w-px bg-neutral-200 dark:bg-neutral-800 mx-0.5" />
                
                <IconButton 
                  icon={Pin} 
                  variant="ghost" 
                  size="sm" 
                  onClick={() => handleTogglePin(msg.id)}
                  className="text-neutral-450 hover:text-brand-500" 
                  title="Pin message"
                />
              </div>

            </div>
          );
        })}

        {/* Date separator: Today */}
        <div className="flex items-center gap-3 my-4 select-none">
          <hr className="flex-1 border-t border-neutral-100 dark:border-neutral-850" />
          <span className="text-[9px] text-neutral-450 font-bold uppercase tracking-wider font-mono">Today</span>
          <hr className="flex-1 border-t border-neutral-100 dark:border-neutral-850" />
        </div>

        {/* Unread separator */}
        <div className="flex items-center gap-3 my-2 select-none">
          <hr className="flex-1 border-t border-error-500/80" />
          <span className="text-[9px] text-error-500 font-bold uppercase tracking-wider bg-error-500/10 px-2 py-0.5 rounded border border-error-500/20 leading-none">
            NEW MESSAGES
          </span>
          <hr className="flex-1 border-t border-error-500/80" />
        </div>

        {/* Typing indicator bottom spacer */}
        <div className="h-2"></div>

      </div>

      {/* 3. Bottom Chat Entry Panel */}
      <footer className="p-4 border-t border-neutral-200/80 dark:border-neutral-900 bg-white dark:bg-neutral-950 shrink-0 select-none">
        
        {/* Typing loading message */}
        <div className="flex items-center gap-1.5 text-neutral-400 dark:text-neutral-500 text-[10px] select-none pb-2 pl-1 leading-none text-left">
          <span className="h-1.5 w-1.5 rounded-full bg-neutral-400 dark:bg-neutral-500 animate-pulse" style={{ animationDelay: '0s' }}></span>
          <span className="h-1.5 w-1.5 rounded-full bg-neutral-400 dark:bg-neutral-500 animate-pulse" style={{ animationDelay: '0.15s' }}></span>
          <span className="h-1.5 w-1.5 rounded-full bg-neutral-400 dark:bg-neutral-500 animate-pulse" style={{ animationDelay: '0.3s' }}></span>
          <span>Sarah Jenkins is typing...</span>
        </div>

        <form onSubmit={handleSend} className="flex gap-2">
          <div className="relative flex-1 text-left">
            <input
              type="text"
              placeholder="Message #design-spec-huddle"
              value={chatInput}
              onChange={(e) => setChatInput(e.target.value)}
              className="input-default text-xs py-2.5 pl-3 pr-24 bg-neutral-50 dark:bg-neutral-900 border-neutral-200/80 dark:border-neutral-850 text-neutral-900 dark:text-white"
            />
            <div className="absolute inset-y-0 right-2 flex items-center gap-2 text-neutral-400 hover:text-neutral-600 dark:hover:text-neutral-200">
              <button type="button" aria-label="Add Emoji"><Smile className="h-4.5 w-4.5" /></button>
              <button type="button" aria-label="Attach File"><Paperclip className="h-4.5 w-4.5" /></button>
              <button type="button" aria-label="Record voice note"><Mic className="h-4.5 w-4.5" /></button>
            </div>
          </div>
          
          <button
            type="submit"
            className="p-2.5 rounded-md bg-brand-500 text-white hover:bg-brand-600 focus-ring shadow-sm shrink-0 flex items-center justify-center"
          >
            <Send className="h-4.5 w-4.5" />
          </button>
        </form>

      </footer>

    </div>
  );
};

export default ChatPage;
