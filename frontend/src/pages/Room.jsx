import React, { useState, useEffect, useRef } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Video, Mic, MicOff, VideoOff, Monitor, Palette, MessageSquare, Users, FolderOpen, 
  Settings, PhoneOff, Wifi, Info, Send, Download, Paperclip, ChevronRight, X,
  Pin, MoreHorizontal, Shield, Signal, Volume2, UserPlus, Share2, Upload
} from 'lucide-react';
import Card from '../components/Card';
import Avatar from '../components/Avatar';
import Button from '../components/Button';
import IconButton from '../components/IconButton';
import FileCard from '../components/FileCard';
import MeetingToolbar from '../components/MeetingToolbar';
import MeetingSidebar from '../components/MeetingSidebar';
import { useAuth } from '../context/AuthContext';
import { useSocket } from '../context/SocketContext';
import { useWebRTC } from '../hooks/useWebRTC';
import api from '../utils/api';

// Sub-component to bind and render real-time WebRTC streams to video nodes
const VideoStream = ({ stream, muted }) => {
  const videoRef = useRef();

  useEffect(() => {
    if (videoRef.current && stream) {
      videoRef.current.srcObject = stream;
    }
  }, [stream]);

  return (
    <video
      ref={videoRef}
      autoPlay
      playsInline
      muted={muted}
      className="h-full w-full object-cover rounded-lg"
    />
  );
};

/**
 * Enhanced ConnectHub Google Meet-style Meeting Room
 */
const Room = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const roomId = searchParams.get('roomId') || 'CH-DS-SYNC';

  const { user: localUser } = useAuth();
  const socket = useSocket();

  // Load WebRTC connection and media controls
  const {
    localStream,
    peers,
    micMuted,
    cameraMuted,
    screenShareActive,
    toggleMic,
    toggleCamera,
    toggleScreenShare,
  } = useWebRTC(roomId);

  // UI layouts and toggle states
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [activeTab, setActiveTab] = useState('chat'); // 'chat' | 'participants' | 'files'
  const [pinnedId, setPinnedId] = useState(null);
  const [raiseHandActive, setRaiseHandActive] = useState(false);
  const [recordActive, setRecordActive] = useState(false);

  // Dynamic states populated from API & WebSockets
  const [dbMessages, setDbMessages] = useState([]);
  const [dbFiles, setDbFiles] = useState([]);
  const [typingUsers, setTypingUsers] = useState({}); // { [userId]: name }
  const fileInputRef = useRef();

  // Create unified active participants list
  const initialsOf = (name) => name ? name.split(' ').map(n => n[0]).join('').toUpperCase() : 'PE';
  
  const dynamicParticipants = [
    {
      id: 'local',
      name: `${localUser?.name || 'Me'} (You)`,
      role: 'Host',
      initials: initialsOf(localUser?.name),
      active: true,
      speaking: false,
      isHost: true,
      micMuted: micMuted,
      cameraMuted: cameraMuted,
      signal: 'good',
      stream: localStream,
      isMe: true,
    },
    ...peers.map((peer, idx) => ({
      id: peer.userMetadata.userId || `peer-${idx}`,
      name: peer.userMetadata.name || 'Teammate',
      role: 'Participant',
      initials: initialsOf(peer.userMetadata.name),
      active: true,
      speaking: peer.userMetadata.speaking || false,
      isHost: false,
      micMuted: peer.userMetadata.micMuted,
      cameraMuted: peer.userMetadata.cameraMuted,
      signal: 'good',
      stream: peer.stream,
      isMe: false,
    }))
  ];

  const currentParticipants = dynamicParticipants;

  // 1. Fetch chat history and drive files on mount/room join
  const fetchMessages = async () => {
    try {
      const response = await api.get(`/messages/${roomId}`);
      if (response.data?.status === 'success') {
        setDbMessages(response.data.messages || []);
      }
    } catch (err) {
      console.error('Failed to load room messages:', err);
    }
  };

  const fetchFiles = async () => {
    try {
      const response = await api.get(`/files?meetingId=${roomId}`);
      if (response.data?.status === 'success') {
        setDbFiles(response.data.files || []);
      }
    } catch (err) {
      console.error('Failed to load room files:', err);
    }
  };

  useEffect(() => {
    fetchMessages();
    fetchFiles();
  }, [roomId]);

  // 2. Real-time chat & typing listener bindings
  useEffect(() => {
    if (!socket) return;

    socket.on('receive-message', (populatedMsg) => {
      setDbMessages((prev) => [...prev, populatedMsg]);
    });

    socket.on('typing-status', ({ userId, name, isTyping }) => {
      setTypingUsers((prev) => {
        const next = { ...prev };
        if (isTyping) {
          next[userId] = name;
        } else {
          delete next[userId];
        }
        return next;
      });
    });

    return () => {
      socket.off('receive-message');
      socket.off('typing-status');
    };
  }, [socket]);

  // Emit chat dispatching to signaling socket relay
  const handleSendMessage = (text) => {
    if (!socket) return;
    socket.emit('chat-message', {
      roomId,
      message: text,
    });
  };

  // 3. Multi-part file upload triggers
  const handleUploadFileTrigger = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const formData = new FormData();
    formData.append('file', file);
    formData.append('meetingId', roomId);
    formData.append('folder', 'Sprint Assets');

    try {
      const response = await api.post('/files/upload', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });

      if (response.data?.status === 'success') {
        fetchFiles();
        alert(`File ${file.name} uploaded successfully!`);
      }
    } catch (err) {
      console.error('File upload failed:', err);
      alert(err.response?.data?.message || 'File upload failed. Ensure the server is online.');
    }
  };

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
      case 'good': return 'text-success-500';
      case 'fair': return 'text-warning-500';
      case 'poor': return 'text-error-500';
      default: return 'text-neutral-400';
    }
  };

  // Responsive dynamic grids matching user sizes
  const getGridClasses = () => {
    if (pinnedId && currentParticipants.some(p => p.id === pinnedId)) {
      return 'grid grid-cols-1 lg:grid-cols-4 gap-4 h-full';
    }
    const count = currentParticipants.length;
    if (count <= 1) return 'grid grid-cols-1 max-w-xl mx-auto h-[350px] gap-4';
    if (count === 2) return 'grid grid-cols-1 md:grid-cols-2 max-w-3xl mx-auto h-[300px] gap-4';
    if (count <= 4) return 'grid grid-cols-2 max-w-4xl mx-auto gap-4';
    return 'grid grid-cols-2 md:grid-cols-3 max-w-5xl mx-auto gap-4';
  };

  // Convert raw database messages to presentation format
  const presentationMessages = dbMessages.map((m) => ({
    sender: m.sender?.name || 'Unknown User',
    text: m.message,
    time: new Date(m.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
  }));

  // Convert raw database files to presentation format
  const presentationFiles = dbFiles.map((f) => ({
    name: f.originalName,
    size: f.fileSize,
    type: f.fileType,
  }));

  return (
    <div className="h-screen w-screen flex flex-col overflow-hidden bg-neutral-980 text-white font-sans transition-colors duration-200">
      
      {/* Hidden Dev Upload Hook */}
      <input 
        type="file" 
        ref={fileInputRef} 
        onChange={handleFileChange} 
        className="hidden" 
      />

      {/* 1. ROOM HEADER */}
      <header className="h-14 border-b border-neutral-900 bg-neutral-955 px-6 flex items-center justify-between shrink-0 select-none">
        
        {/* Left Branding */}
        <div className="flex items-center gap-3">
          <div className="h-7 w-7 rounded bg-brand-500 flex items-center justify-center font-bold text-sm">
            C
          </div>
          <span className="font-bold text-xs tracking-wide">ConnectHub Huddle</span>
          <span className="badge bg-neutral-900 text-neutral-400 font-mono text-[9px] border border-neutral-850">
            {roomId}
          </span>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-3.5">
          
          {/* Signal Indicator */}
          <div className="hidden sm:flex items-center gap-1.5 text-[10px] text-neutral-450 bg-neutral-900/40 px-2 py-1 rounded">
            <Wifi className="h-3.5 w-3.5 text-brand-500 animate-pulse" />
            <span className="font-semibold">Huddle Core Secure</span>
          </div>

          <Button 
            variant="secondary" 
            size="sm" 
            className="text-[10px] bg-neutral-850 border-neutral-800 text-white font-bold gap-1 px-3 py-1.5 focus-ring select-none rounded hover:bg-neutral-800 transition-all"
            onClick={() => {
              navigator.clipboard.writeText(window.location.origin + `/room?roomId=${roomId}`);
              alert('Copied room huddle invitation link to clipboard!');
            }}
          >
            <Share2 className="h-3.5 w-3.5 shrink-0" />
            <span>Share</span>
          </Button>

          <IconButton 
            icon={Settings} 
            variant="ghost" 
            size="sm" 
            className="text-neutral-400 hover:text-white"
            onClick={() => navigate('/app/settings')}
            aria-label="Settings"
          />

          <Button 
            variant="danger" 
            size="sm" 
            className="text-xs font-semibold px-4 animate-fade-in"
            onClick={() => navigate('/app')}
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
                      <div className="relative rounded-lg overflow-hidden border-2 h-full flex flex-col items-center justify-center bg-neutral-900 border-neutral-850">
                        
                        {/* Video / Avatar node */}
                        {pinnedUser.cameraMuted ? (
                          <Avatar name={pinnedUser.name} size="xl" className="bg-neutral-800" />
                        ) : (
                          <div className="h-full w-full bg-neutral-950 flex items-center justify-center">
                            <VideoStream stream={pinnedUser.stream} muted={pinnedUser.isMe} />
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
                          </div>
                        </div>

                      </div>
                    );
                  })()}
                </div>

                {/* Right Stack for other participants */}
                <div className="lg:col-span-1 flex flex-col gap-3 overflow-y-auto pr-1">
                  {currentParticipants.filter(p => p.id !== pinnedId).map((p) => (
                    <div key={p.id} className="relative rounded-lg overflow-hidden border bg-neutral-900 h-32 flex flex-col items-center justify-center shrink-0 border-neutral-850">
                      {p.cameraMuted ? (
                        <Avatar name={p.name} size="md" className="bg-neutral-800" />
                      ) : (
                        <div className="h-full w-full bg-neutral-950 flex items-center justify-center">
                          <VideoStream stream={p.stream} muted={p.isMe} />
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
                    className="relative rounded-lg overflow-hidden border-2 bg-neutral-900 flex flex-col items-center justify-center min-h-[140px] shadow-sm transition-all duration-300 border-neutral-850"
                  >
                    
                    {/* Video Canvas / Camera Muted Fallback */}
                    {p.cameraMuted ? (
                      <Avatar name={p.name} size="xl" className="bg-neutral-850" />
                    ) : (
                      <div className="h-full w-full bg-neutral-950 flex items-center justify-center">
                        <VideoStream stream={p.stream} muted={p.isMe} />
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
                      </div>
                    </div>

                  </motion.div>
                ))}
              </div>
            )}

          </div>

        </main>

        {/* 3. RIGHT SIDEBAR */}
        <MeetingSidebar
          isOpen={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          participants={currentParticipants}
          messages={presentationMessages}
          filesShared={presentationFiles}
          onSendMessage={handleSendMessage}
          onUploadFile={handleUploadFileTrigger}
        />

      </div>

      {/* 4. BOTTOM MEETING CONTROLS */}
      <footer className="h-18 border-t border-neutral-900 bg-neutral-955/80 px-6 flex items-center shrink-0">
        <MeetingToolbar
          micActive={!micMuted}
          onToggleMic={toggleMic}
          videoActive={!cameraMuted}
          onToggleVideo={toggleCamera}
          screenSharing={screenShareActive}
          onToggleScreenShare={toggleScreenShare}
          sidebarOpen={sidebarOpen}
          activeTab={activeTab}
          onToggleSidebar={toggleSidebar}
          raiseHandActive={raiseHandActive}
          onToggleRaiseHand={() => setRaiseHandActive(!raiseHandActive)}
          recordActive={recordActive}
          onToggleRecord={() => setRecordActive(!recordActive)}
          onLeave={() => navigate('/app')}
          onSettings={() => navigate('/app/settings')}
          onWhiteboard={() => navigate('/app/whiteboard')}
        />
      </footer>

    </div>
  );
};

export default Room;
