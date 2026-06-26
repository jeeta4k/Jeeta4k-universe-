import React from 'react';

interface ProfileFrameProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  src?: string;
  icon?: string;
  gradient?: string;
  glow?: boolean;
  verified?: boolean;
  premium?: boolean;
  label?: string;
  className?: string;
}

const sizeMap = {
  sm: 'w-16 h-16',
  md: 'w-24 h-24',
  lg: 'w-32 h-32',
  xl: 'w-40 h-40',
};

const borderRadiusMap = {
  sm: 'rounded-lg',
  md: 'rounded-xl',
  lg: 'rounded-2xl',
  xl: 'rounded-3xl',
};

/**
 * ProfileFrame Component
 * 
 * Square profile frames with forbidden-tech borders and neon glow.
 * Used sitewide for all user profile pictures.
 * 
 * Features:
 * - Neon crimson/purple glow on hover
 * - Verified badge support (Forbidden Seal)
 * - Premium animated borders
 * - Emoji support for placeholders
 */
export function ProfileFrame({
  size = 'md',
  src,
  icon,
  gradient = 'from-purple-600 to-crimson-600',
  glow = true,
  verified = false,
  premium = false,
  label,
  className = '',
}: ProfileFrameProps) {
  const sizeClass = sizeMap[size];
  const radiusClass = borderRadiusMap[size];
  const borderWidth = size === 'sm' ? 'border-2' : size === 'md' ? 'border-3' : 'border-4';
  const glowColor =
    premium && glow ? 'shadow-2xl shadow-amber-500/50' : glow ? 'shadow-2xl shadow-crimson-500/50' : '';

  return (
    <div className={`relative inline-block ${className}`}>
      {/* Main frame */}
      <div
        className={`
          ${sizeClass}
          ${radiusClass}
          ${borderWidth}
          border-crimson-500
          overflow-hidden
          flex items-center justify-center
          transition-all duration-300
          hover:shadow-2xl hover:shadow-crimson-500/70
          ${glow ? glowColor : ''}
          ${premium ? 'border-amber-500 shadow-lg shadow-amber-500/30' : ''}
          cursor-pointer
          group
        `}
      >
        {src ? (
          <img src={src} alt="Profile" className="w-full h-full object-cover" />
        ) : (
          <div
            className={`
              w-full h-full
              bg-gradient-to-br ${gradient}
              flex items-center justify-center
              text-white font-bold
              ${size === 'sm' ? 'text-2xl' : size === 'md' ? 'text-4xl' : size === 'lg' ? 'text-6xl' : 'text-8xl'}
            `}
          >
            {icon}
          </div>
        )}

        {/* Premium border animation */}
        {premium && (
          <div className="absolute inset-0 rounded-xl pointer-events-none">
            <div className="absolute inset-0 bg-gradient-to-r from-amber-500/0 via-amber-500/50 to-amber-500/0 animate-pulse" />
          </div>
        )}
      </div>

      {/* Verified badge (Forbidden Seal) */}
      {verified && (
        <div className="absolute -top-1 -right-1">
          <div className="w-6 h-6 md:w-8 md:h-8 rounded-full bg-gradient-to-r from-crimson-600 to-purple-600 border-2 border-white flex items-center justify-center shadow-lg">
            <span className="text-xs md:text-sm">✓</span>
          </div>
        </div>
      )}

      {/* Premium crown badge */}
      {premium && (
        <div className="absolute -top-1 -left-1">
          <div className="w-6 h-6 md:w-8 md:h-8 rounded-full bg-gradient-to-r from-amber-500 to-yellow-600 border-2 border-white flex items-center justify-center shadow-lg">
            <span className="text-xs md:text-sm">👑</span>
          </div>
        </div>
      )}

      {/* Label (e.g., username) */}
      {label && (
        <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 whitespace-nowrap text-sm font-semibold text-gray-300 text-center">
          {label}
        </div>
      )}
    </div>
  );
}

export default ProfileFrame;
