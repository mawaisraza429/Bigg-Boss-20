import React, { useState } from 'react';
import { X, Play, Pause, Volume2, VolumeX, Maximize, RotateCcw, RotateCw, Star, CheckCircle } from 'lucide-react';
import { DramaShow } from '../../types';

interface Props {
  show: DramaShow | null;
  onClose: () => void;
}

export const EpisodePlayerModal: React.FC<Props> = ({ show, onClose }) => {
  if (!show) return null;

  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(false);
  const [progress, setProgress] = useState(24); // % progress

  return (
    <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-lg flex items-center justify-center p-4">
      <div className="w-full max-w-4xl bg-slate-950 border border-violet-900/50 rounded-3xl overflow-hidden shadow-2xl relative font-sans">
        {/* Top Header */}
        <div className="p-4 bg-slate-900/90 border-b border-slate-800 flex items-center justify-between">
          <div>
            <span className="text-violet-400 font-bold text-xs uppercase tracking-wider">
              NOW STREAMING • EPISODE 01
            </span>
            <h3 className="text-white font-bold text-lg">{show.title}</h3>
          </div>
          <button onClick={onClose} className="p-2 text-slate-400 hover:text-white transition">
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Video Canvas Container */}
        <div className="relative aspect-[16/9] bg-black overflow-hidden group">
          <img
            src={show.bannerImage}
            alt={show.title}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover filter contrast-115 brightness-90"
          />

          {/* Video Control Bar Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/40 p-6 flex flex-col justify-between opacity-100 group-hover:opacity-100 transition duration-300">
            {/* Top Badge */}
            <div className="flex justify-between items-center">
              <span className="bg-rose-600 text-white font-bold text-xs px-3 py-1 rounded">
                1080p Full HD
              </span>
              <span className="bg-black/70 backdrop-blur-md text-amber-400 text-xs px-2.5 py-1 rounded font-bold flex items-center gap-1">
                <Star className="w-3.5 h-3.5 fill-amber-400" /> {show.rating}
              </span>
            </div>

            {/* Center Play Button */}
            <div className="self-center">
              <button
                onClick={() => setIsPlaying(!isPlaying)}
                className="w-16 h-16 rounded-full bg-violet-600/90 hover:bg-violet-500 text-white flex items-center justify-center shadow-2xl transition transform hover:scale-110 cursor-pointer"
              >
                {isPlaying ? <Pause className="w-8 h-8 fill-white" /> : <Play className="w-8 h-8 fill-white ml-1" />}
              </button>
            </div>

            {/* Bottom Scrub Bar */}
            <div className="space-y-2">
              <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden cursor-pointer">
                <div className="h-full bg-violet-500 rounded-full" style={{ width: `${progress}%` }} />
              </div>

              <div className="flex items-center justify-between text-xs text-slate-300 font-mono">
                <span>15:22 / 64:00</span>

                <div className="flex items-center space-x-4">
                  <button onClick={() => setIsMuted(!isMuted)}>
                    {isMuted ? <VolumeX className="w-4 h-4 text-rose-400" /> : <Volume2 className="w-4 h-4" />}
                  </button>
                  <button onClick={() => setProgress(Math.min(100, progress + 10))}>
                    <RotateCw className="w-4 h-4" />
                  </button>
                  <Maximize className="w-4 h-4" />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Synopsis & Cast */}
        <div className="p-6 bg-slate-950 space-y-3">
          <p className="text-slate-300 text-xs md:text-sm line-clamp-2">
            {show.synopsis}
          </p>
        </div>
      </div>
    </div>
  );
};
