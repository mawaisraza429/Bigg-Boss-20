import React, { useState } from 'react';
import { X, Server, Play, ChevronLeft, ChevronRight, Share2, Eye, ShieldCheck, Calendar, Tv, Download, Monitor, CheckCircle } from 'lucide-react';
import { Episode, SerialShow, VideoServer } from '../types';

interface EpisodePlayerModalProps {
  episode: Episode;
  serialShow?: SerialShow;
  allEpisodes: Episode[];
  onClose: () => void;
  onSelectEpisode: (ep: Episode) => void;
}

export const EpisodePlayerModal: React.FC<EpisodePlayerModalProps> = ({
  episode,
  serialShow,
  allEpisodes,
  onClose,
  onSelectEpisode,
}) => {
  const availableServers = episode.servers.filter(
    (srv) => !srv.name.includes('Server 3') && !srv.name.includes('Server 4')
  );

  const [selectedServer, setSelectedServer] = useState<VideoServer>(
    availableServers[0] || episode.servers[0] || {
      id: 'default',
      name: 'Server 1 (VK HD Primary)',
      url: 'https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1',
      quality: '1080p',
      type: 'vk'
    }
  );

  const [theaterMode, setTheaterMode] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);

  // Previous & Next Episode Calculation
  const currentIndex = allEpisodes.findIndex(e => e.id === episode.id);
  const prevEpisode = currentIndex > 0 ? allEpisodes[currentIndex - 1] : null;
  const nextEpisode = currentIndex < allEpisodes.length - 1 ? allEpisodes[currentIndex + 1] : null;

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  return (
    <div className={`fixed inset-0 z-50 overflow-y-auto bg-slate-950/95 backdrop-blur-xl flex flex-col items-center justify-start p-2 sm:p-4 lg:p-6 transition-colors duration-300 ${theaterMode ? 'bg-black' : ''}`}>
      {/* Top Controls Bar */}
      <div className="w-full max-w-6xl flex items-center justify-between pb-3 border-b border-slate-800 text-slate-100 gap-4">
        <div className="flex items-center gap-3 flex-1 min-w-0">
          <span className="bg-red-600 text-white font-black text-[10px] uppercase px-2.5 py-1 rounded tracking-wider shrink-0">
            {episode.channelName}
          </span>
          <h2 className="text-base sm:text-lg font-black text-white leading-snug">
            {episode.serialTitle}
          </h2>
        </div>

        <div className="flex items-center gap-2">
          {/* Close Button */}
          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-white shadow-lg transition-transform active:scale-95"
            title="Close Player"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Main Video & Mirror Player Container */}
      <div id="player-section" className="w-full max-w-6xl my-4 space-y-4">
        {/* Watch Full Episode Header Banner */}
        <div className="w-full py-3.5 px-6 rounded-2xl bg-red-600 shadow-md flex items-center justify-center gap-2.5 border border-red-500/30">
          <Play className="w-4 h-4 fill-white text-white" />
          <span className="text-white font-extrabold text-sm sm:text-base tracking-wider uppercase">
            Watch Episode
          </span>
        </div>

        {/* Video Frame */}
        <div className="relative aspect-video w-full bg-slate-950 rounded-2xl overflow-hidden border-2 border-slate-800 shadow-2xl">
          <iframe
            src={selectedServer.url}
            title={`${episode.serialTitle} Episode ${episode.episodeNumber}`}
            className="w-full h-full border-0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>

        {/* Multi-Server Selector Bar */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 shadow-xl">
          <div className="flex items-center gap-2 text-xs font-bold text-slate-300">
            <Server className="w-4 h-4 text-rose-500" />
            <span>VIDEO SERVERS:</span>
          </div>

          <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
            {availableServers.map((srv) => {
              const isSelected = selectedServer.id === srv.id;
              return (
                <button
                  key={srv.id}
                  onClick={() => setSelectedServer(srv)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-extrabold flex items-center gap-2 transition-all ${
                    isSelected
                      ? 'bg-gradient-to-r from-red-600 to-rose-600 text-white shadow-lg shadow-rose-600/30 ring-2 ring-rose-400'
                      : 'bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700'
                  }`}
                >
                  <span className={`w-2 h-2 rounded-full ${isSelected ? 'bg-white animate-ping' : 'bg-emerald-400'}`} />
                  {srv.name}
                  <span className="text-[10px] bg-black/30 px-1.5 py-0.5 rounded opacity-80">{srv.quality}</span>
                </button>
              );
            })}
          </div>

          {/* Episode Navigation Buttons */}
          <div className="flex items-center gap-2 w-full md:w-auto justify-end border-t md:border-t-0 pt-3 md:pt-0 border-slate-800">
            <button
              disabled={!prevEpisode}
              onClick={() => prevEpisode && onSelectEpisode(prevEpisode)}
              className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 disabled:opacity-40 text-slate-200 text-xs font-bold flex items-center gap-1 transition-colors"
            >
              <ChevronLeft className="w-4 h-4" /> Prev
            </button>

            <button
              disabled={!nextEpisode}
              onClick={() => nextEpisode && onSelectEpisode(nextEpisode)}
              className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 disabled:opacity-40 text-slate-200 text-xs font-bold flex items-center gap-1 transition-colors"
            >
              Next <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Info & Recent Episodes Section */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-xl p-6 text-slate-200 text-sm">
          <div className="space-y-6">
            {serialShow && (
              <div className="space-y-4">
                <div className="w-full py-3 px-5 rounded-2xl bg-red-600 shadow-md flex items-center justify-center gap-2.5 border border-red-500/30">
                  <span className="text-white font-extrabold text-sm sm:text-base tracking-wider uppercase">
                    SUMMARY
                  </span>
                </div>

                <div className="flex flex-col sm:flex-row items-start gap-6">
                  <img
                    src={serialShow.posterImage}
                    alt={serialShow.title}
                    className="w-36 h-48 object-cover rounded-xl border border-slate-700 shadow-lg shrink-0"
                  />
                  <div className="space-y-3 flex-1 min-w-0">
                    <h3 className="text-2xl font-black text-white">{serialShow.title}</h3>
                    <p className="text-xs text-rose-400 font-bold">{serialShow.airTime}</p>
                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">{serialShow.synopsis}</p>
                    <div className="flex flex-wrap gap-2 pt-2">
                      {serialShow.genre.map((g, idx) => (
                        <span key={idx} className="bg-slate-800 text-slate-300 text-[10px] font-bold px-2.5 py-1 rounded-full border border-slate-700">
                          {g}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* All Recent Episodes directly below Show Synopsis */}
            <div className={`space-y-3 ${serialShow ? 'pt-6 border-t border-slate-800' : ''}`}>
              <h4 className="text-xs uppercase font-extrabold text-slate-400 tracking-wider flex items-center gap-2">
                <Calendar className="w-4 h-4 text-rose-400" /> Recent Episodes
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {allEpisodes.map((ep) => (
                  <div
                    key={ep.id}
                    onClick={() => onSelectEpisode(ep)}
                    className={`p-3 rounded-2xl border cursor-pointer transition-all flex items-center gap-3.5 ${
                      ep.id === episode.id
                        ? 'bg-rose-950/40 border-rose-500 text-rose-300 ring-1 ring-rose-500/50 shadow-md'
                        : 'bg-slate-950 hover:bg-slate-900 border-slate-800/90 text-slate-300 hover:border-slate-700'
                    }`}
                  >
                    <img src={ep.thumbnail} alt={ep.serialTitle} className="w-24 h-15 rounded-xl object-cover shrink-0 shadow-sm" />
                    <div className="text-xs truncate min-w-0 flex-1">
                      <p className="font-bold text-white truncate leading-snug">{ep.title}</p>
                      <p className="text-[11px] text-rose-400 font-extrabold mt-0.5">Ep {ep.episodeNumber}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
