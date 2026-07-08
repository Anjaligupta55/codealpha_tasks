import React from 'react';
import { FileCode, FileText, Image, Download, Share2, MoreVertical } from 'lucide-react';
import Card from './Card';
import IconButton from './IconButton';

/**
 * Reusable FileCard displaying details of documents shared in huddles or chats
 */
const FileCard = ({
  name,
  size,
  type = 'code', // 'code' | 'text' | 'image' | 'generic'
  onDownload,
  onShare,
  className = '',
}) => {
  const getIcon = () => {
    switch (type) {
      case 'code':
        return <FileCode className="h-5 w-5 text-brand-500 shrink-0" />;
      case 'text':
        return <FileText className="h-5 w-5 text-info-500 shrink-0" />;
      case 'image':
        return <Image className="h-5 w-5 text-success-500 shrink-0" />;
      default:
        return <FileText className="h-5 w-5 text-neutral-400 shrink-0" />;
    }
  };

  return (
    <Card variant="default" className={`p-4 flex items-center justify-between gap-4 text-left ${className}`}>
      
      {/* File Details */}
      <div className="flex items-center gap-3 min-w-0">
        <div className="h-9 w-9 rounded-lg bg-neutral-50 dark:bg-neutral-900 border border-neutral-100 dark:border-neutral-800 flex items-center justify-center shrink-0 select-none">
          {getIcon()}
        </div>
        <div className="min-w-0 space-y-0.5">
          <span className="block text-xs font-bold text-neutral-900 dark:text-white truncate leading-tight">
            {name}
          </span>
          <span className="block text-[10px] text-neutral-400 font-mono select-none">
            {size}
          </span>
        </div>
      </div>

      {/* File Action Controls */}
      <div className="flex items-center gap-1 shrink-0 select-none">
        {onDownload && (
          <IconButton 
            icon={Download} 
            variant="ghost" 
            size="sm" 
            onClick={onDownload} 
            aria-label="Download File"
          />
        )}
        {onShare && (
          <IconButton 
            icon={Share2} 
            variant="ghost" 
            size="sm" 
            onClick={onShare} 
            aria-label="Share File"
          />
        )}
      </div>

    </Card>
  );
};

export default FileCard;
