import React from 'react';
import { Video, Users, ArrowRight } from 'lucide-react';
import Card from './Card';
import Button from './Button';

/**
 * Reusable MeetingCard displaying details for active huddles or scheduled calls
 */
const MeetingCard = ({
  title,
  roomId,
  participants = [],
  isLive = false,
  onJoin,
  className = '',
}) => {
  return (
    <Card variant="interactive" className={`flex flex-col justify-between p-5 gap-5 ${className}`}>
      
      {/* Header */}
      <div className="flex items-start justify-between">
        <div className="space-y-1">
          <h3 className="text-sm font-bold text-neutral-900 dark:text-white leading-tight">
            {title}
          </h3>
          <span className="text-[10px] text-neutral-400 font-mono">ID: {roomId}</span>
        </div>
        
        {isLive ? (
          <span className="badge badge-brand animate-pulse text-[9px] font-semibold">Live</span>
        ) : (
          <span className="badge badge-neutral text-[9px] font-semibold">Scheduled</span>
        )}
      </div>

      {/* Body: Participant avatars count */}
      <div className="flex items-center gap-4 text-neutral-450 text-[11px] font-medium select-none">
        <div className="flex items-center gap-1.5">
          <Users className="h-4 w-4 shrink-0 text-neutral-400" />
          <span>
            {participants.length} {participants.length === 1 ? 'member' : 'members'}
          </span>
        </div>
        
        {/* Avatars Stack */}
        <div className="flex -space-x-1.5 overflow-hidden">
          {participants.slice(0, 3).map((p, idx) => (
            <div key={idx} className="avatar avatar-xs border border-white dark:border-neutral-900 shrink-0">
              <span className="avatar-fallback text-[8px] bg-brand-50 text-brand-900 dark:bg-brand-950/40 dark:text-brand-350">{p.initials}</span>
            </div>
          ))}
          {participants.length > 3 && (
            <div className="avatar avatar-xs bg-neutral-100 border border-white dark:border-neutral-900 shrink-0">
              <span className="avatar-fallback text-[8px] text-neutral-500 font-bold">+{participants.length - 3}</span>
            </div>
          )}
        </div>
      </div>

      {/* Footer CTA */}
      <Button 
        onClick={onJoin}
        variant={isLive ? 'primary' : 'secondary'}
        size="sm"
        className="w-full text-xs font-semibold"
      >
        <span>{isLive ? 'Join Meeting' : 'Open Room'}</span>
        <ArrowRight className="h-3.5 w-3.5" />
      </Button>

    </Card>
  );
};

export default MeetingCard;
