import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  MousePointer, Hand, Edit2, Square, Circle as CircleIcon, 
  ArrowUpRight, Minus, Type, StickyNote, Image as ImageIcon, Eraser, 
  Undo2, Redo2, Download, Trash2, ZoomIn, ZoomOut, RotateCcw, AlignLeft, 
  AlignCenter, AlignRight, Check
} from 'lucide-react';
import Card from '../components/Card';
import IconButton from '../components/IconButton';
import Button from '../components/Button';
import { useAuth } from '../context/AuthContext';
import { useSocket } from '../context/SocketContext';
import api from '../utils/api';

/**
 * ConnectHub Excalidraw/Miro-style Collaborative Whiteboard Module
 */
const Whiteboard = () => {
  const [searchParams] = useSearchParams();
  const roomId = searchParams.get('roomId') || 'CH-DS-SYNC';

  const { user: localUser } = useAuth();
  const socket = useSocket();

  // Tool & Canvas states
  const [activeTool, setActiveTool] = useState('select'); // 'select' | 'sticky' | 'rect' | 'circle' | 'eraser'
  const [zoom, setZoom] = useState(100);
  const [showGrid, setShowGrid] = useState(true);
  const [selectedObjId, setSelectedObjId] = useState(null); 

  // Tool / Shape properties
  const [strokeColor, setStrokeColor] = useState('#5F5AF6'); // Brand color default
  const [fillColor, setFillColor] = useState('#F0EFFF');
  const [strokeWidth, setStrokeWidth] = useState(2);
  const [opacity, setOpacity] = useState(100);
  const [fontSize, setFontSize] = useState(14);
  const [alignment, setAlignment] = useState('left'); // 'left' | 'center' | 'right'

  // Dynamic canvas shapes state
  const [shapes, setShapes] = useState([]);

  // Helpers to push canvas states to backend database & socket signaling relays
  const saveCanvasToBackend = async (canvasData) => {
    try {
      await api.post(`/whiteboard/${roomId}`, { canvasData });
    } catch (err) {
      console.error('Failed to commit canvas state to backend:', err);
    }
  };

  const syncCanvasWithSocket = (canvasData) => {
    if (socket) {
      socket.emit('whiteboard-update', {
        roomId,
        canvasData,
      });
    }
  };

  // 1. Fetch initial board status on mount
  useEffect(() => {
    const fetchCanvasData = async () => {
      try {
        const response = await api.get(`/whiteboard/${roomId}`);
        if (response.data?.status === 'success' && response.data.board) {
          setShapes(response.data.board.canvasData || []);
        }
      } catch (err) {
        console.error('Failed to fetch initial whiteboard canvas:', err);
      }
    };

    fetchCanvasData();
  }, [roomId]);

  // 2. Real-time draw sync listeners
  useEffect(() => {
    if (!socket) return;

    socket.emit('join-room', { roomId });

    const handleWhiteboardSync = ({ canvasData }) => {
      setShapes(canvasData || []);
    };

    socket.on('whiteboard-sync', handleWhiteboardSync);

    return () => {
      socket.off('whiteboard-sync', handleWhiteboardSync);
    };
  }, [socket, roomId]);

  // Handle canvas click to place elements at specific client coordinates
  const handleCanvasClick = (e) => {
    if (['select', 'hand'].includes(activeTool)) return;

    const rect = e.currentTarget.getBoundingClientRect();
    // Compute exact position adjusted for viewport scale (zoom)
    const x = Math.round((e.clientX - rect.left) / (zoom / 100));
    const y = Math.round((e.clientY - rect.top) / (zoom / 100));

    const nextId = Date.now().toString();
    let newShape = null;

    if (activeTool === 'sticky') {
      newShape = {
        id: nextId,
        type: 'sticky',
        x,
        y,
        width: 160,
        height: 160,
        bgColor: '#FEF08A', // Yellow fallback color
        textColor: '#854D0E',
        text: 'Draft feedback notes here...',
        author: localUser?.name || 'Teammate',
      };
    } else if (activeTool === 'rect') {
      newShape = {
        id: nextId,
        type: 'rect',
        x,
        y,
        width: 160,
        height: 100,
        bgColor: '#FFFFFF',
        strokeColor: strokeColor,
        strokeWidth: strokeWidth,
        text: 'Process Block',
      };
    } else if (activeTool === 'circle') {
      newShape = {
        id: nextId,
        type: 'circle',
        x,
        y,
        width: 110,
        height: 110,
        bgColor: '#EEF2F6',
        strokeColor: strokeColor,
        strokeWidth: strokeWidth,
        text: 'Core Node',
      };
    }

    if (newShape) {
      const updated = [...shapes, newShape];
      setShapes(updated);
      setSelectedObjId(nextId);
      saveCanvasToBackend(updated);
      syncCanvasWithSocket(updated);

      // Revert tool focus to selection pointer
      setActiveTool('select');
    }
  };

  const handleSelectObject = (id) => {
    setSelectedObjId(id);
    setActiveTool('select');
    
    const obj = shapes.find(s => s.id === id);
    if (obj) {
      if (obj.strokeColor) setStrokeColor(obj.strokeColor);
      if (obj.strokeWidth) setStrokeWidth(obj.strokeWidth);
    }
  };

  // Mutator to update specific attributes in the active selected element
  const updateSelectedShape = (properties) => {
    if (!selectedObjId) return;
    const updated = shapes.map((s) => {
      if (s.id === selectedObjId) {
        return { ...s, ...properties };
      }
      return s;
    });
    setShapes(updated);
    saveCanvasToBackend(updated);
    syncCanvasWithSocket(updated);
  };

  // Delete shape or clear whiteboard actions
  const handleDeleteSelected = () => {
    if (!selectedObjId) return;
    const updated = shapes.filter(s => s.id !== selectedObjId);
    setShapes(updated);
    setSelectedObjId(null);
    saveCanvasToBackend(updated);
    syncCanvasWithSocket(updated);
  };

  const handleClearCanvas = () => {
    if (window.confirm('Are you sure you want to clear the entire whiteboard canvas?')) {
      setShapes([]);
      setSelectedObjId(null);
      saveCanvasToBackend([]);
      syncCanvasWithSocket([]);
    }
  };

  const handleExport = () => {
    alert('Exporting whiteboard coordinates structure as a JSON backup log...');
    const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(shapes, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute('href', dataStr);
    downloadAnchor.setAttribute('download', `connecthub-whiteboard-${roomId}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  return (
    <div className="h-[calc(100vh-56px)] bg-neutral-50 dark:bg-neutral-955 relative overflow-hidden flex flex-col justify-between select-none border border-neutral-200/50 dark:border-neutral-900 rounded-lg">
      
      {/* 1. TOP TOOLBAR CONTAINER */}
      <header className="h-12 border-b border-neutral-200/80 dark:border-neutral-900 bg-white/80 dark:bg-neutral-955/80 backdrop-blur-md px-4 flex items-center justify-between z-10 shrink-0 select-none">
        
        {/* Left Indicator */}
        <div className="flex items-center gap-1">
          <span className="text-[10px] text-neutral-450 font-semibold select-none">ExcaliBoard v1.2</span>
          <span className="h-3 w-px bg-neutral-200 dark:bg-neutral-800 mx-1.5"></span>
          <span className="text-[9px] badge badge-brand">Workspace Room: {roomId}</span>
        </div>

        {/* Global actions: Clear, Delete, Export */}
        <div className="flex items-center gap-2 select-none">
          {selectedObjId && (
            <Button 
              variant="danger" 
              size="sm" 
              className="text-xs font-semibold px-3 py-1.5"
              onClick={handleDeleteSelected}
            >
              <Trash2 className="h-4 w-4 shrink-0" />
              <span>Delete Selected</span>
            </Button>
          )}

          <Button 
            variant="secondary" 
            size="sm" 
            className="text-xs font-semibold px-3 py-1.5 bg-white hover:bg-neutral-50"
            onClick={handleClearCanvas}
          >
            <Trash2 className="h-4 w-4 shrink-0 text-neutral-400" />
            <span>Clear Canvas</span>
          </Button>
          
          <Button 
            variant="primary" 
            size="sm" 
            className="text-xs font-semibold px-3.5 py-1.5"
            onClick={handleExport}
          >
            <Download className="h-4 w-4 shrink-0" />
            <span>Export Backup</span>
          </Button>
        </div>

      </header>

      {/* MID SECTION: Left toolbar + main canvas + right properties panel */}
      <div className="flex-1 flex overflow-hidden relative min-h-0">
        
        {/* 2. LEFT FLOATING TOOLS DOCK */}
        <div className="absolute left-4 top-1/2 -translate-y-1/2 z-20 hidden md:block">
          <div className="flex flex-col gap-1.5 p-1.5 bg-white dark:bg-neutral-900 border border-neutral-200/90 dark:border-neutral-800/80 rounded-xl shadow-lg">
            
            {/* Selection */}
            <IconButton
              icon={MousePointer}
              variant={activeTool === 'select' ? 'primary' : 'ghost'}
              size="md"
              onClick={() => setActiveTool('select')}
              aria-label="Selection Tool"
            />
            {/* Shapes */}
            <IconButton
              icon={Square}
              variant={activeTool === 'rect' ? 'primary' : 'ghost'}
              size="md"
              onClick={() => setActiveTool('rect')}
              aria-label="Rectangle"
            />
            <IconButton
              icon={CircleIcon}
              variant={activeTool === 'circle' ? 'primary' : 'ghost'}
              size="md"
              onClick={() => setActiveTool('circle')}
              aria-label="Circle"
            />
            {/* Sticky Notes */}
            <IconButton
              icon={StickyNote}
              variant={activeTool === 'sticky' ? 'primary' : 'ghost'}
              size="md"
              onClick={() => setActiveTool('sticky')}
              aria-label="Sticky Notes"
            />
            {/* Eraser */}
            <IconButton
              icon={Eraser}
              variant={activeTool === 'eraser' ? 'primary' : 'ghost'}
              size="md"
              onClick={() => {
                setActiveTool('eraser');
                setSelectedObjId(null);
              }}
              aria-label="Eraser"
            />

          </div>
        </div>

        {/* 3. LARGE CANVAS AREA */}
        <div 
          onClick={handleCanvasClick}
          className={`flex-1 bg-[#FAF9F6] dark:bg-neutral-965 relative overflow-auto select-none min-w-0 transition-all ${
            showGrid ? 'bg-grid' : ''
          }`}
        >
          
          <div className="absolute inset-0 w-[2000px] h-[2000px]" style={{ transform: `scale(${zoom / 100})`, transformOrigin: 'top left' }}>
            
            {/* Render Shapes */}
            {shapes.map((shape) => {
              const isSelected = selectedObjId === shape.id;
              
              if (shape.type === 'sticky') {
                return (
                  <div
                    key={shape.id}
                    onClick={(e) => {
                      e.stopPropagation(); // Avoid placing new shape on click
                      handleSelectObject(shape.id);
                    }}
                    style={{ 
                      left: shape.x, 
                      top: shape.y, 
                      width: shape.width, 
                      height: shape.height,
                      backgroundColor: shape.bgColor,
                      borderColor: '#EAB308'
                    }}
                    className={`absolute p-4 shadow-md rounded-md cursor-pointer hover:shadow-lg transition-shadow border text-left flex flex-col justify-between ${
                      isSelected ? 'ring-3 ring-brand-500 border-brand-500' : ''
                    }`}
                  >
                    <textarea
                      value={shape.text}
                      onChange={(e) => {
                        const updated = shapes.map(s => s.id === shape.id ? { ...s, text: e.target.value } : s);
                        setShapes(updated);
                        saveCanvasToBackend(updated);
                        syncCanvasWithSocket(updated);
                      }}
                      onClick={(e) => e.stopPropagation()}
                      className="w-full h-[80%] bg-transparent border-none outline-none resize-none text-[11px] leading-relaxed font-semibold p-0 text-yellow-900 focus:ring-0 focus:outline-none"
                    />
                    <span className="block text-[8px] font-bold text-yellow-750 uppercase tracking-wider">{shape.author}</span>
                  </div>
                );
              }

              if (shape.type === 'rect') {
                return (
                  <div
                    key={shape.id}
                    onClick={(e) => {
                      e.stopPropagation();
                      handleSelectObject(shape.id);
                    }}
                    style={{ 
                      left: shape.x, 
                      top: shape.y, 
                      width: shape.width, 
                      height: shape.height,
                      borderColor: shape.strokeColor || '#D1D5DB',
                      borderWidth: shape.strokeWidth || 2,
                      backgroundColor: shape.bgColor || '#FFFFFF'
                    }}
                    className={`absolute rounded-md shadow-sm border cursor-pointer flex items-center justify-center p-3 text-center ${
                      isSelected ? 'ring-3 ring-brand-500 border-brand-500' : ''
                    }`}
                  >
                    <input 
                      type="text"
                      value={shape.text}
                      onChange={(e) => {
                        const updated = shapes.map(s => s.id === shape.id ? { ...s, text: e.target.value } : s);
                        setShapes(updated);
                        saveCanvasToBackend(updated);
                        syncCanvasWithSocket(updated);
                      }}
                      onClick={(e) => e.stopPropagation()}
                      className="w-full bg-transparent text-center border-none outline-none text-xs font-bold text-neutral-800 dark:text-neutral-200 focus:ring-0 focus:outline-none"
                    />
                  </div>
                );
              }

              if (shape.type === 'circle') {
                return (
                  <div
                    key={shape.id}
                    onClick={(e) => {
                      e.stopPropagation();
                      handleSelectObject(shape.id);
                    }}
                    style={{ 
                      left: shape.x, 
                      top: shape.y, 
                      width: shape.width, 
                      height: shape.height,
                      borderColor: shape.strokeColor || '#5F5AF6',
                      borderWidth: shape.strokeWidth || 2,
                      backgroundColor: shape.bgColor || '#EEF2F6'
                    }}
                    className={`absolute rounded-full shadow-sm border cursor-pointer flex items-center justify-center text-center p-4 ${
                      isSelected ? 'ring-3 ring-brand-500 border-brand-500' : ''
                    }`}
                  >
                    <input 
                      type="text"
                      value={shape.text}
                      onChange={(e) => {
                        const updated = shapes.map(s => s.id === shape.id ? { ...s, text: e.target.value } : s);
                        setShapes(updated);
                        saveCanvasToBackend(updated);
                        syncCanvasWithSocket(updated);
                      }}
                      onClick={(e) => e.stopPropagation()}
                      className="w-full bg-transparent text-center border-none outline-none text-xs font-bold text-brand-650 dark:text-brand-400 focus:ring-0 focus:outline-none"
                    />
                  </div>
                );
              }

              return null;
            })}

          </div>

        </div>

        {/* 4. RIGHT PROPERTIES PANEL */}
        <aside className="w-64 border-l border-neutral-200/80 dark:border-neutral-900 bg-white dark:bg-neutral-950 p-4 flex flex-col justify-start gap-5 shrink-0 z-10 text-left overflow-y-auto">
          
          <div className="space-y-1 select-none">
            <span className="text-[9px] font-bold text-neutral-455 uppercase tracking-widest block">Properties</span>
            <h3 className="text-xs font-bold text-neutral-900 dark:text-white uppercase leading-none">
              {selectedObjId ? 'Selected Element' : 'Canvas Settings'}
            </h3>
          </div>

          <div className="w-full h-px bg-neutral-100 dark:bg-neutral-900 select-none" />

          {selectedObjId ? (
            <>
              {/* Stroke Color Modifier */}
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-neutral-450 uppercase tracking-wider block">Stroke Color</label>
                <div className="flex gap-2">
                  {['#5F5AF6', '#10B981', '#EF4444', '#F59E0B', '#3B82F6', '#111827'].map((c) => (
                    <button
                      key={c}
                      onClick={() => {
                        setStrokeColor(c);
                        updateSelectedShape({ strokeColor: c });
                      }}
                      style={{ backgroundColor: c }}
                      className={`h-5 w-5 rounded-full transition-all flex items-center justify-center shrink-0 border border-neutral-200/50 ${
                        strokeColor === c ? 'scale-110 ring-2 ring-offset-2 ring-neutral-450' : 'hover:scale-105'
                      }`}
                    >
                      {strokeColor === c && <Check className="h-3 w-3 text-white" />}
                    </button>
                  ))}
                </div>
              </div>

              {/* Stroke Width Modifier */}
              <div className="space-y-2 select-none">
                <div className="flex justify-between text-[10px] font-bold text-neutral-455 uppercase tracking-wider">
                  <span>Stroke Width</span>
                  <span>{strokeWidth}px</span>
                </div>
                <div className="flex gap-1">
                  {[1, 2, 4, 6].map((w) => (
                    <button
                      key={w}
                      onClick={() => {
                        setStrokeWidth(w);
                        updateSelectedShape({ strokeWidth: w });
                      }}
                      className={`flex-1 py-1 text-[10px] font-bold rounded border transition-colors ${
                        strokeWidth === w 
                          ? 'bg-brand-500/15 border-brand-500/30 text-brand-500' 
                          : 'border-neutral-200 dark:border-neutral-800 text-neutral-450 hover:text-white hover:bg-neutral-900'
                      }`}
                    >
                      {w}px
                    </button>
                  ))}
                </div>
              </div>

              {/* Element Background Color Modifier */}
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-neutral-450 uppercase tracking-wider block">Fill Color</label>
                <div className="flex gap-2">
                  {['#FFFFFF', '#FEF08A', '#F0EFFF', '#EEF2F6', '#D1D5DB'].map((c) => (
                    <button
                      key={c}
                      onClick={() => {
                        setFillColor(c);
                        updateSelectedShape({ bgColor: c });
                      }}
                      style={{ backgroundColor: c }}
                      className={`h-5 w-5 rounded-full transition-all flex items-center justify-center shrink-0 border border-neutral-200/50 ${
                        fillColor === c ? 'scale-110 ring-2 ring-offset-2 ring-neutral-450' : 'hover:scale-105'
                      }`}
                    >
                      {fillColor === c && <Check className="h-3 w-3 text-neutral-500" />}
                    </button>
                  ))}
                </div>
              </div>
            </>
          ) : (
            <p className="text-[10px] text-neutral-455">
              Click elements inside the whiteboard to tune colors and stroke widths in this properties panel.
            </p>
          )}

        </aside>

      </div>

      {/* 5. BOTTOM ZOOM CONTROLS CONTAINER */}
      <footer className="absolute bottom-4 left-4 z-20 select-none flex items-center gap-4">
        <div className="flex items-center gap-1.5 p-1 bg-white dark:bg-neutral-900 border border-neutral-200/90 dark:border-neutral-800/80 rounded-lg shadow-md">
          <IconButton
            icon={ZoomOut}
            variant="ghost"
            size="sm"
            onClick={() => setZoom(Math.max(zoom - 10, 50))}
            aria-label="Zoom Out"
          />
          <span className="text-[10px] font-bold text-neutral-500 px-1 font-mono w-9 text-center">
            {zoom}%
          </span>
          <IconButton
            icon={ZoomIn}
            variant="ghost"
            size="sm"
            onClick={() => setZoom(Math.min(zoom + 10, 200))}
            aria-label="Zoom In"
          />
          <div className="h-4 w-px bg-neutral-200 dark:bg-neutral-800 mx-0.5"></div>
          <IconButton
            icon={RotateCcw}
            variant="ghost"
            size="sm"
            onClick={() => setZoom(100)}
            aria-label="Reset Zoom"
          />
          <div className="h-4 w-px bg-neutral-200 dark:bg-neutral-800 mx-0.5"></div>
          
          {/* Grid Toggle switch */}
          <button
            onClick={() => setShowGrid(!showGrid)}
            className={`p-1.5 rounded-md hover:bg-neutral-100 dark:hover:bg-neutral-800 focus-ring ${
              showGrid ? 'text-brand-500' : 'text-neutral-455'
            }`}
            title="Toggle Canvas Grid"
          >
            <svg className="h-3.5 w-3.5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6A2.25 2.25 0 016 3.75h2.25A2.25 2.25 0 0110.5 6v2.25a2.25 2.25 0 01-2.25 2.25H6a2.25 2.25 0 01-2.25-2.25V6zM3.75 15.75A2.25 2.25 0 016 13.5h2.25a2.25 2.25 0 012.25 2.25V18a2.25 2.25 0 01-2.25 2.25H6A2.25 2.25 0 013.75 18v-2.25zM13.5 6a2.25 2.25 0 012.25-2.25H18A2.25 2.25 0 0120.25 6v2.25A2.25 2.25 0 0118 10.5h-2.25a2.25 2.25 0 01-2.25-2.25V6zM13.5 15.75a2.25 2.25 0 012.25-2.25H18a2.25 2.25 0 012.25 2.25V18A2.25 2.25 0 0118 20.25h-2.25A2.25 2.25 0 0113.5 18v-2.25z" />
            </svg>
          </button>
        </div>
      </footer>

      {/* 6. BOTTOM RIGHT MINI MAP */}
      <div className="absolute bottom-4 right-4 z-20 select-none hidden sm:block">
        <Card variant="default" className="border border-neutral-200/90 dark:border-neutral-800/80 p-2 shadow-md w-28 bg-white/95 dark:bg-neutral-900/95 space-y-1.5 text-left">
          <span className="block text-[8px] font-bold text-neutral-450 uppercase tracking-widest leading-none">Mini Map</span>
          <div className="h-16 w-full border border-neutral-100 dark:border-neutral-850 rounded bg-neutral-50 dark:bg-neutral-950 relative overflow-hidden">
            {/* Miniature shapes mapping */}
            {shapes.map((s, idx) => (
              <div 
                key={idx}
                style={{ 
                  left: `${(s.x / 20).toFixed(0)}%`, 
                  top: `${(s.y / 20).toFixed(0)}%`, 
                  width: '12%', 
                  height: '12%' 
                }}
                className={`absolute rounded-sm border border-neutral-400 bg-neutral-200/40`}
              />
            ))}
          </div>
        </Card>
      </div>

    </div>
  );
};

export default Whiteboard;
