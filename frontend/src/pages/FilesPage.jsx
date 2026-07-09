import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Folder, FileCode, FileText, Image as ImageIcon, Search, ChevronDown, 
  Upload, Download, Share2, Trash2, ArrowUpRight, FolderPlus, Pin,
  FileSpreadsheet, Loader2, Sparkles, FolderOpen, Grid, List, Check, AlertCircle, X
} from 'lucide-react';
import Card from '../components/Card';
import Avatar from '../components/Avatar';
import Button from '../components/Button';
import IconButton from '../components/IconButton';
import EmptyState from '../components/EmptyState';
import { useAuth } from '../context/AuthContext';
import api from '../utils/api';

/**
 * ConnectHub File Sharing Module
 */
const FilesPage = () => {
  const { user: localUser } = useAuth();
  const fileInputRef = useRef();

  // Search and Filters
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All'); // 'All' | 'Images' | 'Code' | 'Docs'
  const [activeFolderFilter, setActiveFolderFilter] = useState(null); // folder name
  const [viewMode, setViewMode] = useState('grid'); // 'grid' | 'list'

  // Upload Progress states
  const [isUploading, setIsUploading] = useState(false);
  const [uploadFileName, setUploadFileName] = useState('');
  const [uploadFileSize, setUploadFileSize] = useState('');

  // Dropzone drag state
  const [isDragging, setIsDragging] = useState(false);

  // Dynamic files state fetched from backend
  const [files, setFiles] = useState([]);

  // Mock folder statistics
  const folders = [
    { name: 'Figma Specifications', count: 12, color: 'text-brand-500 bg-brand-50 dark:bg-brand-950/20' },
    { name: 'API Documentation', count: 6, color: 'text-info-500 bg-info-50 dark:bg-info-950/20' },
    { name: 'Sprint Assets', count: 24, color: 'text-success-500 bg-success-50 dark:bg-success-950/20' },
  ];

  // Retrieve files list from backend
  const fetchWorkspaceFiles = async () => {
    try {
      const response = await api.get('/files');
      if (response.data?.status === 'success') {
        setFiles(response.data.files || []);
      }
    } catch (err) {
      console.error('Failed to load drive files:', err);
    }
  };

  useEffect(() => {
    fetchWorkspaceFiles();
  }, []);

  // Handle uploading real file through multipart forms
  const handleFileUpload = async (file) => {
    if (!file) return;
    setUploadFileName(file.name);
    setUploadFileSize(`${(file.size / 1024).toFixed(1)} KB`);
    setIsUploading(true);

    const formData = new FormData();
    formData.append('file', file);
    formData.append('folder', activeFolderFilter || 'Sprint Assets');

    try {
      const response = await api.post('/files/upload', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });

      if (response.data?.status === 'success') {
        fetchWorkspaceFiles();
      }
    } catch (err) {
      console.error('File upload failed:', err);
      alert(err.response?.data?.message || 'File upload failed. Ensure the server is online.');
    } finally {
      setIsUploading(false);
    }
  };

  const triggerUploadClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e) => {
    if (e.target.files?.length > 0) {
      handleFileUpload(e.target.files[0]);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files?.length > 0) {
      handleFileUpload(e.dataTransfer.files[0]);
    }
  };

  // Handle file deletion
  const handleDeleteFile = async (id) => {
    if (!window.confirm('Are you sure you want to permanently delete this file?')) return;

    try {
      const response = await api.delete(`/files/${id}`);
      if (response.data?.status === 'success') {
        setFiles(files.filter((f) => f._id !== id));
      }
    } catch (err) {
      console.error('Failed to delete file:', err);
      alert(err.response?.data?.message || 'Deletion failed: access unauthorized.');
    }
  };

  const handleTogglePin = (id) => {
    setFiles(files.map(f => f._id === id ? { ...f, pinned: !f.pinned } : f));
  };

  const getFileIcon = (type) => {
    switch (type) {
      case 'code':
        return <FileCode className="h-5 w-5 text-brand-500 shrink-0" />;
      case 'image':
        return <ImageIcon className="h-5 w-5 text-success-500 shrink-0" />;
      case 'text':
      default:
        return <FileText className="h-5 w-5 text-neutral-450 shrink-0" />;
    }
  };

  // Map category selectors
  const matchesCategory = (file) => {
    if (activeCategory === 'All') return true;
    return file.fileType === activeCategory.toLowerCase();
  };

  // Map searches
  const filteredFiles = files.filter((f) => {
    const matchesSearch = f.originalName.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFolder = activeFolderFilter ? f.folder === activeFolderFilter : true;
    return matchesSearch && matchesFolder && matchesCategory(f);
  });

  const pinnedFiles = filteredFiles.filter(f => f.pinned);
  const unpinnedFiles = filteredFiles.filter(f => !f.pinned);

  return (
    <div className="space-y-6">
      
      {/* Hidden file input */}
      <input 
        type="file" 
        ref={fileInputRef} 
        onChange={handleFileChange} 
        className="hidden" 
      />

      {/* Header bar section */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 select-none">
        <div className="text-left">
          <h1 className="text-xl font-bold text-neutral-900 dark:text-white tracking-tight">Workspace Drive</h1>
          <p className="text-xs text-neutral-450 mt-0.5">Share blueprints, dynamic code modules and huddle specifications.</p>
        </div>

        <Button onClick={triggerUploadClick} variant="primary" className="text-xs font-semibold flex items-center gap-1.5 py-2">
          <Upload className="h-4 w-4 shrink-0" />
          <span>Upload File</span>
        </Button>
      </div>

      {/* Main Grid content split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Left Drive Panel (8 columns) */}
        <div className="lg:col-span-8 space-y-6">
          
          {/* Folders widgets row */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {folders.map((fold, idx) => {
              const isSelected = activeFolderFilter === fold.name;
              return (
                <Card 
                  key={idx} 
                  variant="default" 
                  onClick={() => setActiveFolderFilter(isSelected ? null : fold.name)}
                  className={`border cursor-pointer transition-all hover:-translate-y-0.5 select-none text-left p-4 ${
                    isSelected ? 'border-brand-500 bg-brand-500/5' : 'border-neutral-200/60 dark:border-neutral-900'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className={`p-2 rounded-lg shrink-0 ${fold.color}`}>
                      <Folder className="h-5 w-5" />
                    </span>
                    {isSelected && (
                      <span className="badge badge-brand text-[8px] flex items-center gap-0.5"><Check className="h-2.5 w-2.5" /> Filtered</span>
                    )}
                  </div>
                  <h3 className="text-xs font-bold text-neutral-850 dark:text-neutral-200 mt-3 truncate">{fold.name}</h3>
                  <span className="block text-[10px] text-neutral-455 mt-1">Shared items</span>
                </Card>
              );
            })}
          </div>

          {/* Drive filtering options toolbar */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3.5 select-none">
            
            {/* Category tabs selector */}
            <div className="flex gap-1 bg-neutral-100 dark:bg-neutral-900 p-0.5 rounded-lg shrink-0 overflow-x-auto no-scrollbar max-w-full">
              {['All', 'Images', 'Code', 'Docs'].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-3 py-1 rounded-md text-xs font-semibold transition-colors shrink-0 ${
                    activeCategory === cat
                      ? 'bg-white dark:bg-neutral-800 text-brand-500 shadow-sm'
                      : 'text-neutral-500 hover:text-neutral-950 dark:text-neutral-400 dark:hover:text-neutral-100'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Searches and display triggers */}
            <div className="flex items-center gap-2.5 w-full sm:w-auto">
              <div className="relative flex-1 sm:w-60">
                <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-neutral-500">
                  <Search className="h-4 w-4" />
                </span>
                <input
                  type="text"
                  placeholder="Search file names..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="input-default text-xs pl-9 pr-3 py-1.5 bg-white border-neutral-200"
                />
              </div>

              <div className="flex items-center border border-neutral-200/60 dark:border-neutral-900 rounded-lg p-0.5 bg-neutral-100/60 dark:bg-neutral-900/60 shrink-0">
                <IconButton 
                  icon={Grid} 
                  variant={viewMode === 'grid' ? 'secondary' : 'ghost'} 
                  size="sm" 
                  onClick={() => setViewMode('grid')}
                  aria-label="Grid View"
                />
                <IconButton 
                  icon={List} 
                  variant={viewMode === 'list' ? 'secondary' : 'ghost'} 
                  size="sm" 
                  onClick={() => setViewMode('list')}
                  aria-label="List View"
                />
              </div>
            </div>

          </div>

          {/* Drive file elements grid/list */}
          {filteredFiles.length === 0 ? (
            <EmptyState 
              icon={FolderOpen}
              title="No files discovered"
              desc="This folder workspace matches zero shared records. Try changing categories or upload a fresh code specification sheet."
              actionLabel="Upload File"
              onAction={triggerUploadClick}
            />
          ) : (
            <div className="space-y-6">
              
              {/* Render pinned files */}
              {pinnedFiles.length > 0 && (
                <div className="space-y-2.5 text-left">
                  <span className="text-[10px] font-bold text-neutral-455 uppercase tracking-widest block select-none">Pinned ({pinnedFiles.length})</span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {pinnedFiles.map((file) => (
                      <Card key={file._id} variant="default" className="border border-neutral-200/60 dark:border-neutral-900 p-4 relative group flex flex-col justify-between h-36">
                        <div className="flex items-start justify-between">
                          <span className="p-2.5 bg-neutral-50 dark:bg-neutral-900 border border-neutral-100 dark:border-neutral-850 rounded-lg">
                            {getFileIcon(file.fileType)}
                          </span>
                          
                          <div className="flex gap-1 opacity-100 sm:opacity-0 group-hover:opacity-100 transition-opacity">
                            <IconButton 
                              icon={Pin} 
                              size="xs" 
                              variant="secondary" 
                              onClick={() => handleTogglePin(file._id)}
                              className="text-brand-500 bg-brand-50 dark:bg-brand-950/30"
                              aria-label="Unpin File"
                            />
                            <a 
                              href={file.cloudinaryUrl.startsWith('/uploads/') ? `http://localhost:5000${file.cloudinaryUrl}` : file.cloudinaryUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="p-1 rounded bg-neutral-100 hover:bg-neutral-200 text-neutral-600 dark:bg-neutral-800 dark:text-neutral-300 transition-colors"
                            >
                              <Download className="h-3.5 w-3.5" />
                            </a>
                            <IconButton 
                              icon={Trash2} 
                              size="xs" 
                              variant="ghost" 
                              className="text-error-500 hover:bg-error-50 dark:hover:bg-error-950/20"
                              onClick={() => handleDeleteFile(file._id)}
                              aria-label="Delete File"
                            />
                          </div>
                        </div>

                        <div>
                          <h4 className="text-xs font-bold text-neutral-850 dark:text-neutral-100 truncate w-full pr-6">{file.originalName}</h4>
                          <div className="flex items-center justify-between text-[10px] text-neutral-455 mt-2">
                            <span>{file.fileSize}</span>
                            <span>{new Date(file.createdAt).toLocaleDateString()}</span>
                          </div>
                        </div>
                      </Card>
                    ))}
                  </div>
                </div>
              )}

              {/* Render unpinned files list */}
              <div className="space-y-2.5 text-left">
                <span className="text-[10px] font-bold text-neutral-455 uppercase tracking-widest block select-none">Files ({unpinnedFiles.length})</span>
                
                {viewMode === 'grid' ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {unpinnedFiles.map((file) => (
                      <Card key={file._id} variant="default" className="border border-neutral-200/60 dark:border-neutral-900 p-4 relative group flex flex-col justify-between h-36">
                        <div className="flex items-start justify-between">
                          <span className="p-2.5 bg-neutral-50 dark:bg-neutral-900 border border-neutral-100 dark:border-neutral-850 rounded-lg">
                            {getFileIcon(file.fileType)}
                          </span>
                          
                          <div className="flex gap-1 opacity-100 sm:opacity-0 group-hover:opacity-100 transition-opacity">
                            <IconButton 
                              icon={Pin} 
                              size="xs" 
                              variant="ghost" 
                              onClick={() => handleTogglePin(file._id)}
                              className="text-neutral-400 hover:text-neutral-700"
                              aria-label="Pin File"
                            />
                            <a 
                              href={file.cloudinaryUrl.startsWith('/uploads/') ? `http://localhost:5000${file.cloudinaryUrl}` : file.cloudinaryUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="p-1 rounded bg-neutral-100 hover:bg-neutral-200 text-neutral-600 dark:bg-neutral-800 dark:text-neutral-300 transition-colors"
                            >
                              <Download className="h-3.5 w-3.5" />
                            </a>
                            <IconButton 
                              icon={Trash2} 
                              size="xs" 
                              variant="ghost" 
                              className="text-error-500 hover:bg-error-50 dark:hover:bg-error-950/20"
                              onClick={() => handleDeleteFile(file._id)}
                              aria-label="Delete File"
                            />
                          </div>
                        </div>

                        <div>
                          <h4 className="text-xs font-bold text-neutral-850 dark:text-neutral-100 truncate w-full pr-6">{file.originalName}</h4>
                          <div className="flex items-center justify-between text-[10px] text-neutral-455 mt-2">
                            <span>{file.fileSize}</span>
                            <span>{new Date(file.createdAt).toLocaleDateString()}</span>
                          </div>
                        </div>
                      </Card>
                    ))}
                  </div>
                ) : (
                  <Card variant="default" className="border border-neutral-200/60 dark:border-neutral-900 overflow-hidden divide-y divide-neutral-100 dark:divide-neutral-900">
                    {unpinnedFiles.map((file) => (
                      <div key={file._id} className="p-3 flex items-center justify-between gap-4 hover:bg-neutral-50/50 dark:hover:bg-neutral-900/10">
                        <div className="flex items-center gap-2.5 min-w-0">
                          <span className="p-1.5 bg-neutral-50 dark:bg-neutral-900 rounded shrink-0">
                            {getFileIcon(file.fileType)}
                          </span>
                          <span className="text-xs font-bold text-neutral-850 dark:text-neutral-200 truncate max-w-[200px]">{file.originalName}</span>
                        </div>

                        <div className="flex items-center gap-4 text-[10px] text-neutral-455 shrink-0">
                          <span className="hidden sm:inline font-mono">{file.fileSize}</span>
                          <span>{new Date(file.createdAt).toLocaleDateString()}</span>
                          <div className="flex gap-0.5 shrink-0">
                            <IconButton 
                              icon={Pin} 
                              size="xs" 
                              variant="ghost" 
                              onClick={() => handleTogglePin(file._id)}
                              aria-label="Pin File"
                            />
                            <a 
                              href={file.cloudinaryUrl.startsWith('/uploads/') ? `http://localhost:5000${file.cloudinaryUrl}` : file.cloudinaryUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="p-1 rounded bg-neutral-100 hover:bg-neutral-200 text-neutral-600 dark:bg-neutral-800 dark:text-neutral-300 transition-colors"
                            >
                              <Download className="h-3.5 w-3.5" />
                            </a>
                            <IconButton 
                              icon={Trash2} 
                              size="xs" 
                              variant="ghost" 
                              className="text-error-500 hover:bg-error-50 dark:hover:bg-error-950/20"
                              onClick={() => handleDeleteFile(file._id)}
                              aria-label="Delete File"
                            />
                          </div>
                        </div>
                      </div>
                    ))}
                  </Card>
                )}

              </div>

            </div>
          )}

        </div>

        {/* Right side widgets (4 columns) */}
        <div className="lg:col-span-4 space-y-6">
          
          {/* Storage Capacity card */}
          <Card variant="default" className="border border-neutral-200/60 dark:border-neutral-900 p-5 space-y-4 text-left">
            <div className="flex justify-between items-baseline select-none">
              <span className="text-xs font-bold text-neutral-850 dark:text-neutral-100">Storage Usage</span>
              <span className="text-[10px] text-neutral-450 font-mono">Real-time drive log active</span>
            </div>
            
            {/* Linear storage progress indicator */}
            <div className="space-y-2 select-none">
              <div className="h-2 w-full rounded-full bg-neutral-100 dark:bg-neutral-900 overflow-hidden">
                <div className="h-full bg-brand-500 rounded-full animate-pulse" style={{ width: '15%' }} />
              </div>
              <p className="text-[10px] text-neutral-455 leading-relaxed">
                ConnectHub dynamically relays assets through Cloudinary nodes or local upload folder drives.
              </p>
            </div>
          </Card>

          {/* Upload Progress Loader widget */}
          <AnimatePresence>
            {isUploading && (
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
              >
                <Card variant="default" className="border border-neutral-200/60 dark:border-neutral-900 p-4 space-y-3.5 text-left bg-neutral-50/50 dark:bg-neutral-900/40">
                  <div className="flex justify-between items-center select-none leading-none">
                    <div className="flex items-center gap-1.5">
                      <Loader2 className="h-4 w-4 text-brand-500 animate-spin" />
                      <span className="text-xs font-bold text-neutral-900 dark:text-white">Uploading specification...</span>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <span className="block text-[11px] font-bold text-neutral-850 dark:text-neutral-200 truncate">{uploadFileName}</span>
                    <span className="block text-[9px] text-neutral-400 font-mono">{uploadFileSize}</span>
                  </div>
                </Card>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Simulated Drag & Drop area box */}
          <div 
            onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
            onDragLeave={() => setIsDragging(false)}
            onDrop={handleDrop}
            className={`border-2 border-dashed rounded-xl p-8 flex flex-col items-center justify-center text-center cursor-pointer transition-all select-none gap-3.5 ${
              isDragging
                ? 'border-brand-500 bg-brand-500/5'
                : 'border-neutral-200 dark:border-neutral-850 bg-white/40 dark:bg-neutral-955/20 hover:bg-white dark:hover:bg-neutral-950/20'
            }`}
            onClick={triggerUploadClick}
          >
            <span className={`h-11 w-11 rounded-full flex items-center justify-center border shrink-0 ${
              isDragging
                ? 'bg-brand-500 text-white border-brand-600'
                : 'bg-neutral-50 dark:bg-neutral-900 text-neutral-400 border-neutral-200 dark:border-neutral-800'
            }`}>
              <Upload className="h-5.5 w-5.5" />
            </span>

            <div className="space-y-1">
              <span className="block text-xs font-bold text-neutral-900 dark:text-white">Drag specs here to share</span>
              <p className="text-[10px] text-neutral-450 leading-relaxed max-w-[180px] mx-auto">
                Supports code scripts, mock blueprints, and spreadsheets up to 100MB.
              </p>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
};

export default FilesPage;
