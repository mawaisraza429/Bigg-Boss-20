import React from 'react';
import { Play } from 'lucide-react';
import { Episode } from '../types';

interface EpisodeCardProps {
  episode: Episode;
  onWatch: (episode: Episode) => void;
  onReadWrittenUpdate: (episode: Episode) => void;
  isBookmarked: boolean;
  onToggleBookmark: (serialId: string) => void;
}

export const EpisodeCard: React.FC<EpisodeCardProps> = ({
  episode,
  onWatch,
  onReadWrittenUpdate,
  isBookmarked,
  onToggleBookmark
}) => {
  return (
    <div className="bg-slate-900 dark:bg-slate-900 border border-slate-800 hover:border-slate-700 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 flex flex-col group">
      {/* Thumbnail Container */}
      <div className="relative aspect-video overflow-hidden bg-slate-950 cursor-pointer" onClick={() => onWatch(episode)}>
        <img
          src={episode.thumbnail}
          alt={episode.serialTitle}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />

        {/* Overlay Dark Gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/20 to-transparent group-hover:opacity-80 transition-opacity" />

        {/* Channel Tag */}
        <div className="absolute top-3 left-3 bg-slate-950/80 backdrop-blur text-white text-[10px] font-extrabold uppercase px-2.5 py-1 rounded-md border border-slate-700 shadow">
          {episode.channelName}
        </div>

        {/* Play Button Hover Effect */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
          <div className="w-12 h-12 rounded-full bg-rose-600 text-white flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform">
            <Play className="w-6 h-6 fill-white ml-0.5" />
          </div>
        </div>

        {/* Bottom Specs Bar on Image */}
        <div className="absolute bottom-2 right-3 flex items-center justify-end text-[11px] font-medium text-slate-200">
          <span className="bg-slate-950/80 px-2 py-0.5 rounded text-white font-mono font-bold">
            {episode.duration}
          </span>
        </div>
      </div>

      {/* Card Body */}
      <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
        <div>
          <div>
            <h3 
              onClick={() => onWatch(episode)}
              className="text-base font-extrabold text-white group-hover:text-rose-400 transition-colors line-clamp-2 cursor-pointer leading-snug"
            >
              {episode.serialTitle}
            </h3>
          </div>


        </div>

        {/* Footer Actions */}
        <div className="pt-2 border-t border-slate-800/80 flex items-center gap-2 text-xs">
          <button
            onClick={() => onWatch(episode)}
            className="w-full py-2.5 px-3 rounded-2xl bg-red-600 hover:bg-red-700 active:scale-[0.99] text-white font-extrabold transition-all flex items-center justify-center gap-2 shadow-md cursor-pointer"
          >
            <Play className="w-3.5 h-3.5 fill-white text-white" /> Watch Episode
          </button>
        </div>
      </div>
    </div>
  );
};
