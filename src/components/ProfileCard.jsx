import React from 'react';
import { Mail, Shield } from 'lucide-react';
import Card from './Card';
import Avatar from './Avatar';

/**
 * Reusable ProfileCard component
 */
const ProfileCard = ({
  name,
  role,
  email,
  avatarSrc,
  status = 'offline', // 'online' | 'busy' | 'away' | 'offline'
  className = '',
}) => {
  return (
    <Card variant="default" className={`p-5 flex flex-col items-center text-center gap-4 ${className}`}>
      
      {/* User Avatar with status dot */}
      <Avatar 
        src={avatarSrc} 
        name={name} 
        size="xl" 
        status={status} 
        className="shadow-sm border border-neutral-100 dark:border-neutral-800"
      />

      <div className="space-y-0.5">
        <h3 className="text-sm font-bold text-neutral-900 dark:text-white leading-tight">
          {name}
        </h3>
        <span className="text-[10px] font-semibold text-neutral-400 dark:text-neutral-500 uppercase tracking-widest block">
          {role}
        </span>
      </div>

      <div className="w-full h-px bg-neutral-100 dark:bg-neutral-800/40 my-1 select-none" />

      {/* Info Rows */}
      <div className="w-full space-y-2.5 text-xs text-neutral-600 dark:text-neutral-350 select-none">
        {email && (
          <div className="flex items-center gap-2 justify-center">
            <Mail className="h-4 w-4 text-neutral-400 shrink-0" />
            <span className="truncate max-w-[200px]">{email}</span>
          </div>
        )}
      </div>

    </Card>
  );
};

export default ProfileCard;
