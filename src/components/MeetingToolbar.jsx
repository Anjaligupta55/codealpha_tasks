import React from 'react';
import { 
  Video, VideoOff, Mic, MicOff, Monitor, Palette, MessageSquare, Users, FolderOpen, 
  Settings, PhoneOff, Hand, Radio
} from 'lucide-react';

// Custom Tooltip Wrapper
const TooltipButton = ({
  icon: Icon,
  activeIcon: ActiveIcon,
  label,
  shortcut,
  isActive = false,
  activeClass = 'bg-brand-500 text-white hover:bg-brand-600',
  inactiveClass = 'bg-neutral-850 hover:bg-neutral-800 text-white',
  onClick,
  disabled = false,
  danger = false,
}) => {
  const currentIcon = isActive && ActiveIcon ? ActiveIcon : Icon;

  let btnClass = isActive ? activeClass : inactiveClass;
  if (danger) {
    btnClass = 'bg-error-500 hover:bg-error-600 text-white';
  }

  return (
    <div className="relative group flex items-center justify-center">
      
      {/* Tooltip Overlay */}
      <div className="absolute bottom-full mb-2 bg-neutral-900 text-white border border-neutral-800/80 rounded-md py-1 px-2 text-[9px] font-medium opacity-0 scale-95 group-hover:opacity-100 group-hover:scale-100 transition-all duration-150 pointer-events-none select-none flex items-center gap-1.5 whitespace-nowrap shadow-md z-50">
        <span>{label}</span>
        {shortcut && (
          <kbd className="font-mono text-[8px] bg-neutral-800 border border-neutral-700/60 text-neutral-450 px-1 py-0.25 rounded">
            {shortcut}
          </kbd>
        )}
      </div>

      {/* Button */}
      <button
        onClick={onClick}
        disabled={disabled}
        className={`p-3 rounded-full transition-all focus-ring select-none hover:scale-105 active:scale-95 disabled:opacity-40 disabled:pointer-events-none ${btnClass}`}
      >
        <currentIcon className="h-4.5 w-4.5 shrink-0" />
      </button>

    </div>
  );
};

/**
 * Reusable Google Meet-style Meeting Room Toolbar
 */
const MeetingToolbar = ({
  micActive = true,
  onToggleMic,
  videoActive = true,
  onToggleVideo,
  screenSharing = false,
  onToggleScreenShare,
  sidebarOpen = false,
  activeTab = 'chat',
  onToggleSidebar, // callback with tab name
  raiseHandActive = false,
  onToggleRaiseHand,
  recordActive = false,
  onToggleRecord,
  onLeave,
  onSettings,
  onWhiteboard,
}) => {
  return (
    <div className="flex items-center justify-between w-full select-none">
      
      {/* Left Area: Clock/Identifiers (typical Meet layouts) */}
      <div className="hidden sm:flex items-center gap-3 text-xs font-semibold text-neutral-400">
        <span>Design Sync</span>
        <span className="h-3 w-px bg-neutral-800"></span>
        <span className="font-mono text-[10px] text-neutral-500">CH-DS-SYNC</span>
      </div>

      {/* Center Area: Primary meeting control buttons */}
      <div className="flex items-center gap-2.5 mx-auto sm:mx-0">
        
        {/* 1. Microphone */}
        <TooltipButton
          icon={Mic}
          activeIcon={MicOff}
          label={micActive ? 'Mute Microphone' : 'Unmute Microphone'}
          shortcut="Ctrl+D"
          isActive={!micActive}
          activeClass="bg-error-500 text-white hover:bg-error-600"
          inactiveClass="bg-neutral-850 hover:bg-neutral-800 text-white"
          onClick={onToggleMic}
        />

        {/* 2. Camera */}
        <TooltipButton
          icon={Video}
          activeIcon={VideoOff}
          label={videoActive ? 'Mute Camera' : 'Unmute Camera'}
          shortcut="Ctrl+E"
          isActive={!videoActive}
          activeClass="bg-error-500 text-white hover:bg-error-600"
          inactiveClass="bg-neutral-850 hover:bg-neutral-800 text-white"
          onClick={onToggleVideo}
        />

        {/* 3. Screen Share */}
        <TooltipButton
          icon={Monitor}
          label={screenSharing ? 'Stop Presenting' : 'Share Screen'}
          shortcut="Ctrl+S"
          isActive={screenSharing}
          activeClass="bg-brand-500 text-white hover:bg-brand-600"
          inactiveClass="bg-neutral-850 hover:bg-neutral-800 text-white"
          onClick={onToggleScreenShare}
        />

        {/* 4. Whiteboard Canvas */}
        <TooltipButton
          icon={Palette}
          label="Open Whiteboard"
          shortcut="Ctrl+W"
          onClick={onWhiteboard}
        />

        {/* 5. Raise Hand */}
        <TooltipButton
          icon={Hand}
          label={raiseHandActive ? 'Lower Hand' : 'Raise Hand'}
          shortcut="Ctrl+H"
          isActive={raiseHandActive}
          activeClass="bg-brand-500 text-white hover:bg-brand-600"
          inactiveClass="bg-neutral-850 hover:bg-neutral-800 text-white"
          onClick={onToggleRaiseHand}
        />

        {/* 6. Record Huddle */}
        <TooltipButton
          icon={Radio}
          label={recordActive ? 'Stop Recording' : 'Record Meeting'}
          shortcut="Ctrl+R"
          isActive={recordActive}
          activeClass="bg-error-500 text-white hover:bg-error-600 animate-pulse"
          inactiveClass="bg-neutral-850 hover:bg-neutral-800 text-white"
          onClick={onToggleRecord}
        />

        {/* 7. Settings */}
        <TooltipButton
          icon={Settings}
          label="Settings"
          shortcut="Ctrl+,"
          onClick={onSettings}
        />

        {/* 8. Leave Meeting */}
        <TooltipButton
          icon={PhoneOff}
          label="Leave Huddle"
          shortcut="ESC"
          danger
          onClick={onLeave}
        />

      </div>

      {/* Right Area: Sidebar drawers tabs toggle controls */}
      <div className="hidden sm:flex items-center gap-2 select-none">
        
        {/* 9. Chat */}
        <TooltipButton
          icon={MessageSquare}
          label="Meeting Chat"
          shortcut="Ctrl+C"
          isActive={sidebarOpen && activeTab === 'chat'}
          activeClass="bg-brand-500/15 text-brand-400 border border-brand-500/25"
          inactiveClass="text-neutral-450 hover:text-white border border-transparent"
          onClick={() => onToggleSidebar('chat')}
        />

        {/* 10. Participants */}
        <TooltipButton
          icon={Users}
          label="Participants"
          shortcut="Ctrl+P"
          isActive={sidebarOpen && activeTab === 'participants'}
          activeClass="bg-brand-500/15 text-brand-400 border border-brand-500/25"
          inactiveClass="text-neutral-450 hover:text-white border border-transparent"
          onClick={() => onToggleSidebar('participants')}
        />

        {/* 11. File Sharing */}
        <TooltipButton
          icon={FolderOpen}
          label="Shared Files"
          shortcut="Ctrl+F"
          isActive={sidebarOpen && activeTab === 'files'}
          activeClass="bg-brand-500/15 text-brand-400 border border-brand-500/25"
          inactiveClass="text-neutral-450 hover:text-white border border-transparent"
          onClick={() => onToggleSidebar('files')}
        />

      </div>

    </div>
  );
};

export default MeetingToolbar;
