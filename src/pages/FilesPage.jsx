import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Folder, FileCode, FileText, Image as ImageIcon, Search, ChevronDown, 
  Upload, Download, Share2, Trash2, ArrowUpRight, FolderPlus, Pin,
  FileSpreadsheet, Loader2, Sparkles, FolderOpen
} from 'lucide-react';
import Card from '../components/Card';
import Avatar from '../components/Avatar';
import Button from '../components/Button';
import IconButton from '../components/IconButton';
import EmptyState from '../components/EmptyState';

/**
 * ConnectHub File Sharing Module
 */
const FilesPage = () => {
  // Search and Filters
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All'); // 'All' | 'Images' | 'Code' | 'Docs'
  const [activeFolderFilter, setActiveFolderFilter] = useState(null); // folder name

  // Upload Progress simulation
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [uploadFileName, setUploadFileName] = useState('');
  const [uploadFileSize, setUploadFileSize] = useState('');

  // Mock folder dataset
  const folders = [
    { name: 'Figma Specifications', count: 12, color: 'text-brand-500 bg-brand-50 dark:bg-brand-950/20' },
    { name: 'API Documentation', count: 6, color: 'text-info-500 bg-info-50 dark:bg-info-950/20' },
    { name: 'Sprint Assets', count: 24, color: 'text-success-500 bg-success-50 dark:bg-success-950/20' },
  ];

  // Mock files dataset (local array state to allow deletions)
  const [files, setFiles] = useState([
    { id: 1, name: 'landing-page-spec.png', size: '2.4 MB', type: 'image', uploadedBy: 'Sarah J.', date: 'July 8, 2026', folder: 'Sprint Assets', pinned: true },
    { id: 2, name: 'api-gateway-v2.js', size: '48 KB', type: 'code', uploadedBy: 'Alex M. (You)', date: 'July 8, 2026', folder: 'API Documentation', pinned: true },
    { id: 3, name: 'user-journey-flow.pdf', size: '1.2 MB', type: 'text', uploadedBy: 'Sarah J.', date: 'July 7, 2026', folder: 'Figma Specifications', pinned: false },
    { id: 4, name: 'database-schema.sql', size: '18 KB', type: 'code', uploadedBy: 'David L.', date: 'July 6, 2026', folder: 'API Documentation', pinned: false },
    { id: 5, name: 'huddle-recording-02.mp4', size: '42.6 MB', type: 'text', uploadedBy: 'System Bot', date: 'July 5, 2026', folder: 'Sprint Assets', pinned: false },
  ]);

  // Handle Drag/Upload simulation
  const triggerMockUpload = (fileName = 'new-api-routes.js', fileSize = '120 KB', fileType = 'code') => {
    if (isUploading) return;
    setUploadFileName(fileName);
    setUploadFileSize(fileSize);
    setUploadProgress(0);
    setIsUploading(true);
  };

  useEffect(() => {
    let timer;
    if (isUploading) {
      timer = setInterval(() => {
        setUploadProgress((prev) => {
          if (prev >= 100) {
            clearInterval(timer);
            // Insert mock uploaded file
            const newFile = {
              id: Date.now(),
              name: uploadFileName,
              size: uploadFileSize,
              type: uploadFileName.endsWith('.png') ? 'image' : uploadFileName.endsWith('.js') ? 'code' : 'text',
              uploadedBy: 'Alex M. (You)',
              date: 'Today',
              folder: activeFolderFilter || 'Sprint Assets',
              pinned: false,
            };
            setFiles((prevFiles) => [newFile, ...prevFiles]);
            setIsUploading(false);
            return 100;
          }
          return prev + 25; // 25% increments
        });
      }, 300);
    }
    return () => clearInterval(timer);
  }, [isUploading, uploadFileName, uploadFileSize]);

  // Handle actions
  const handleDeleteFile = (id) => {
    setFiles(files.filter(f => f.id !== id));
  };

  const handleTogglePin = (id) => {
    setFiles(files.map(f => f.id === id ? { ...f, pinned: !f.pinned } : f));
  };

  const getFileIcon = (type) => {
    switch (type) {
      case 'code':
        return <FileCode className="h-5 w-5 text-brand-500 shrink-0" />;
      case 'image':
        return <ImageIcon className="h-5 w-5 text-success-500 shrink-0" />;
      case 'text':
      default:
        return <FileText className="h-5 w-5 text-info-500 shrink-0" />;
    }
  };

  // Filter logic
  const filteredFiles = files.filter(f => {
    const matchesSearch = f.name.toLowerCase().includes(searchQuery.toLowerCase());
    
    // Category mapping
    let matchesCategory = true;
    if (activeCategory === 'Images') matchesCategory = f.type === 'image';
    if (activeCategory === 'Code') matchesCategory = f.type === 'code';
    if (activeCategory === 'Docs') matchesCategory = f.type === 'text';

    // Folder navigation filter
    let matchesFolder = true;
    if (activeFolderFilter) matchesFolder = f.folder === activeFolderFilter;

    return matchesSearch && matchesCategory && matchesFolder;
  });

  return (
    <div className="space-y-6 text-left max-w-7xl mx-auto select-none">
      
      {/* 1. Header & Actions bar */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="space-y-1">
          <h1 className="text-xl font-bold tracking-tight text-neutral-900 dark:text-white">Workspace Drive</h1>
          <p className="text-xs text-neutral-450">Manage development schematics, wireframes, and meeting recordings.</p>
        </div>
        
        <div className="flex gap-2">
          {activeFolderFilter && (
            <Button 
              variant="secondary" 
              size="sm" 
              className="text-xs font-semibold px-3.5 py-1"
              onClick={() => setActiveFolderFilter(null)}
            >
              <span>Back to All Files</span>
            </Button>
          )}
          <Button 
            variant="primary" 
            size="sm" 
            className="text-xs font-semibold px-4 py-1.5"
            onClick={() => triggerMockUpload()}
          >
            <FolderPlus className="h-4 w-4 shrink-0" />
            <span>Upload File</span>
          </Button>
        </div>
      </div>

      {/* Grid workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Left main directory grid (8 columns) */}
        <div className="lg:col-span-8 space-y-6">
          
          {/* Folders grid */}
          {!activeFolderFilter && (
            <div className="space-y-3.5">
              <h3 className="text-xs font-bold text-neutral-450 uppercase tracking-wider">Workspace Folders</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {folders.map((folder, idx) => (
                  <Card 
                    key={idx} 
                    variant="interactive" 
                    onClick={() => setActiveFolderFilter(folder.name)}
                    className="p-4 flex items-center justify-between border border-neutral-200/60 dark:border-neutral-900 cursor-pointer"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span className={`h-8 w-8 rounded-lg flex items-center justify-center shrink-0 ${folder.color}`}>
                        <Folder className="h-4.5 w-4.5" />
                      </span>
                      <div className="min-w-0">
                        <span className="block text-xs font-bold text-neutral-850 dark:text-neutral-100 truncate leading-tight">
                          {folder.name}
                        </span>
                        <span className="block text-[10px] text-neutral-400 mt-0.5 select-none">
                          {folder.count} documents
                        </span>
                      </div>
                    </div>
                    <ChevronDown className="h-4 w-4 text-neutral-300 dark:text-neutral-700 shrink-0 rotate-270" />
                  </Card>
                ))}
              </div>
            </div>
          )}

          {/* Files Search Filters Toolbar */}
          <div className="flex flex-col sm:flex-row gap-3 items-stretch justify-between bg-white dark:bg-neutral-900 border border-neutral-200/50 dark:border-neutral-850/70 p-3.5 rounded-lg">
            {/* Search */}
            <div className="relative flex-1">
              <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-neutral-400">
                <Search className="h-4 w-4" />
              </span>
              <input
                type="text"
                placeholder="Search drive files..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="input-default text-xs py-1.5 pl-9 bg-neutral-50 dark:bg-neutral-950 border-neutral-200/80 dark:border-neutral-900/60"
              />
            </div>
            
            {/* Category Select Filters */}
            <div className="flex gap-1 overflow-x-auto select-none no-scrollbar">
              {['All', 'Images', 'Code', 'Docs'].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-3 py-1 rounded text-xs font-bold border transition-colors shrink-0 ${
                    activeCategory === cat
                      ? 'bg-brand-500/15 border-brand-500/30 text-brand-500'
                      : 'border-transparent text-neutral-450 hover:text-white hover:bg-neutral-800'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* File Card Grid Display */}
          <div className="space-y-4">
            <div className="flex justify-between items-center select-none">
              <h3 className="text-xs font-bold text-neutral-455 uppercase tracking-wider">
                {activeFolderFilter ? `Documents in ${activeFolderFilter}` : 'All Files'}
              </h3>
              <span className="text-[10px] text-neutral-400 font-semibold bg-neutral-100 dark:bg-neutral-900 px-2 py-0.5 rounded">
                {filteredFiles.length} items
              </span>
            </div>

            {/* Empty state check */}
            {filteredFiles.length === 0 ? (
              <EmptyState 
                title="No documents found"
                description={searchQuery ? 'Try adjusting your search filters to find specific files.' : 'Drop development layouts or API specifications to get started.'}
                actionText="Reset Filters"
                onActionClick={() => {
                  setSearchQuery('');
                  setActiveCategory('All');
                  setActiveFolderFilter(null);
                }}
                className="py-12 border border-dashed border-neutral-200 dark:border-neutral-850 rounded-xl bg-white dark:bg-neutral-950/20"
              />
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {filteredFiles.map((file) => (
                  <Card key={file.id} variant="default" className="border border-neutral-200/60 dark:border-neutral-900 hover:border-neutral-300 dark:hover:border-neutral-850 transition-colors p-4 flex flex-col justify-between h-[150px]">
                    
                    {/* Header */}
                    <div className="flex items-start justify-between min-w-0">
                      <div className="flex items-center gap-3 min-w-0">
                        <span className="h-9 w-9 bg-neutral-50 dark:bg-neutral-950 border border-neutral-100 dark:border-neutral-900 rounded-lg flex items-center justify-center shrink-0">
                          {getFileIcon(file.type)}
                        </span>
                        <div className="min-w-0 space-y-0.5">
                          <span className="block text-xs font-bold text-neutral-850 dark:text-neutral-100 truncate leading-tight">
                            {file.name}
                          </span>
                          <span className="block text-[10px] text-neutral-400 font-mono select-none">
                            {file.size}
                          </span>
                        </div>
                      </div>
                      
                      {/* Action buttons */}
                      <div className="flex gap-0.5 shrink-0 select-none">
                        <IconButton 
                          icon={Pin} 
                          variant="ghost" 
                          size="sm" 
                          className={file.pinned ? 'text-brand-500' : 'text-neutral-400'} 
                          onClick={() => handleTogglePin(file.id)}
                          aria-label="Pin File"
                        />
                        <IconButton 
                          icon={Trash2} 
                          variant="ghost" 
                          size="sm" 
                          className="text-neutral-400 hover:text-error-500" 
                          onClick={() => handleDeleteFile(file.id)}
                          aria-label="Delete File"
                        />
                      </div>
                    </div>

                    {/* Preview details */}
                    <div className="text-[10px] text-neutral-450 select-none bg-neutral-50/50 dark:bg-neutral-955/40 p-2 rounded flex items-center justify-between border border-neutral-100/50 dark:border-neutral-900/60 leading-none mt-2">
                      <div className="flex items-center gap-1.5">
                        <span className="text-neutral-400">Uploaded by:</span>
                        <span className="font-semibold text-neutral-700 dark:text-neutral-300">{file.uploadedBy}</span>
                      </div>
                      <span className="text-neutral-400 font-mono text-[9px]">{file.date}</span>
                    </div>

                    {/* Bottom action bar */}
                    <div className="flex gap-2 pt-2 border-t border-neutral-100 dark:border-neutral-900 select-none mt-2 shrink-0">
                      <Button variant="secondary" size="xs" className="flex-1 text-[10px] py-1">
                        <Download className="h-3 w-3 shrink-0" />
                        <span>Download</span>
                      </Button>
                      <Button variant="secondary" size="xs" className="flex-1 text-[10px] py-1">
                        <Share2 className="h-3 w-3 shrink-0" />
                        <span>Share</span>
                      </Button>
                    </div>

                  </Card>
                ))}
              </div>
            )}
          </div>

        </div>

        {/* Right side drawer panel (4 columns) */}
        <div className="lg:col-span-4 space-y-6">
          
          {/* Drag & Drop Upload Block */}
          <div 
            onClick={() => triggerMockUpload('design-specification-v3.png', '3.1 MB', 'image')}
            className="border-2 border-dashed border-neutral-200/90 dark:border-neutral-850 hover:border-neutral-300 dark:hover:border-neutral-700 bg-white/50 dark:bg-neutral-900/20 hover:bg-white dark:hover:bg-neutral-900/35 transition-all rounded-xl p-8 flex flex-col items-center justify-center text-center cursor-pointer select-none gap-4 shadow-sm"
          >
            <div className="h-11 w-11 rounded-full bg-brand-50 text-brand-600 dark:bg-brand-950/20 dark:text-brand-400 flex items-center justify-center shrink-0">
              <Upload className="h-5.5 w-5.5" />
            </div>
            
            <div className="space-y-1">
              <span className="block text-xs font-bold text-neutral-850 dark:text-neutral-200">Drag files here to upload</span>
              <span className="block text-[10px] text-neutral-450 leading-relaxed">Supports scripts, specifications, images, and recordings up to 50MB.</span>
            </div>

            <Button variant="secondary" size="sm" className="text-xs font-semibold px-4">
              Choose File
            </Button>
          </div>

          {/* Upload progress mockup */}
          <AnimatePresence>
            {isUploading && (
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                className="bg-white dark:bg-neutral-900 border border-neutral-200/60 dark:border-neutral-850 p-4 rounded-xl shadow-md space-y-3 text-left select-none"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0 flex items-center gap-2">
                    <Loader2 className="h-4 w-4 text-brand-500 animate-spin shrink-0" />
                    <div className="min-w-0">
                      <span className="block text-xs font-bold text-neutral-900 dark:text-white truncate leading-tight">
                        {uploadFileName}
                      </span>
                      <span className="block text-[9px] text-neutral-400 font-mono mt-0.5">
                        {uploadFileSize}
                      </span>
                    </div>
                  </div>
                  <span className="text-[10px] font-bold text-brand-500 font-mono">{uploadProgress}%</span>
                </div>
                
                {/* Progress bar line */}
                <div className="w-full h-1.5 bg-neutral-100 dark:bg-neutral-950 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-brand-500 rounded-full transition-all duration-300"
                    style={{ width: `${uploadProgress}%` }}
                  />
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Sparkles / Storage panel */}
          <Card variant="default" className="p-5 space-y-3.5 border border-neutral-200/60 dark:border-neutral-900">
            <div className="flex items-center gap-2 text-xs font-bold text-neutral-900 dark:text-white leading-none select-none">
              <Sparkles className="h-4.5 w-4.5 text-brand-500 shrink-0" />
              <span>Workspace Drive Space</span>
            </div>
            
            <div className="space-y-1.5 select-none">
              <div className="flex justify-between text-[10px] text-neutral-400 font-mono">
                <span>Used storage space</span>
                <span>50.6 MB / 5.0 GB</span>
              </div>
              <div className="w-full h-1.5 bg-neutral-100 dark:bg-neutral-950 rounded-full overflow-hidden">
                <div className="h-full bg-brand-500 rounded-full w-[1.5%]" />
              </div>
            </div>

            <p className="text-[10px] text-neutral-450 leading-relaxed select-none">You are currently using 1% of your unified team huddle drive storage limits.</p>
          </Card>

        </div>

      </div>

    </div>
  );
};

export default FilesPage;
