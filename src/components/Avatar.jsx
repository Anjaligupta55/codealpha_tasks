import React from 'react';

/**
 * Reusable Avatar component supporting sizes, fallbacks, and status indicators
 */
const Avatar = ({
  src,
  name,
  size = 'md', // 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl'
  status, // 'online' | 'offline' | 'busy' | 'away'
  rounded = 'full', // 'full' | 'md'
  className = '',
}) => {
  const sizeClasses = {
    xs: 'avatar-xs',
    sm: 'avatar-sm',
    md: 'avatar-md',
    lg: 'avatar-lg',
    xl: 'avatar-xl',
    '2xl': 'avatar-2xl',
  };

  const statusClasses = {
    online: 'status-online',
    offline: 'status-offline',
    busy: 'status-busy',
    away: 'status-away',
  };

  const roundedClasses = {
    full: 'rounded-full',
    md: 'avatar-rounded',
  };

  const initials = name
    ? name
        .split(' ')
        .map((n) => n[0])
        .join('')
        .slice(0, 2)
        .toUpperCase()
    : 'U';

  return (
    <div className={`avatar ${sizeClasses[size] || 'avatar-md'} ${roundedClasses[rounded] || 'rounded-full'} ${className}`}>
      {src ? (
        <img src={src} alt={name || 'Avatar'} className="avatar-img" />
      ) : (
        <span className="avatar-fallback font-bold select-none">{initials}</span>
      )}
      
      {status && (
        <span className={`avatar-status ${statusClasses[status] || 'status-offline'}`} />
      )}
    </div>
  );
};

export default Avatar;
