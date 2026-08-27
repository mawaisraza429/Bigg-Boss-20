import React, { useState } from 'react';
import { 
  Server, 
  ChevronLeft, 
  ChevronRight, 
  Calendar,
  Layers,
  Play,
  Maximize2
} from 'lucide-react';
import { Episode, SerialShow, VideoServer } from '../types';

interface SingleEpisodePostViewProps {
  episode: Episode;
  serialShow?: SerialShow;
  allEpisodes: Episode[];
  onSelectEpisode: (ep: Episode) => void;
  onBackToHome?: () => void;
  isBookmarked?: boolean;
  onToggleBookmark?: (serialId: string) => void;
}

export const SingleEpisodePostView: React.FC<SingleEpisodePostViewProps> = ({
  episode,
  serialShow,
  allEpisodes,
  onSelectEpisode,
}) => {
  const [selectedServerIndex, setSelectedServerIndex] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);

  const servers: VideoServer[] = episode.servers && episode.servers.length > 0 ? episode.servers : [
    {
      id: 'srv-1',
      name: 'Server 1 (Colors HD Direct)',
      url: 'https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1',
      quality: '1080p',
      type: 'vk'
    },
    {
      id: 'srv-2',
      name: 'Server 2 (DesiStream Ultra)',
      url: 'https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1',
      quality: '720p',
      type: 'dailymotion'
    }
  ];

  const currentServer = servers[selectedServerIndex] || servers[0];

  // Previous & Next Episode Calculation
  const currentIndex = allEpisodes.findIndex(e => e.id === episode.id);
  const prevEpisode = currentIndex > 0 ? allEpisodes[currentIndex - 1] : null;
  const nextEpisode = currentIndex < allEpisodes.length - 1 ? allEpisodes[currentIndex + 1] : null;

  // Derive Show information
  const showTitle = serialShow?.title || episode.serialTitle || 'Bigg Boss 20';
  const showAirTime = serialShow?.airTime || 'Mon - Sun @ 10:00 PM IST';
  const showSynopsis = serialShow?.synopsis || (typeof episode.writtenUpdate === 'string' ? episode.writtenUpdate : episode.writtenUpdate?.headline) || 'Host Salman Khan launches Bigg Boss Season 20! Celebrity housemates enter the grand futuristic house for 24/7 surveillance, high-stakes tasks, secret room twists, and intense Weekend Ka Vaar episodes.';
  const showPoster = serialShow?.posterImage || episode.thumbnail;
  const showGenres = serialShow?.genre && serialShow.genre.length > 0 ? serialShow.genre : ['Reality TV', 'Competition', 'Drama'];

  // Exact post title from home page / episode
  const postTitle = episode.serialTitle;

  return (
    <div className="w-full max-w-6xl mx-auto px-3 sm:px-6 py-4 sm:py-6 space-y-4 animate-fadeIn">
      
      {/* 1. Episode / Post Title with Channel Tag (Exact match to home page title) */}
      <div className="bg-[#0B1120] border border-slate-800/90 rounded-2xl px-4 py-3 sm:px-5 sm:py-3.5 shadow-xl flex items-center gap-3 flex-wrap">
        <span className="bg-red-600 text-white text-[11px] sm:text-xs font-black px-2.5 py-1 rounded-md uppercase tracking-wider shrink-0 shadow-sm">
          {episode.channelName || 'COLORS TV'}
        </span>
        <h1 className="text-white font-black text-sm sm:text-base md:text-lg leading-tight tracking-tight">
          {postTitle}
        </h1>
      </div>

      {/* 2. Full-Width Red "WATCH EPISODE" Heading Banner */}
      <div className="w-full py-2.5 sm:py-3 px-6 rounded-xl sm:rounded-2xl bg-red-600 shadow-lg shadow-red-950/40 flex items-center justify-center border border-red-500/30">
        <div className="flex items-center gap-2 text-white font-black text-xs sm:text-sm md:text-base tracking-widest uppercase">
          <Play className="w-3.5 h-3.5 sm:w-4 sm:h-4 fill-white text-white" />
          <span>WATCH EPISODE</span>
        </div>
      </div>

      {/* 3. Video Frame Screen */}
      {isPlaying && (
        <div className="relative w-full aspect-video bg-black rounded-2xl sm:rounded-3xl overflow-hidden border border-slate-800/80 shadow-2xl">
          <iframe
            src={currentServer.url}
            title={postTitle}
            className="w-full h-full border-0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share; speaker; microphone; camera"
            allowFullScreen
          />
        </div>
      )}

      {/* 2. Top Video Servers & Navigation Control Bar (Exact match to Screenshot) */}
      <div className="bg-[#0B1120] border border-slate-800/90 rounded-2xl p-3 sm:p-4 shadow-xl flex items-center justify-between flex-wrap gap-3">
        {/* Left Side: Video Servers Label & Buttons */}
        <div className="flex items-center flex-wrap gap-2.5 sm:gap-3">
          <div className="flex items-center gap-2 text-slate-200 font-extrabold text-xs sm:text-sm tracking-wider uppercase pr-1">
            <Layers className="w-4 h-4 text-rose-500" />
            <span>VIDEO SERVERS:</span>
          </div>

          <div className="flex items-center flex-wrap gap-2">
            {servers.map((srv, idx) => {
              const isActive = selectedServerIndex === idx;
              return (
                <button
                  key={srv.id || idx}
                  onClick={() => {
                    setSelectedServerIndex(idx);
                    setIsPlaying(true);
                  }}
                  className={`px-3 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs font-black flex items-center gap-2 transition-all cursor-pointer ${
                    isActive
                      ? 'bg-red-600 hover:bg-red-500 text-white shadow-lg shadow-red-600/40 ring-1 ring-red-400'
                      : 'bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-800'
                  }`}
                >
                  {!isActive && (
                    <span className="w-2 h-2 rounded-full bg-emerald-400 shrink-0" />
                  )}
                  <span>{srv.name}</span>
                  <span className={`text-[10px] px-2 py-0.5 rounded-full font-extrabold ${
                    isActive ? 'bg-black/30 text-white' : 'bg-slate-800 text-slate-400'
                  }`}>
                    {srv.quality || 'HD'}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Side: Prev / Next Navigation Buttons */}
        <div className="flex items-center gap-2 ml-auto">
          <button
            disabled={!prevEpisode}
            onClick={() => prevEpisode && onSelectEpisode(prevEpisode)}
            className="px-3 py-1.5 rounded-lg bg-slate-900/90 hover:bg-slate-800 disabled:opacity-30 disabled:hover:bg-slate-900 border border-slate-800 text-slate-300 hover:text-white text-xs font-bold flex items-center gap-1 transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-3.5 h-3.5" />
            <span>Prev</span>
          </button>

          <button
            disabled={!nextEpisode}
            onClick={() => nextEpisode && onSelectEpisode(nextEpisode)}
            className="px-3 py-1.5 rounded-lg bg-slate-900/90 hover:bg-slate-800 disabled:opacity-30 disabled:hover:bg-slate-900 border border-slate-800 text-slate-300 hover:text-white text-xs font-bold flex items-center gap-1 transition-colors cursor-pointer"
          >
            <span>Next</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* 3. Main Summary & Recent Episodes Card Container (Exact match to Screenshot) */}
      <div className="bg-[#0B1120] border border-slate-800/90 rounded-2xl sm:rounded-3xl p-4 sm:p-7 shadow-2xl space-y-6 sm:space-y-8">
        
        {/* Full-Width Red "SUMMARY" Banner */}
        <div className="w-full py-2.5 sm:py-3 px-6 rounded-xl sm:rounded-2xl bg-red-600 shadow-md flex items-center justify-center border border-red-500/30">
          <span className="text-white font-black text-sm sm:text-base tracking-widest uppercase">
            SUMMARY
          </span>
        </div>

        {/* Show Overview Info (Poster Left, Meta & Synopsis Right) */}
        <div className="flex flex-col sm:flex-row items-start gap-4 sm:gap-6">
          <img
            src={showPoster}
            alt={showTitle}
            className="w-28 h-40 sm:w-40 sm:h-56 rounded-2xl object-cover border border-slate-800 shadow-xl shrink-0"
          />

          <div className="space-y-2.5 flex-1 min-w-0">
            <h2 className="text-2xl sm:text-3xl font-black text-white leading-tight">
              {showTitle}
            </h2>

            <p className="text-rose-400 font-bold text-xs sm:text-sm">
              {showAirTime}
            </p>

            <p className="text-slate-300 text-xs sm:text-sm leading-relaxed max-w-4xl pt-1">
              {showSynopsis}
            </p>

            <div className="flex flex-wrap items-center gap-2 pt-2">
              {showGenres.map((genre, idx) => (
                <span
                  key={idx}
                  className="bg-slate-900/90 border border-slate-800 text-slate-300 text-[11px] sm:text-xs font-semibold px-3 py-1 rounded-full shadow-sm"
                >
                  {genre}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* 4. RECENT EPISODES Section (3-Column Grid matching Screenshot) */}
        <div className="space-y-3.5 pt-2 border-t border-slate-800/60">
          <div className="flex items-center gap-2 text-slate-300 font-extrabold text-xs sm:text-sm tracking-wider uppercase">
            <Calendar className="w-4 h-4 text-rose-500" />
            <span>RECENT EPISODES</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
            {allEpisodes.slice(0, 9).map((ep) => {
              const isSelected = ep.id === episode.id;
              return (
                <div
                  key={ep.id}
                  onClick={() => onSelectEpisode(ep)}
                  className={`p-2 sm:p-2.5 rounded-2xl border cursor-pointer transition-all flex items-center gap-3 ${
                    isSelected
                      ? 'bg-[#070c18] border-rose-500 ring-1 ring-rose-500/50 text-rose-400 shadow-lg shadow-rose-950/40'
                      : 'bg-[#070c18] hover:bg-slate-900 border-slate-800/90 text-slate-300 hover:border-slate-700'
                  }`}
                >
                  <img
                    src={ep.thumbnail}
                    alt={`${ep.serialTitle} Episode ${ep.episodeNumber}`}
                    className="w-20 sm:w-24 h-12 sm:h-14 rounded-xl object-cover shrink-0 shadow-sm"
                  />
                  <div className="min-w-0 flex-1">
                    <span className="font-extrabold text-xs sm:text-sm text-rose-400 truncate block">
                      Ep {ep.episodeNumber}
                    </span>
                    <span className="text-[11px] text-slate-400 truncate block mt-0.5 font-medium">
                      {ep.airDate}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </div>
  );
};
