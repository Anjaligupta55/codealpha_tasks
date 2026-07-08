import React, { useState } from 'react';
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

/**
 * ConnectHub Excalidraw/Miro-style Collaborative Whiteboard Module
 */
const Whiteboard = () => {
  // Tool & Canvas states
  const [activeTool, setActiveTool] = useState('select'); // 'select' | 'hand' | 'pen' | 'highlighter' | 'rect' | 'circle' | 'arrow' | 'line' | 'text' | 'sticky' | 'eraser'
  const [zoom, setZoom] = useState(100);
  const [selectedObjId, setSelectedObjId] = useState(1); // Default select yellow sticky note

  // Tool / Shape properties
  const [strokeColor, setStrokeColor] = useState('#5F5AF6'); // Brand color default
  const [fillColor, setFillColor] = useState('#F0EFFF');
  const [strokeWidth, setStrokeWidth] = useState(2);
  const [opacity, setOpacity] = useState(100);
  const [fontSize, setFontSize] = useState(14);
  const [alignment, setAlignment] = useState('left'); // 'left' | 'center' | 'right'

  // Mock shapes / objects on canvas
  const [shapes, setShapes] = useState([
    {
      id: 1,
      type: 'sticky',
      x: 120,
      y: 100,
      width: 150,
      height: 150,
      bgColor: 'bg-yellow-100 dark:bg-yellow-950/40 border-yellow-300 dark:border-yellow-900',
      textColor: 'text-yellow-900 dark:text-yellow-250',
      text: 'Draft the user feedback flow for the video call connection latency.',
      author: 'Sarah J.',
    },
    {
      id: 2,
      type: 'rect',
      x: 340,
      y: 130,
      width: 160,
      height: 90,
      bgColor: 'bg-white dark:bg-neutral-900 border-neutral-300 dark:border-neutral-800',
      textColor: 'text-neutral-800 dark:text-neutral-200',
      text: 'API Gateway Sync',
    },
    {
      id: 3,
      type: 'circle',
      x: 580,
      y: 125,
      width: 100,
      height: 100,
      bgColor: 'bg-brand-50/50 dark:bg-brand-950/20 border-brand-300 dark:border-brand-900',
      textColor: 'text-brand-950 dark:text-brand-300',
      text: 'WS Core',
    },
  ]);

  const handleSelectObject = (id) => {
    setSelectedObjId(id);
    setActiveTool('select');
    
    // Dynamically load properties matching mock objects for real feel
    const obj = shapes.find(s => s.id === id);
    if (obj) {
      if (obj.type === 'sticky') {
        setFillColor('#FEF08A'); // yellow
        setStrokeColor('#CA8A04');
        setFontSize(12);
      } else if (obj.type === 'rect') {
        setFillColor('#FFFFFF');
        setStrokeColor('#D1D5DB');
        setFontSize(14);
      } else {
        setFillColor('#EEF2F6');
        setStrokeColor('#5F5AF6');
        setFontSize(14);
      }
    }
  };

  const handleClearCanvas = () => {
    setShapes([]);
    setSelectedObjId(null);
  };

  const handleExport = () => {
    alert('Exporting whiteboard canvas as PNG image...');
  };

  return (
    <div className="h-[calc(100vh-56px)] bg-neutral-50 dark:bg-neutral-955 relative overflow-hidden flex flex-col justify-between select-none border border-neutral-200/50 dark:border-neutral-900 rounded-lg">
      
      {/* 1. TOP TOOLBAR CONTAINER */}
      <header className="h-12 border-b border-neutral-200/80 dark:border-neutral-900 bg-white/80 dark:bg-neutral-950/80 backdrop-blur-md px-4 flex items-center justify-between z-10 shrink-0 select-none">
        
        {/* Undo/Redo actions */}
        <div className="flex items-center gap-1">
          <IconButton icon={Undo2} variant="ghost" size="sm" aria-label="Undo" />
          <IconButton icon={Redo2} variant="ghost" size="sm" aria-label="Redo" />
          <div className="h-4 w-px bg-neutral-200 dark:bg-neutral-800 mx-1"></div>
          <span className="text-[10px] text-neutral-450 font-semibold select-none">ExcaliBoard v1.0</span>
        </div>

        {/* Global actions: Clear, Export */}
        <div className="flex items-center gap-2 select-none">
          <Button 
            variant="secondary" 
            size="sm" 
            className="text-xs font-semibold px-3 py-1 bg-white hover:bg-neutral-50"
            onClick={handleClearCanvas}
          >
            <Trash2 className="h-4 w-4 shrink-0 text-neutral-400" />
            <span>Clear Canvas</span>
          </Button>
          
          <Button 
            variant="primary" 
            size="sm" 
            className="text-xs font-semibold px-3.5 py-1"
            onClick={handleExport}
          >
            <Download className="h-4 w-4 shrink-0" />
            <span>Export</span>
          </Button>
        </div>

      </header>

      {/* MID SECTION: Left toolbar + main canvas + right properties panel */}
      <div className="flex-1 flex overflow-hidden relative min-h-0">
        
        {/* 2. LEFT FLOATING TOOLS DOCK (Google Meet & FigJam style) */}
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
            {/* Hand */}
            <IconButton
              icon={Hand}
              variant={activeTool === 'hand' ? 'primary' : 'ghost'}
              size="md"
              onClick={() => setActiveTool('hand')}
              aria-label="Hand Tool"
            />
            {/* Pen */}
            <IconButton
              icon={Edit2}
              variant={activeTool === 'pen' ? 'primary' : 'ghost'}
              size="md"
              onClick={() => setActiveTool('pen')}
              aria-label="Pen"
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
            {/* Connector Arrow */}
            <IconButton
              icon={ArrowUpRight}
              variant={activeTool === 'arrow' ? 'primary' : 'ghost'}
              size="md"
              onClick={() => setActiveTool('arrow')}
              aria-label="Connector Arrow"
            />
            {/* Text */}
            <IconButton
              icon={Type}
              variant={activeTool === 'text' ? 'primary' : 'ghost'}
              size="md"
              onClick={() => setActiveTool('text')}
              aria-label="Text"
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
              onClick={() => setActiveTool('eraser')}
              aria-label="Eraser"
            />

          </div>
        </div>

        {/* 3. LARGE CANVAS AREA */}
        <div className="flex-1 bg-[#FAF9F6] dark:bg-neutral-960 relative overflow-auto bg-grid select-none min-w-0">
          
          <div className="absolute inset-0 w-[2000px] h-[2000px]" style={{ transform: `scale(${zoom / 100})`, transformOrigin: 'top left' }}>
            
            {/* Flowchart SVG arrows linking nodes dynamically */}
            {shapes.length >= 3 && (
              <svg className="absolute inset-0 w-full h-full pointer-events-none select-none" xmlns="http://www.w3.org/2000/svg">
                {/* Arrow 1: Sticky to Rect */}
                <path d="M 270 175 L 340 175" fill="none" stroke="#CA8A04" strokeWidth="2" strokeDasharray="4 4" />
                <polygon points="340,175 332,171 332,179" fill="#CA8A04" />
                
                {/* Arrow 2: Rect to Circle */}
                <path d="M 500 175 L 580 175" fill="none" stroke="#5F5AF6" strokeWidth="2" />
                <polygon points="580,175 572,171 572,179" fill="#5F5AF6" />
              </svg>
            )}

            {/* Render Mock Shapes */}
            {shapes.map((shape) => {
              const isSelected = selectedObjId === shape.id;
              
              if (shape.type === 'sticky') {
                return (
                  <div
                    key={shape.id}
                    onClick={() => handleSelectObject(shape.id)}
                    style={{ left: shape.x, top: shape.y, width: shape.width, height: shape.height }}
                    className={`absolute p-4 shadow-md rounded-md cursor-pointer hover:shadow-lg transition-shadow border text-left flex flex-col justify-between ${shape.bgColor} ${
                      isSelected ? 'ring-2 ring-brand-500 border-brand-500' : ''
                    }`}
                  >
                    <p className={`text-[11px] leading-relaxed font-medium ${shape.textColor}`}>{shape.text}</p>
                    <span className="block text-[8px] font-bold text-neutral-450 uppercase tracking-wider">{shape.author}</span>
                  </div>
                );
              }

              if (shape.type === 'rect') {
                return (
                  <div
                    key={shape.id}
                    onClick={() => handleSelectObject(shape.id)}
                    style={{ left: shape.x, top: shape.y, width: shape.width, height: shape.height }}
                    className={`absolute border-2 rounded-md shadow-sm cursor-pointer flex items-center justify-center p-3 text-center ${shape.bgColor} ${
                      isSelected ? 'ring-2 ring-brand-500 border-brand-500' : ''
                    }`}
                  >
                    <span className="text-xs font-bold text-neutral-800 dark:text-neutral-200">{shape.text}</span>
                  </div>
                );
              }

              if (shape.type === 'circle') {
                return (
                  <div
                    key={shape.id}
                    onClick={() => handleSelectObject(shape.id)}
                    style={{ left: shape.x, top: shape.y, width: shape.width, height: shape.height }}
                    className={`absolute border-2 rounded-full shadow-sm cursor-pointer flex items-center justify-center text-center p-4 ${shape.bgColor} ${
                      isSelected ? 'ring-2 ring-brand-500 border-brand-500' : ''
                    }`}
                  >
                    <span className="text-xs font-bold text-brand-600 dark:text-brand-400">{shape.text}</span>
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
            <span className="text-[9px] font-bold text-neutral-450 uppercase tracking-widest block">Properties</span>
            <h3 className="text-xs font-bold text-neutral-900 dark:text-white uppercase leading-none">
              {selectedObjId ? `Selected Element (#${selectedObjId})` : 'Canvas Settings'}
            </h3>
          </div>

          <div className="w-full h-px bg-neutral-100 dark:bg-neutral-900 select-none" />

          {/* Color Picker */}
          <div className="space-y-2">
            <label className="text-[10px] font-bold text-neutral-450 uppercase tracking-wider block">Stroke Color</label>
            <div className="flex gap-2">
              {['#5F5AF6', '#10B981', '#EF4444', '#F59E0B', '#3B82F6', '#111827'].map((c) => (
                <button
                  key={c}
                  onClick={() => setStrokeColor(c)}
                  style={{ backgroundColor: c }}
                  className={`h-5 w-5 rounded-full transition-all flex items-center justify-center shrink-0 border border-neutral-200/50 ${
                    strokeColor === c ? 'scale-110 ring-2 ring-offset-2 ring-neutral-400 dark:ring-offset-neutral-900' : 'hover:scale-105'
                  }`}
                >
                  {strokeColor === c && <Check className="h-3 w-3 text-white" />}
                </button>
              ))}
            </div>
          </div>

          {/* Stroke Width */}
          <div className="space-y-2 select-none">
            <div className="flex justify-between text-[10px] font-bold text-neutral-455 uppercase tracking-wider">
              <span>Stroke Width</span>
              <span>{strokeWidth}px</span>
            </div>
            <div className="flex gap-1">
              {[1, 2, 4, 6].map((w) => (
                <button
                  key={w}
                  onClick={() => setStrokeWidth(w)}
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

          {/* Opacity */}
          <div className="space-y-2 select-none">
            <div className="flex justify-between text-[10px] font-bold text-neutral-455 uppercase tracking-wider">
              <span>Opacity</span>
              <span>{opacity}%</span>
            </div>
            <input
              type="range"
              min="10"
              max="100"
              value={opacity}
              onChange={(e) => setOpacity(parseInt(e.target.value))}
              className="w-full accent-brand-500 cursor-pointer h-1 rounded bg-neutral-200 dark:bg-neutral-800"
            />
          </div>

          {/* Font Size */}
          <div className="space-y-2 select-none">
            <div className="flex justify-between text-[10px] font-bold text-neutral-455 uppercase tracking-wider">
              <span>Font Size</span>
              <span>{fontSize}px</span>
            </div>
            <div className="flex gap-1">
              {[12, 14, 16, 18].map((size) => (
                <button
                  key={size}
                  onClick={() => setFontSize(size)}
                  className={`flex-1 py-1 text-[10px] font-bold rounded border transition-colors ${
                    fontSize === size 
                      ? 'bg-brand-500/15 border-brand-500/30 text-brand-500' 
                      : 'border-neutral-200 dark:border-neutral-800 text-neutral-450 hover:text-white hover:bg-neutral-900'
                  }`}
                >
                  {size}px
                </button>
              ))}
            </div>
          </div>

          {/* Alignment */}
          <div className="space-y-2 select-none">
            <label className="text-[10px] font-bold text-neutral-450 uppercase tracking-wider block">Text Alignment</label>
            <div className="flex gap-1">
              {[
                { align: 'left', icon: AlignLeft },
                { align: 'center', icon: AlignCenter },
                { align: 'right', icon: AlignRight },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.align}
                    onClick={() => setAlignment(item.align)}
                    className={`flex-1 py-1.5 flex items-center justify-center rounded border transition-colors ${
                      alignment === item.align 
                        ? 'bg-brand-500/15 border-brand-500/30 text-brand-500' 
                        : 'border-neutral-200 dark:border-neutral-800 text-neutral-450 hover:text-white hover:bg-neutral-900'
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5" />
                  </button>
                );
              })}
            </div>
          </div>

        </aside>

      </div>

      {/* 5. BOTTOM ZOOM CONTROLS CONTAINER */}
      <footer className="absolute bottom-4 left-4 z-20 select-none">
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
        </div>
      </footer>

    </div>
  );
};

export default Whiteboard;
