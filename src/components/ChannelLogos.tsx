import React from 'react';
import { ChannelId } from '../types';

interface ChannelLogoProps {
  channelId: ChannelId | string;
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
}

/* 1. Star Plus Logo: Red Star with Golden Swoosh & White Text */
export const StarPlusLogo: React.FC<{ className?: string }> = ({ className = 'w-8 h-8' }) => (
  <svg className={className} viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M60 8 L74 44 L112 44 L81 66 L93 102 L60 80 L27 102 L39 66 L8 44 L46 44 Z" fill="#E50914" stroke="#FFFFFF" strokeWidth="2.5" strokeLinejoin="round" />
    <path d="M60 8 L74 44 L60 80 L46 44 Z" fill="#FF3333" />
    <path d="M12 90 C 30 75, 55 50, 108 20 C 75 58, 40 82, 18 92 Z" fill="#FFD700" opacity="0.95" />
    <path d="M10 95 C 28 82, 48 62, 85 35 C 58 68, 32 88, 14 96 Z" fill="#FF9800" opacity="0.8" />
    <text x="60" y="115" textAnchor="middle" fill="#FFFFFF" fontSize="15" fontWeight="900" fontFamily="system-ui, -apple-system, sans-serif" letterSpacing="-0.5">
      Star Plus
    </text>
  </svg>
);

/* 2. Colors TV Logo: Authentic Peacock Petal + Black 'colors' Wordmark + Viacom18 on Clean White Backing */
export const ColorsTvLogo: React.FC<{ className?: string }> = ({ className = 'w-12 h-8' }) => (
  <svg className={className} viewBox="0 0 180 120" fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* Clean White Background Badge */}
    <rect width="180" height="120" rx="16" fill="#FFFFFF" />

    <defs>
      {/* Outer Magenta/Purple Leaf Gradient */}
      <linearGradient id="colorsPurplePetal" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#D81B60" />
        <stop offset="50%" stopColor="#9C27B0" />
        <stop offset="100%" stopColor="#6A1B9A" />
      </linearGradient>

      {/* Middle Orange/Red Leaf Gradient */}
      <linearGradient id="colorsOrangePetal" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#FF7043" />
        <stop offset="50%" stopColor="#FF5722" />
        <stop offset="100%" stopColor="#E65100" />
      </linearGradient>

      {/* Inner Bright Yellow Leaf Gradient */}
      <linearGradient id="colorsYellowPetal" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#FFF176" />
        <stop offset="50%" stopColor="#FFCA28" />
        <stop offset="100%" stopColor="#FF9800" />
      </linearGradient>
    </defs>

    {/* Iconic Colors Flame/Petal Symbol (Positioned above 'rs') */}
    <g transform="translate(108, 6)">
      {/* Outer Purple Leaf */}
      <path
        d="M 5 52 C 0 30, 16 10, 56 4 C 50 28, 44 54, 5 52 Z"
        fill="url(#colorsPurplePetal)"
      />
      {/* Middle Orange Leaf */}
      <path
        d="M 12 47 C 8 28, 22 14, 48 10 C 42 28, 38 48, 12 47 Z"
        fill="url(#colorsOrangePetal)"
      />
      {/* Inner Yellow Leaf */}
      <path
        d="M 18 42 C 15 28, 26 18, 42 16 C 36 28, 32 42, 18 42 Z"
        fill="url(#colorsYellowPetal)"
      />
    </g>

    {/* 'colors' wordmark in Sharp Black */}
    <text
      x="8"
      y="78"
      fill="#111827"
      fontSize="44"
      fontWeight="900"
      fontFamily="system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif"
      letterSpacing="-1.5"
    >
      colors
    </text>

    {/* VIACOM 18 Footer */}
    <g transform="translate(86, 92)">
      <text
        x="0"
        y="14"
        fill="#1E293B"
        fontSize="13"
        fontWeight="900"
        fontFamily="system-ui, sans-serif"
        letterSpacing="0.5"
      >
        VIACOM
      </text>
      <rect x="60" y="1" width="17" height="16" rx="3" fill="#D32F2F" />
      <text
        x="68.5"
        y="13"
        textAnchor="middle"
        fill="#FFFFFF"
        fontSize="11"
        fontWeight="900"
        fontFamily="system-ui, sans-serif"
      >
        18
      </text>
    </g>
  </svg>
);

/* 3. Zee TV Logo: Bright Orange/Yellow Gradient Circle with ZEE in White and TV in Orange */
export const ZeeTvLogo: React.FC<{ className?: string }> = ({ className = 'w-8 h-8' }) => (
  <svg className={className} viewBox="0 0 130 100" fill="none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="zeeCircleGrad" x1="10" y1="90" x2="70" y2="10" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#FFB300" />
        <stop offset="45%" stopColor="#FF5500" />
        <stop offset="100%" stopColor="#E52B00" />
      </linearGradient>
    </defs>
    {/* Left Gradient Circle */}
    <circle cx="44" cy="50" r="42" fill="url(#zeeCircleGrad)" />
    
    {/* ZEE inside circle in white */}
    <text
      x="44"
      y="59"
      textAnchor="middle"
      fill="#FFFFFF"
      fontSize="29"
      fontWeight="900"
      fontFamily="system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif"
      letterSpacing="-0.5"
    >
      ZEE
    </text>

    {/* TV outside circle on the right in bright orange */}
    <text
      x="102"
      y="59"
      textAnchor="middle"
      fill="#F95400"
      fontSize="29"
      fontWeight="900"
      fontFamily="system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif"
      letterSpacing="0"
    >
      TV
    </text>
  </svg>
);

/* 4. Sony TV Logo: SONY Entertainment Television Gold Wave Block */
export const SonyTvLogo: React.FC<{ className?: string }> = ({ className = 'w-8 h-8' }) => (
  <svg className={className} viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      {/* Metallic Gold Gradient for Bottom Wave */}
      <linearGradient id="sonyGoldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#FFE27A" />
        <stop offset="35%" stopColor="#FFC107" />
        <stop offset="70%" stopColor="#E69500" />
        <stop offset="100%" stopColor="#B36B00" />
      </linearGradient>

      {/* Gold Outer Border Gradient */}
      <linearGradient id="sonyGoldBorder" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#FFE082" />
        <stop offset="50%" stopColor="#FFB300" />
        <stop offset="100%" stopColor="#8D5B00" />
      </linearGradient>

      {/* Subtle Reddish Glow in Black Area */}
      <radialGradient id="sonyRedGlow" cx="0%" cy="50%" r="60%">
        <stop offset="0%" stopColor="#4A0000" stopOpacity="0.6" />
        <stop offset="100%" stopColor="#0A0A0A" stopOpacity="0" />
      </radialGradient>
    </defs>

    {/* Background Base */}
    <rect width="120" height="120" rx="18" fill="#0A0A0A" />
    
    {/* Red Glow on Left */}
    <rect width="120" height="120" rx="18" fill="url(#sonyRedGlow)" />

    {/* Gold Outer Frame */}
    <rect x="1.5" y="1.5" width="117" height="117" rx="16.5" stroke="url(#sonyGoldBorder)" strokeWidth="3" fill="none" />

    {/* Bottom Gold Wave Section */}
    <path
      d="M 3 52 C 38 68, 78 48, 117 62 L 117 102 A 15 15 0 0 1 102 117 L 18 117 A 15 15 0 0 1 3 102 Z"
      fill="url(#sonyGoldGrad)"
    />

    {/* SONY Serif Text in Top Black Section */}
    <text
      x="60"
      y="38"
      textAnchor="middle"
      fill="#FFFFFF"
      fontSize="25"
      fontWeight="900"
      fontFamily="Georgia, 'Times New Roman', serif"
      letterSpacing="2.5"
    >
      SONY
    </text>

    {/* ENTERTAINMENT TELEVISION in Bottom Gold Section */}
    <text
      x="60"
      y="84"
      textAnchor="middle"
      fill="#0D0700"
      fontSize="8.5"
      fontWeight="900"
      fontFamily="system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif"
      letterSpacing="0.8"
    >
      ENTERTAINMENT
    </text>
    <text
      x="60"
      y="99"
      textAnchor="middle"
      fill="#0D0700"
      fontSize="11.5"
      fontWeight="900"
      fontFamily="system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif"
      letterSpacing="1"
    >
      TELEVISION
    </text>
  </svg>
);

/* 5. SAB TV Logo: Sony SAB Dual Block (Purple + Orange) */
export const SabTvLogo: React.FC<{ className?: string }> = ({ className = 'w-8 h-8' }) => (
  <svg className={className} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect width="100" height="100" rx="16" fill="#F97316" />
    {/* Top Purple Block for SONY */}
    <path d="M 0 16 A 16 16 0 0 1 16 0 L 84 0 A 16 16 0 0 1 100 16 L 100 48 L 0 48 Z" fill="#581C87" />
    <text x="50" y="32" textAnchor="middle" fill="#FFFFFF" fontSize="20" fontWeight="900" fontFamily="sans-serif">
      SONY
    </text>
    {/* Bottom Orange Block for SAB */}
    <text x="50" y="85" textAnchor="middle" fill="#FFFFFF" fontSize="30" fontWeight="900" fontFamily="sans-serif" letterSpacing="-1">
      SAB
    </text>
  </svg>
);

/* 6. And TV Logo: Magenta Circle with &tv */
export const AndTvLogo: React.FC<{ className?: string }> = ({ className = 'w-8 h-8' }) => (
  <svg className={className} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="50" cy="50" r="48" fill="#D946EF" />
    <circle cx="50" cy="50" r="48" fill="url(#andTvGrad)" />
    <defs>
      <linearGradient id="andTvGrad" x1="0" y1="0" x2="100" y2="100">
        <stop offset="0%" stopColor="#EC4899" />
        <stop offset="100%" stopColor="#A855F7" />
      </linearGradient>
    </defs>
    <text x="42" y="66" textAnchor="middle" fill="#FFFFFF" fontSize="52" fontStyle="italic" fontWeight="900" fontFamily="Georgia, serif">
      &amp;
    </text>
    <text x="74" y="62" textAnchor="middle" fill="#FFFFFF" fontSize="26" fontWeight="900" fontFamily="sans-serif">
      tv
    </text>
  </svg>
);

/* 7. Star Bharat Logo */
export const StarBharatLogo: React.FC<{ className?: string }> = ({ className = 'w-8 h-8' }) => (
  <svg className={className} viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* Deep Purple Gradient Background */}
    <rect width="120" height="120" rx="22" fill="url(#starBharatBg)" />
    <defs>
      <linearGradient id="starBharatBg" x1="0" y1="0" x2="120" y2="120">
        <stop offset="0%" stopColor="#3B0764" />
        <stop offset="60%" stopColor="#2A0548" />
        <stop offset="100%" stopColor="#18022B" />
      </linearGradient>
    </defs>

    {/* Multi-color 3D Faceted Star */}
    {/* Top Ray - Left (Pink/Red) */}
    <path d="M60 10 L60 46 L51 34 Z" fill="#FF2A6D" />
    {/* Top Ray - Right (Orange) */}
    <path d="M60 10 L69 34 L60 46 Z" fill="#FF7043" />

    {/* Right Ray - Top (Yellow/Lime) */}
    <path d="M94 35 L60 46 L69 34 Z" fill="#FFCA28" />
    {/* Right Ray - Bottom (Bright Green) */}
    <path d="M94 35 L74 51 L60 46 Z" fill="#66BB6A" />

    {/* Bottom-Right Ray - Top (Cyan) */}
    <path d="M81 75 L60 46 L74 51 Z" fill="#26C6DA" />
    {/* Bottom-Right Ray - Bottom (Royal Blue) */}
    <path d="M81 75 L60 61 L60 46 Z" fill="#29B6F6" />

    {/* Bottom-Left Ray - Bottom (Deep Blue) */}
    <path d="M39 75 L60 46 L60 61 Z" fill="#1E88E5" />
    {/* Bottom-Left Ray - Top (Indigo) */}
    <path d="M39 75 L46 51 L60 46 Z" fill="#5C6BC0" />

    {/* Top-Left Ray - Bottom (Purple/Magenta) */}
    <path d="M26 35 L60 46 L46 51 Z" fill="#AB47BC" />
    {/* Top-Left Ray - Top (Hot Pink) */}
    <path d="M26 35 L51 34 L60 46 Z" fill="#EC407A" />

    {/* Iconic White Dynamic Center Swoosh */}
    <path d="M32 58 C 48 42, 64 34, 82 28 C 65 44, 48 58, 38 72 Z" fill="#FFFFFF" opacity="0.95" />

    {/* Star भारत text */}
    <text x="32" y="105" fill="#FFFFFF" fontSize="15" fontWeight="900" fontFamily="sans-serif" letterSpacing="-0.5">
      Star
    </text>
    <text x="68" y="105" fill="#FFFFFF" fontSize="15" fontWeight="900" fontFamily="sans-serif">
      भारत
    </text>
  </svg>
);

/* 8. Web & OTT Logo */
export const OttWebLogo: React.FC<{ className?: string }> = ({ className = 'w-8 h-8' }) => (
  <svg className={className} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect width="100" height="100" rx="20" fill="url(#ottGrad2)" />
    <defs>
      <linearGradient id="ottGrad2" x1="0" y1="0" x2="100" y2="100">
        <stop offset="0%" stopColor="#10B981" />
        <stop offset="100%" stopColor="#059669" />
      </linearGradient>
    </defs>
    <polygon points="38,28 72,50 38,72" fill="#FFFFFF" />
  </svg>
);

export const ChannelLogo: React.FC<ChannelLogoProps> = ({ channelId, className, size = 'md' }) => {
  const sizeClasses = {
    sm: 'w-5 h-5',
    md: 'w-7 h-7',
    lg: 'w-10 h-10',
    xl: 'w-12 h-12'
  };

  const finalClass = className || sizeClasses[size];

  switch (channelId) {
    case 'star-plus':
      return <StarPlusLogo className={finalClass} />;
    case 'colors-tv':
      return <ColorsTvLogo className={finalClass} />;
    case 'zee-tv':
      return <ZeeTvLogo className={finalClass} />;
    case 'sony-tv':
      return <SonyTvLogo className={finalClass} />;
    case 'sab-tv':
      return <SabTvLogo className={finalClass} />;
    case 'and-tv':
      return <AndTvLogo className={finalClass} />;
    case 'star-bharat':
      return <StarBharatLogo className={finalClass} />;
    case 'ott-web':
      return <OttWebLogo className={finalClass} />;
    default:
      return (
        <div className={`${finalClass} rounded-lg bg-gradient-to-tr from-purple-600 to-indigo-600 flex items-center justify-center text-white font-black text-xs shadow`}>
          TV
        </div>
      );
  }
};

/**
 * Category Channel Card matching Image reference exact layout & styling:
 * Clean card container with exact logo image on left and channel title on right
 */
export interface ChannelCategoryCardProps {
  id: string;
  name: string;
  isSelected?: boolean;
  onClick: () => void;
  activeCount?: number;
}

export const ChannelCategoryCard: React.FC<ChannelCategoryCardProps> = ({
  id,
  name,
  isSelected,
  onClick,
  activeCount
}) => {
  return (
    <button
      onClick={onClick}
      className={`group relative flex items-center gap-3.5 px-4 py-3 rounded-2xl transition-all duration-200 border text-left cursor-pointer shrink-0 min-w-[150px] ${
        isSelected
          ? 'bg-white dark:bg-slate-900 border-rose-500 text-slate-900 dark:text-white ring-2 ring-rose-500/50 shadow-md'
          : 'bg-slate-100/90 hover:bg-white text-slate-900 border-slate-200/90 dark:bg-slate-900/90 dark:hover:bg-slate-800 dark:text-slate-100 dark:border-slate-800 shadow-sm hover:shadow-md'
      }`}
    >
      <div className="shrink-0 flex items-center justify-center p-1 bg-white dark:bg-slate-950 rounded-xl shadow-sm border border-slate-200/80 dark:border-slate-800 w-12 h-12">
        <ChannelLogo channelId={id} size="xl" />
      </div>

      <div className="flex flex-col">
        <span className="font-extrabold text-sm tracking-tight leading-tight group-hover:text-rose-600 dark:group-hover:text-rose-400 transition-colors">
          {name}
        </span>
        {activeCount !== undefined && (
          <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400 mt-0.5">
            {activeCount} Serials
          </span>
        )}
      </div>
    </button>
  );
};
