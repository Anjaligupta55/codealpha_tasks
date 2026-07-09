import { useEffect, useRef, useState, useCallback } from 'react';
import { useSocket } from '../context/SocketContext';
import { useAuth } from '../context/AuthContext';

const ICE_SERVERS = {
  iceServers: [
    { urls: 'stun:stun.l.google.com:19302' },
    { urls: 'stun:stun1.l.google.com:19302' },
    { urls: 'stun:stun2.l.google.com:19302' },
  ],
};

export const useWebRTC = (roomId) => {
  const socket = useSocket();
  const { user: localUser } = useAuth();

  const [localStream, setLocalStream] = useState(null);
  const [peers, setPeers] = useState({}); // format: { [socketId]: { stream, userMetadata } }
  const [micMuted, setMicMuted] = useState(false);
  const [cameraMuted, setCameraMuted] = useState(false);
  const [screenShareActive, setScreenShareActive] = useState(false);

  const peerConnections = useRef({}); // format: { [socketId]: RTCPeerConnection }
  const localStreamRef = useRef(null);
  const screenStreamRef = useRef(null);
  const socketRef = useRef(null);
  const localUserRef = useRef(localUser);

  // Keep ref up to date
  useEffect(() => {
    localUserRef.current = localUser;
  }, [localUser]);

  // Hook up socket ref
  useEffect(() => {
    socketRef.current = socket;
  }, [socket]);

  // Helper to initialize local video/audio streams
  const initLocalStream = useCallback(async () => {
    try {
      if (localStreamRef.current) return localStreamRef.current;

      console.log('Accessing local media devices...');
      const stream = await navigator.mediaDevices.getUserMedia({
        video: {
          width: { ideal: 640 },
          height: { ideal: 480 },
          frameRate: { ideal: 15 }
        },
        audio: true,
      });

      localStreamRef.current = stream;
      setLocalStream(stream);
      return stream;
    } catch (err) {
      console.error('Error accessing local media devices:', err);
      // Fallback: audio only or dummy stream if permissions denied (to keep app working)
      try {
        console.log('Attempting audio-only fallback stream...');
        const audioStream = await navigator.mediaDevices.getUserMedia({ audio: true });
        localStreamRef.current = audioStream;
        setLocalStream(audioStream);
        setCameraMuted(true);
        return audioStream;
      } catch (audioErr) {
        console.error('All media hardware access failed. Instantiating empty stream tracks.', audioErr);
        const canvas = document.createElement('canvas');
        canvas.width = 640;
        canvas.height = 480;
        const ctx = canvas.getContext('2d');
        ctx.fillStyle = '#1e1e24';
        ctx.fillRect(0, 0, 640, 480);
        const videoTrack = canvas.captureStream(10).getVideoTracks()[0];
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        const oscillator = audioContext.createOscillator();
        const dst = oscillator.connect(audioContext.createMediaStreamDestination());
        oscillator.start();
        const dummyStream = new MediaStream([videoTrack, dst.stream.getAudioTracks()[0]]);
        localStreamRef.current = dummyStream;
        setLocalStream(dummyStream);
        setCameraMuted(true);
        setMicMuted(true);
        return dummyStream;
      }
    }
  }, []);

  // Create a peer connection for a remote peer socket
  const createPeerConnection = useCallback((targetSocketId, remoteUserMetadata, stream) => {
    if (peerConnections.current[targetSocketId]) {
      return peerConnections.current[targetSocketId];
    }

    console.log(`Creating RTCPeerConnection for peer socket: ${targetSocketId}`);
    const pc = new RTCPeerConnection(ICE_SERVERS);

    pc.onicecandidate = (event) => {
      if (event.candidate && socketRef.current) {
        socketRef.current.emit('ice-candidate', {
          targetSocketId,
          candidate: event.candidate,
        });
      }
    };

    pc.ontrack = (event) => {
      console.log(`Received track event from peer: ${targetSocketId}`);
      const remoteStream = event.streams[0];
      setPeers((prev) => ({
        ...prev,
        [targetSocketId]: {
          stream: remoteStream,
          userMetadata: {
            ...remoteUserMetadata,
            micMuted: false,
            cameraMuted: false,
          },
        },
      }));
    };

    // Attach local stream tracks to connection
    if (stream) {
      stream.getTracks().forEach((track) => {
        pc.addTrack(track, stream);
      });
    }

    peerConnections.current[targetSocketId] = pc;
    return pc;
  }, []);

  // Core WebRTC signaling effect
  useEffect(() => {
    if (!socket || !roomId) return;

    let localMediaStream = null;

    const startSignaling = async () => {
      // 1. Initialize local stream
      localMediaStream = await initLocalStream();

      // 2. Register socket signaling event listeners
      
      // Receives event that a new user joined the room
      socket.on('user-joined', async ({ socketId, userId, name, avatar }) => {
        console.log(`Signaling: New user joined: ${name} (${socketId})`);
        
        // Host peer sets up new connection, adds track and sends offer
        const pc = createPeerConnection(socketId, { userId, name, avatar }, localMediaStream);
        
        try {
          const offer = await pc.createOffer();
          await pc.setLocalDescription(offer);
          
          socket.emit('webrtc-offer', {
            targetSocketId: socketId,
            offer,
          });
        } catch (err) {
          console.error('Error initiating WebRTC offer:', err);
        }
      });

      // Receives offer from host peer, sets descriptions and sends answer
      socket.on('webrtc-offer', async ({ senderSocketId, offer }) => {
        console.log(`Signaling: Received offer from peer: ${senderSocketId}`);
        
        // Find or create connection (metadata will be populated on track or user-joined, we supply standard fallback)
        const pc = createPeerConnection(senderSocketId, { name: 'Teammate' }, localMediaStream);
        
        try {
          await pc.setRemoteDescription(new RTCSessionDescription(offer));
          const answer = await pc.createAnswer();
          await pc.setLocalDescription(answer);
          
          socket.emit('webrtc-answer', {
            targetSocketId: senderSocketId,
            answer,
          });
        } catch (err) {
          console.error('Error answering WebRTC offer:', err);
        }
      });

      // Receives final answer to establish connection
      socket.on('webrtc-answer', async ({ senderSocketId, answer }) => {
        console.log(`Signaling: Received answer from peer: ${senderSocketId}`);
        const pc = peerConnections.current[senderSocketId];
        if (pc) {
          try {
            await pc.setRemoteDescription(new RTCSessionDescription(answer));
          } catch (err) {
            console.error('Error applying WebRTC answer:', err);
          }
        }
      });

      // Receives ICE candidates to resolve networks
      socket.on('ice-candidate', async ({ senderSocketId, candidate }) => {
        const pc = peerConnections.current[senderSocketId];
        if (pc) {
          try {
            await pc.addIceCandidate(new RTCIceCandidate(candidate));
          } catch (err) {
            console.error('Error adding ICE candidate:', err);
          }
        }
      });

      // Receives mute/camera status updates from other peers
      socket.on('peer-mute-status', ({ userId, micMuted: peerMicMuted }) => {
        setPeers((prev) => {
          const next = { ...prev };
          const peerKey = Object.keys(next).find(k => next[k].userMetadata.userId === userId);
          if (peerKey) {
            next[peerKey] = {
              ...next[peerKey],
              userMetadata: { ...next[peerKey].userMetadata, micMuted: peerMicMuted }
            };
          }
          return next;
        });
      });

      socket.on('peer-camera-status', ({ userId, cameraMuted: peerCameraMuted }) => {
        setPeers((prev) => {
          const next = { ...prev };
          const peerKey = Object.keys(next).find(k => next[k].userMetadata.userId === userId);
          if (peerKey) {
            next[peerKey] = {
              ...next[peerKey],
              userMetadata: { ...next[peerKey].userMetadata, cameraMuted: peerCameraMuted }
            };
          }
          return next;
        });
      });

      // Receives disconnects/leaves
      socket.on('user-left', ({ socketId }) => {
        console.log(`Signaling: User left room: ${socketId}`);
        const pc = peerConnections.current[socketId];
        if (pc) {
          pc.close();
          delete peerConnections.current[socketId];
        }
        setPeers((prev) => {
          const next = { ...prev };
          delete next[socketId];
          return next;
        });
      });

      // 3. Emit room join to trigger notifications
      socket.emit('join-room', { roomId });
    };

    startSignaling();

    // Clean up on component unmount or room leave
    return () => {
      // Disconnect all peer connections
      Object.keys(peerConnections.current).forEach((socketId) => {
        peerConnections.current[socketId].close();
      });
      peerConnections.current = {};
      setPeers({});

      // Clean up local tracks
      if (localStreamRef.current) {
        localStreamRef.current.getTracks().forEach((track) => track.stop());
        localStreamRef.current = null;
        setLocalStream(null);
      }

      if (screenStreamRef.current) {
        screenStreamRef.current.getTracks().forEach((track) => track.stop());
        screenStreamRef.current = null;
        setScreenShareActive(false);
      }

      // Remove event listeners
      if (socket) {
        socket.off('user-joined');
        socket.off('webrtc-offer');
        socket.off('webrtc-answer');
        socket.off('ice-candidate');
        socket.off('peer-mute-status');
        socket.off('peer-camera-status');
        socket.off('user-left');
      }
    };
  }, [socket, roomId, initLocalStream, createPeerConnection]);

  // Audio mute toggles
  const toggleMic = useCallback(() => {
    if (localStreamRef.current) {
      const audioTracks = localStreamRef.current.getAudioTracks();
      if (audioTracks.length > 0) {
        const nextMute = !micMuted;
        audioTracks[0].enabled = !nextMute;
        setMicMuted(nextMute);

        // Notify other room participants via Socket
        if (socketRef.current && roomId) {
          socketRef.current.emit('mute-status', { roomId, micMuted: nextMute });
        }
      }
    }
  }, [micMuted, roomId]);

  // Video track camera toggles
  const toggleCamera = useCallback(() => {
    if (localStreamRef.current) {
      const videoTracks = localStreamRef.current.getVideoTracks();
      if (videoTracks.length > 0) {
        const nextMute = !cameraMuted;
        videoTracks[0].enabled = !nextMute;
        setCameraMuted(nextMute);

        // Notify other room participants via Socket
        if (socketRef.current && roomId) {
          socketRef.current.emit('camera-status', { roomId, cameraMuted: nextMute });
        }
      }
    }
  }, [cameraMuted, roomId]);

  // Screen share triggers
  const toggleScreenShare = useCallback(async () => {
    if (!roomId) return;

    if (screenShareActive) {
      // Stop screen sharing and return to webcam
      if (screenStreamRef.current) {
        screenStreamRef.current.getTracks().forEach((track) => track.stop());
        screenStreamRef.current = null;
      }

      try {
        const videoStream = await navigator.mediaDevices.getUserMedia({ video: true });
        const newVideoTrack = videoStream.getVideoTracks()[0];
        localStreamRef.current.addTrack(newVideoTrack);
        setLocalStream(new MediaStream(localStreamRef.current.getTracks()));

        // Replace tracks in all RTCPeerConnections
        Object.keys(peerConnections.current).forEach((socketId) => {
          const pc = peerConnections.current[socketId];
          const senders = pc.getSenders();
          const sender = senders.find((s) => s.track.kind === 'video');
          if (sender) {
            sender.replaceTrack(newVideoTrack);
          }
        });

        setScreenShareActive(false);
      } catch (err) {
        console.error('Failed to restore camera stream after screen share:', err);
      }
    } else {
      // Start screen sharing
      try {
        const screenStream = await navigator.mediaDevices.getDisplayMedia({ video: true });
        screenStreamRef.current = screenStream;
        const screenTrack = screenStream.getVideoTracks()[0];

        // Replace track in local stream ref
        const currentVideoTracks = localStreamRef.current.getVideoTracks();
        if (currentVideoTracks.length > 0) {
          localStreamRef.current.removeTrack(currentVideoTracks[0]);
        }
        localStreamRef.current.addTrack(screenTrack);
        setLocalStream(new MediaStream(localStreamRef.current.getTracks()));

        // Replace tracks in active peer connections
        Object.keys(peerConnections.current).forEach((socketId) => {
          const pc = peerConnections.current[socketId];
          const senders = pc.getSenders();
          const sender = senders.find((s) => s.track.kind === 'video');
          if (sender) {
            sender.replaceTrack(screenTrack);
          }
        });

        // Listen for when user stops screen share from browser controls
        screenTrack.onended = () => {
          toggleScreenShare();
        };

        setScreenShareActive(true);
      } catch (err) {
        console.error('Error acquiring display media screen share stream:', err);
      }
    }
  }, [screenShareActive, roomId]);

  return {
    localStream,
    peers: Object.values(peers),
    micMuted,
    cameraMuted,
    screenShareActive,
    toggleMic,
    toggleCamera,
    toggleScreenShare,
  };
};
