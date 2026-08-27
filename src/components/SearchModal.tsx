import React, { useState, useEffect, useRef } from 'react';
import { Search, X, Play, FileText, Tv, Star, ArrowRight } from 'lucide-react';
import { Episode, SerialShow } from '../types';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  episodes: Episode[];
  serials: SerialShow[];
  onSelectEpisode: (episode: Episode) => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({
  isOpen,
  onClose,
  episodes,
  serials,
  onSelectEpisode,
}) => {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
      setTimeout(() => inputRef.current?.focus(), 100);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const matchedEpisodes = episodes.filter(e => 
    e.serialTitle.toLowerCase().includes(query.toLowerCase()) ||
    e.channelName.toLowerCase().includes(query.toLowerCase()) ||
    e.writtenUpdate.headline.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div 
      className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-start justify-center p-4 pt-16 sm:pt-24"
      role="dialog"
      aria-modal="true"
      aria-label="Search TV Serials and Episodes"
    >
      <div className="bg-slate-900 border border-slate-800 rounded-3xl w-full max-w-2xl shadow-2xl overflow-hidden flex flex-col max-h-[80vh]">
        {/* Search Header Input */}
        <div className="p-4 border-b border-slate-800 flex items-center gap-3">
          <Search className="w-5 h-5 text-rose-500 shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search TV serial (e.g., Anupamaa, YRKKH, CID, Bigg Boss)..."
            className="w-full bg-transparent text-white placeholder-slate-500 text-sm focus:outline-none"
            aria-label="Search shows query"
          />
          <button
            onClick={onClose}
            className="p-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition-colors"
            aria-label="Close search modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Results List */}
        <div className="p-4 overflow-y-auto space-y-3 flex-1">
          {query.trim() === '' ? (
            <div className="text-center py-8 text-slate-500 text-xs">
              Type to search Indian TV serials, written updates & episodes...
            </div>
          ) : matchedEpisodes.length === 0 ? (
            <div className="text-center py-8 text-slate-400 text-xs">
              No matching shows found for "{query}".
            </div>
          ) : (
            matchedEpisodes.map((ep) => (
              <div
                key={ep.id}
                onClick={() => {
                  onSelectEpisode(ep);
                  onClose();
                }}
                className="p-3 bg-slate-950/80 hover:bg-slate-800 border border-slate-800 rounded-2xl flex items-center gap-4 cursor-pointer transition-all group"
              >
                <img src={ep.thumbnail} alt={ep.serialTitle} className="w-20 h-14 object-cover rounded-xl border border-slate-800 shrink-0" />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="bg-red-600 text-white text-[9px] font-black uppercase px-1.5 py-0.2 rounded">
                      {ep.channelName}
                    </span>
                    <span className="text-xs text-rose-400 font-bold">Ep {ep.episodeNumber}</span>
                  </div>
                  <h4 className="text-sm font-bold text-white group-hover:text-rose-400 transition-colors truncate mt-0.5">
                    {ep.serialTitle}
                  </h4>
                </div>
                <div className="w-8 h-8 rounded-full bg-slate-800 group-hover:bg-rose-600 text-slate-300 group-hover:text-white flex items-center justify-center shrink-0 transition-colors">
                  <Play className="w-4 h-4 fill-current ml-0.5" />
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
