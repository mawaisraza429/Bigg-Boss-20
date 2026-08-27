import React from 'react';
import { Play, Flame } from 'lucide-react';
import { Episode, SerialShow } from '../types';

interface HeroBannerProps {
  featuredEpisode: Episode;
  serialShow: SerialShow;
  onWatchEpisode: (episode: Episode) => void;
  onOpenWrittenUpdate: (episode: Episode) => void;
}

export const HeroBanner: React.FC<HeroBannerProps> = ({
  featuredEpisode,
  serialShow,
  onWatchEpisode,
  onOpenWrittenUpdate,
}) => {
  return (
    <div className="relative rounded-3xl overflow-hidden bg-slate-950 border border-slate-800/80 shadow-2xl group my-4">
      {/* Background Image - Framing Salman Khan in Purple T-Shirt for Mobile, Tablet, and Desktop */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <img
          src={serialShow.bannerImage}
          alt={featuredEpisode.serialTitle}
          referrerPolicy="no-referrer"
          loading="eager"
          fetchPriority="high"
          className="w-full h-full object-cover object-[65%_top] sm:object-[60%_top] lg:object-[55%_top] brightness-110 contrast-105 group-hover:scale-102 transition-transform duration-700 ease-out"
        />
        {/* Soft subtle gradient overlay for text legibility on the left while keeping head & center area crystal clear */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/25 to-transparent pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/95 via-slate-950/30 to-transparent pointer-events-none max-w-md sm:max-w-lg" />
      </div>

      {/* Content Overlay - Two Column Layout (Clean Text on Left, Video Card anchored to Bottom Right Corner) */}
      <div className="relative z-10 p-5 sm:p-8 lg:p-10 flex flex-col lg:flex-row items-stretch lg:items-end justify-between gap-6 min-h-[380px] lg:min-h-[440px]">
        {/* Left Column: Direct Text, Metadata & Action Buttons */}
        <div className="max-w-md lg:max-w-lg space-y-4 w-full self-start lg:self-center">
          {/* Badge */}
          <div>
            <span className="inline-flex items-center gap-1.5 bg-red-600 text-white text-[11px] font-extrabold uppercase px-3.5 py-1.5 rounded-full tracking-wider shadow-lg animate-pulse">
              <Flame className="w-3.5 h-3.5" /> Top Rated Indian TV Show
            </span>
          </div>

          {/* Title & Episode Meta */}
          <div className="space-y-1">
            <div className="flex items-baseline gap-3 flex-wrap">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight leading-none drop-shadow-lg">
                {featuredEpisode.serialTitle}
              </h2>
            </div>
            <p className="text-base sm:text-lg font-bold text-amber-300/90 mt-1 drop-shadow">
              {featuredEpisode.quality}
            </p>
          </div>

          {/* Action Buttons */}
          <div className="pt-2 flex flex-wrap items-center gap-3">
            <button
              onClick={() => onWatchEpisode(featuredEpisode)}
              className="px-6 py-3.5 rounded-2xl bg-red-600 hover:bg-red-700 text-white font-extrabold text-xs sm:text-sm tracking-wide shadow-xl shadow-red-600/30 hover:scale-105 active:scale-95 transition-all flex items-center gap-2.5 border border-white/20 cursor-pointer"
            >
              <Play className="w-4 h-4 fill-white text-white" />
              <span>Watch Episode</span>
            </button>
          </div>
        </div>

        {/* Right Column: Video Preview Thumbnail Card Anchored to Bottom Right Corner */}
        <div className="shrink-0 w-full sm:w-72 lg:w-80 self-end ml-auto">
          <div
            onClick={() => onWatchEpisode(featuredEpisode)}
            className="relative rounded-2xl overflow-hidden border-2 border-slate-700/80 group/poster cursor-pointer shadow-2xl hover:border-rose-500 transition-all aspect-video bg-slate-900/80 backdrop-blur-sm"
          >
            <img
              src={featuredEpisode.thumbnail}
              alt={featuredEpisode.serialTitle}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-top group-hover/poster:scale-108 transition-transform duration-500 brightness-105"
            />
            <div className="absolute inset-0 bg-slate-950/30 group-hover/poster:bg-slate-950/10 transition-colors flex items-center justify-center">
              <div className="w-14 h-14 rounded-full bg-red-600 hover:bg-red-500 text-white flex items-center justify-center shadow-2xl group-hover/poster:scale-110 transition-transform">
                <Play className="w-7 h-7 fill-white text-white ml-0.5" />
              </div>
            </div>
            <div className="absolute bottom-3 right-3 bg-slate-950/90 px-2.5 py-1 rounded-md text-xs font-bold text-white border border-slate-800">
              {featuredEpisode.duration}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};


