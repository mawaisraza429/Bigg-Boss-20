import React, { useState } from 'react';
import { FileText, Calendar, Sparkles, Star, ChevronRight, Search } from 'lucide-react';
import { Episode, ChannelId } from '../types';

interface WrittenUpdatesViewProps {
  episodes: Episode[];
  onOpenEpisode: (episode: Episode) => void;
}

export const WrittenUpdatesView: React.FC<WrittenUpdatesViewProps> = ({
  episodes,
  onOpenEpisode,
}) => {
  const [filterQuery, setFilterQuery] = useState('');

  const filtered = episodes.filter(ep => 
    ep.serialTitle.toLowerCase().includes(filterQuery.toLowerCase()) ||
    ep.writtenUpdate.headline.toLowerCase().includes(filterQuery.toLowerCase())
  );

  return (
    <div className="space-y-6 py-6 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Title & Intro */}
      <div className="bg-gradient-to-r from-slate-900 via-rose-950/40 to-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div>
          <span className="bg-amber-500/20 text-amber-300 border border-amber-500/30 text-xs font-black uppercase px-3 py-1 rounded-full tracking-wider">
            ⚡ DAILY WRITTEN RECAPS
          </span>
          <h1 className="text-2xl sm:text-3xl font-black text-white mt-2">
            Desi Serials Written Updates & Spoilers
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-1 max-w-xl">
            Read complete written episode updates, plot twists, and upcoming precap spoilers for Star Plus, Colors TV, Zee TV, Sony TV and SAB TV shows.
          </p>
        </div>

        {/* Filter Input */}
        <div className="relative w-full md:w-72">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
          <input
            type="text"
            value={filterQuery}
            onChange={(e) => setFilterQuery(e.target.value)}
            placeholder="Filter by serial name..."
            className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-10 pr-4 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-rose-500"
          />
        </div>
      </div>

      {/* Recaps Feed */}
      <div className="space-y-4">
        {filtered.map((ep) => (
          <article
            key={ep.id}
            onClick={() => onOpenEpisode(ep)}
            className="bg-slate-900 border border-slate-800 hover:border-rose-500/50 rounded-2xl p-5 shadow-lg hover:shadow-2xl transition-all cursor-pointer group flex flex-col md:flex-row items-start md:items-center justify-between gap-6"
          >
            <div className="flex items-start gap-4 flex-1">
              <img
                src={ep.thumbnail}
                alt={ep.serialTitle}
                loading="lazy"
                referrerPolicy="no-referrer"
                className="w-28 h-20 sm:w-36 sm:h-24 object-cover rounded-xl border border-slate-800 group-hover:scale-105 transition-transform"
              />
              <div className="space-y-1.5 flex-1">
                <div className="flex items-center gap-2">
                  <span className="bg-red-600 text-white text-[10px] font-black uppercase px-2 py-0.5 rounded">
                    {ep.channelName}
                  </span>
                  <span className="text-xs text-rose-400 font-bold">
                    Episode {ep.episodeNumber}
                  </span>
                  <span className="text-slate-500">•</span>
                  <span className="text-xs text-slate-400 flex items-center gap-1">
                    <Calendar className="w-3 h-3 text-slate-400" /> {ep.airDate}
                  </span>
                </div>

                <h3 className="text-base sm:text-lg font-extrabold text-white group-hover:text-rose-400 transition-colors">
                  {ep.serialTitle}: {ep.writtenUpdate.headline}
                </h3>

                <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed">
                  {ep.writtenUpdate.fullRecapParagraphs[0]}
                </p>
              </div>
            </div>

            <div className="shrink-0 flex items-center gap-2 self-end md:self-center">
              <span className="text-xs font-bold text-amber-400 bg-amber-500/10 px-3 py-2 rounded-xl border border-amber-500/20 flex items-center gap-1 group-hover:bg-rose-600 group-hover:text-white group-hover:border-rose-500 transition-colors">
                <FileText className="w-4 h-4" /> Read Full Written Recap <ChevronRight className="w-4 h-4" />
              </span>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
};
