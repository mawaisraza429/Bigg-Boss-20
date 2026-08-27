import React, { useState } from 'react';
import { Tv, Star, Search, Filter, Play, Bookmark, Users } from 'lucide-react';
import { SerialShow, ChannelId } from '../types';
import { CHANNELS } from '../data/desiSerialsData';
import { ChannelLogo } from './ChannelLogos';

interface SerialsCatalogViewProps {
  serials: SerialShow[];
  onSelectSerial: (serial: SerialShow) => void;
  bookmarkedIds: string[];
  onToggleBookmark: (serialId: string) => void;
}

export const SerialsCatalogView: React.FC<SerialsCatalogViewProps> = ({
  serials,
  onSelectSerial,
  bookmarkedIds,
  onToggleBookmark,
}) => {
  const [selectedChannel, setSelectedChannel] = useState<ChannelId>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filtered = serials.filter(s => {
    const matchesChannel = selectedChannel === 'all' || s.channelId === selectedChannel;
    const matchesQuery = s.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
      (s.hindiTitle && s.hindiTitle.includes(searchQuery));
    return matchesChannel && matchesQuery;
  });

  return (
    <div className="space-y-6 py-6 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Header Banner */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-xl">
        <div>
          <span className="bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 text-xs font-black uppercase px-3 py-1 rounded-full tracking-wider">
            📺 TV SHOWS & SERIALS DIRECTORY
          </span>
          <h1 className="text-2xl sm:text-3xl font-black text-white mt-2">
            Browse All Indian TV Shows
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-1 max-w-xl">
            Explore complete archives, cast information, air times, and full episode collections across all leading TV networks.
          </p>
        </div>

        {/* Search */}
        <div className="relative w-full md:w-72">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search TV serial..."
            className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-10 pr-4 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500"
          />
        </div>
      </div>

      {/* Channel Filters */}
      <div className="flex items-center gap-2 overflow-x-auto scrollbar-none pb-2">
        {CHANNELS.map(ch => (
          <button
            key={ch.id}
            onClick={() => setSelectedChannel(ch.id)}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap flex items-center gap-2 border ${
              selectedChannel === ch.id
                ? 'bg-rose-600 text-white shadow-lg shadow-rose-600/30 border-rose-500'
                : 'bg-slate-900 text-slate-300 hover:bg-slate-800 border-slate-800'
            }`}
          >
            {ch.id !== 'all' ? (
              <div className="w-5 h-5 rounded bg-white/10 dark:bg-slate-950 p-0.5 flex items-center justify-center shrink-0">
                <ChannelLogo channelId={ch.id} size="sm" className="w-4 h-4" />
              </div>
            ) : (
              <span className="w-2 h-2 rounded-full" style={{ backgroundColor: ch.brandColor }} />
            )}
            {ch.name}
          </button>
        ))}
      </div>

      {/* Grid of Serials */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
        {filtered.map(serial => {
          const isSaved = bookmarkedIds.includes(serial.id);
          return (
            <div
              key={serial.id}
              className="bg-slate-900 border border-slate-800 hover:border-slate-700 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 flex flex-col group cursor-pointer"
              onClick={() => onSelectSerial(serial)}
            >
              {/* Poster */}
              <div className="relative aspect-[3/4] overflow-hidden bg-slate-950">
                <img
                  src={serial.posterImage}
                  alt={serial.title}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />

                {/* Rating Badge */}
                <div className="absolute top-3 left-3 bg-slate-950/80 backdrop-blur text-amber-400 text-[10px] font-extrabold px-2 py-0.5 rounded border border-amber-500/30 flex items-center gap-1">
                  <Star className="w-3 h-3 fill-amber-400 text-amber-400" /> {serial.rating}
                </div>

                {/* Bookmark */}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onToggleBookmark(serial.id);
                  }}
                  className={`absolute top-3 right-3 p-1.5 rounded-lg transition-colors ${
                    isSaved ? 'bg-rose-600 text-white' : 'bg-slate-950/80 text-slate-300 hover:text-white'
                  }`}
                >
                  <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-white' : ''}`} />
                </button>

                {/* Bottom Channel Label */}
                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-[10px] text-slate-200">
                  <span className="bg-red-600 px-2 py-0.5 rounded font-black uppercase">
                    {serial.channelName}
                  </span>
                  <span className="bg-slate-950/80 px-2 py-0.5 rounded font-medium text-slate-300">
                    {serial.totalEpisodes}+ Ep
                  </span>
                </div>
              </div>

              {/* Body */}
              <div className="p-4 flex-1 flex flex-col justify-between space-y-2">
                <div>
                  <h3 className="font-extrabold text-white text-base group-hover:text-rose-400 transition-colors line-clamp-1">
                    {serial.title}
                  </h3>
                  {serial.hindiTitle && (
                    <p className="text-xs text-rose-400 font-bold">{serial.hindiTitle}</p>
                  )}
                  <p className="text-xs text-slate-400 line-clamp-2 mt-1 leading-relaxed">
                    {serial.synopsis}
                  </p>
                </div>

                <div className="pt-2 border-t border-slate-800 text-[11px] text-slate-400 flex items-center justify-between">
                  <span>{serial.airTime.split('@')[0]}</span>
                  <span className="text-emerald-400 font-bold">{serial.status}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
