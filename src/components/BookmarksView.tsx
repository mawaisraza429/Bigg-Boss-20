import React from 'react';
import { Bookmark, Play, Trash2, Tv, Sparkles } from 'lucide-react';
import { SerialShow, Episode } from '../types';

interface BookmarksViewProps {
  bookmarkedSerials: SerialShow[];
  episodes: Episode[];
  onOpenEpisode: (episode: Episode) => void;
  onRemoveBookmark: (serialId: string) => void;
  onBrowseAll: () => void;
}

export const BookmarksView: React.FC<BookmarksViewProps> = ({
  bookmarkedSerials,
  episodes,
  onOpenEpisode,
  onRemoveBookmark,
  onBrowseAll,
}) => {
  return (
    <div className="space-y-6 py-6 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-xl">
        <div>
          <span className="bg-rose-500/20 text-rose-300 border border-rose-500/30 text-xs font-black uppercase px-3 py-1 rounded-full tracking-wider flex items-center gap-1.5 w-fit">
            <Bookmark className="w-3.5 h-3.5 fill-rose-300" /> YOUR WATCHLIST
          </span>
          <h1 className="text-2xl sm:text-3xl font-black text-white mt-2">
            Saved Serials & Favorites
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-1 max-w-xl">
            Quick access to your bookmarked Indian TV shows and their latest uploaded daily episodes.
          </p>
        </div>

        <button
          onClick={onBrowseAll}
          className="px-5 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold transition-all shadow-lg shadow-rose-600/30"
        >
          Explore More Shows
        </button>
      </div>

      {bookmarkedSerials.length === 0 ? (
        <div className="bg-slate-900/50 border border-slate-800 rounded-3xl p-12 text-center space-y-4">
          <div className="w-16 h-16 rounded-full bg-slate-800 text-slate-500 flex items-center justify-center mx-auto">
            <Bookmark className="w-8 h-8" />
          </div>
          <h3 className="text-lg font-bold text-white">Your Watchlist is Empty</h3>
          <p className="text-xs text-slate-400 max-w-md mx-auto">
            Bookmark your favorite TV shows like Anupamaa, YRKKH, or Bigg Boss to quickly catch up on daily uploads!
          </p>
          <button
            onClick={onBrowseAll}
            className="px-6 py-3 rounded-xl bg-gradient-to-r from-red-600 to-rose-600 text-white text-xs font-extrabold shadow-lg"
          >
            Browse TV Serials Catalog
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {bookmarkedSerials.map((show) => {
            const latestEp = episodes.find(e => e.serialId === show.id) || episodes[0];
            return (
              <div
                key={show.id}
                className="bg-slate-900 border border-slate-800 rounded-2xl p-4 flex gap-4 shadow-lg hover:border-slate-700 transition-all group relative"
              >
                <img
                  src={show.posterImage}
                  alt={show.title}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="w-24 h-32 object-cover rounded-xl border border-slate-800 shrink-0"
                />

                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <span className="bg-red-600 text-white text-[9px] font-black uppercase px-2 py-0.5 rounded">
                      {show.channelName}
                    </span>
                    <h3 className="text-base font-extrabold text-white mt-1 group-hover:text-rose-400 transition-colors">
                      {show.title}
                    </h3>
                    <p className="text-xs text-slate-400 line-clamp-2 mt-1">
                      {show.synopsis}
                    </p>
                  </div>

                  <div className="flex items-center gap-2 pt-2 border-t border-slate-800">
                    <button
                      onClick={() => onOpenEpisode(latestEp)}
                      className="flex-1 py-2.5 rounded-2xl bg-red-600 hover:bg-red-700 text-white text-xs font-extrabold flex items-center justify-center gap-2 transition-colors shadow-md cursor-pointer"
                    >
                      <Play className="w-3.5 h-3.5 fill-white text-white" /> Watch Episode
                    </button>

                    <button
                      onClick={() => onRemoveBookmark(show.id)}
                      className="p-1.5 rounded-lg bg-slate-800 hover:bg-rose-950 text-slate-400 hover:text-rose-400 border border-slate-700 transition-colors"
                      title="Remove from Watchlist"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
