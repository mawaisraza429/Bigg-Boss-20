import React, { useState } from 'react';
import { Play, Plus, Star, Info, TrendingUp, Sparkles, ChevronRight, Volume2, VolumeX, CheckCircle, Clock } from 'lucide-react';
import { DRAMA_SHOWS } from '../../data/dramaData';
import { CustomizerSettings, DramaShow } from '../../types';

interface Props {
  settings: CustomizerSettings;
  onSelectShow?: (show: DramaShow) => void;
}

export const Design1KDramaStream: React.FC<Props> = ({ settings, onSelectShow }) => {
  const [selectedGenre, setSelectedGenre] = useState<string>('All');
  const [activeShow, setActiveShow] = useState<DramaShow>(DRAMA_SHOWS[0]);
  const [isMuted, setIsMuted] = useState(true);
  const [isSaved, setIsSaved] = useState(false);
  const [activeTab, setActiveTab] = useState<'episodes' | 'cast' | 'similar'>('episodes');

  const genres = ['All', 'Historical', 'Romance', 'Sci-Fi', 'Action Thriller', 'Mystery'];

  const filteredShows = selectedGenre === 'All'
    ? DRAMA_SHOWS
    : DRAMA_SHOWS.filter(s => s.genre.some(g => g.toLowerCase().includes(selectedGenre.toLowerCase())));

  return (
    <div className={`min-h-screen bg-[#0B0D17] text-slate-100 font-sans selection:bg-violet-500 selection:text-white ${
      settings.layoutDensity === 'compact' ? 'p-2 md:p-4' : settings.layoutDensity === 'spacious' ? 'p-6 md:p-10' : ''
    }`}>
      {/* Top Banner Navigation inside prototype */}
      <header className="sticky top-0 z-40 bg-[#0B0D17]/85 backdrop-blur-md border-b border-violet-900/30 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center space-x-8">
          <div className="flex items-center space-x-2">
            <div className="w-9 h-9 rounded-lg bg-gradient-to-tr from-violet-600 via-rose-500 to-amber-400 p-[2px]">
              <div className="w-full h-full bg-[#0B0D17] rounded-[6px] flex items-center justify-center">
                <Play className="w-4 h-4 fill-violet-400 text-violet-400 ml-0.5" />
              </div>
            </div>
            <span className="text-xl font-black tracking-tight bg-gradient-to-r from-white via-slate-200 to-violet-300 bg-clip-text text-transparent">
              CINE<span className="text-violet-400">VERSE</span>
            </span>
            <span className="text-[10px] uppercase tracking-widest font-bold px-2 py-0.5 bg-violet-500/20 text-violet-300 rounded border border-violet-500/30">
              K-DRAMA +
            </span>
          </div>

          <nav className="hidden md:flex items-center space-x-6 text-sm font-medium text-slate-300">
            <a href="#hero" className="text-violet-400 hover:text-white transition">Home</a>
            <a href="#trending" className="hover:text-white transition">Trending Shows</a>
            <a href="#episodes" className="hover:text-white transition">Episodes</a>
            <a href="#cast" className="hover:text-white transition">Cast & Crew</a>
          </nav>
        </div>

        <div className="flex items-center space-x-4">
          <div className="relative hidden sm:block">
            <input
              type="text"
              placeholder="Search dramas, actors..."
              className="bg-slate-900/80 border border-slate-800 rounded-full px-4 py-1.5 text-xs text-slate-200 focus:outline-none focus:border-violet-500 w-48 md:w-64"
            />
          </div>
          <button className="bg-violet-600 hover:bg-violet-500 text-white text-xs font-semibold px-4 py-2 rounded-full transition shadow-lg shadow-violet-900/40 flex items-center space-x-1.5">
            <Sparkles className="w-3.5 h-3.5" />
            <span>VIP Pass</span>
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <section id="hero" className="relative w-full h-[550px] md:h-[650px] overflow-hidden rounded-2xl md:rounded-3xl border border-violet-900/30 my-4">
        {/* Background Banner Image */}
        <img
          src={activeShow.bannerImage}
          alt={activeShow.title}
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover object-center transform scale-105 transition-all duration-700 filter brightness-90"
        />

        {/* Gradient Overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B0D17] via-[#0B0D17]/60 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B0D17] via-[#0B0D17]/80 to-transparent w-full md:w-2/3" />

        {/* Content Container */}
        <div className="absolute inset-0 p-6 md:p-12 flex flex-col justify-end max-w-3xl">
          {/* Badges */}
          <div className="flex flex-wrap items-center gap-2 mb-3">
            <span className="bg-rose-600 text-white font-bold text-[11px] uppercase tracking-wider px-2.5 py-1 rounded-md flex items-center gap-1 shadow-md">
              <TrendingUp className="w-3 h-3" /> #{activeShow.trendingRank || 1} IN K-DRAMA
            </span>
            <span className="bg-amber-400/20 text-amber-300 border border-amber-400/40 font-bold text-xs px-2.5 py-0.5 rounded-md flex items-center gap-1">
              <Star className="w-3 h-3 fill-amber-400" /> {activeShow.rating} Rating
            </span>
            <span className="bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-semibold text-xs px-2.5 py-0.5 rounded-md">
              {activeShow.matchScore}% Match
            </span>
            <span className="text-slate-400 text-xs font-medium">
              {activeShow.year} • {activeShow.episodesCount} Episodes
            </span>
          </div>

          {/* Korean Title Subhead */}
          {activeShow.koreanTitle && (
            <span className="text-violet-400 font-medium text-lg tracking-widest mb-1">
              {activeShow.koreanTitle}
            </span>
          )}

          {/* Title */}
          <h1 className="text-3xl md:text-5xl lg:text-6xl font-black text-white tracking-tight mb-4 leading-none">
            {activeShow.title}
          </h1>

          {/* Synopsis */}
          <p className="text-slate-300 text-sm md:text-base line-clamp-3 mb-6 font-normal max-w-xl leading-relaxed">
            {activeShow.synopsis}
          </p>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={() => onSelectShow?.(activeShow)}
              className="bg-gradient-to-r from-violet-600 to-rose-600 hover:from-violet-500 hover:to-rose-500 text-white font-bold px-6 py-3 rounded-xl flex items-center gap-2 shadow-xl shadow-violet-900/50 hover:scale-105 transition transform cursor-pointer"
            >
              <Play className="w-5 h-5 fill-white" />
              <span>Watch Ep 1 Now</span>
            </button>

            <button
              onClick={() => setIsSaved(!isSaved)}
              className={`px-5 py-3 rounded-xl border flex items-center gap-2 font-semibold text-sm transition ${
                isSaved
                  ? 'bg-emerald-600/30 border-emerald-500/50 text-emerald-300'
                  : 'bg-slate-900/80 border-slate-700/80 hover:bg-slate-800 text-slate-200'
              }`}
            >
              {isSaved ? <CheckCircle className="w-4 h-4 text-emerald-400" /> : <Plus className="w-4 h-4" />}
              <span>{isSaved ? 'In Watchlist' : 'Add Watchlist'}</span>
            </button>

            <button
              onClick={() => setIsMuted(!isMuted)}
              className="p-3 bg-slate-900/80 border border-slate-700/80 rounded-xl text-slate-300 hover:text-white transition"
              title={isMuted ? 'Unmute Audio' : 'Mute Audio'}
            >
              {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4 text-violet-400" />}
            </button>
          </div>
        </div>
      </section>

      {/* Genre Filter Ribbon */}
      <section className="my-8">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold text-white flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-violet-500" /> Explore by Genre
          </h2>
          <span className="text-xs text-slate-400">Showing {filteredShows.length} titles</span>
        </div>

        <div className="flex items-center space-x-2 overflow-x-auto pb-2 scrollbar-none">
          {genres.map(genre => (
            <button
              key={genre}
              onClick={() => setSelectedGenre(genre)}
              className={`px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition border ${
                selectedGenre === genre
                  ? 'bg-violet-600 border-violet-500 text-white shadow-lg shadow-violet-950'
                  : 'bg-slate-900/60 border-slate-800 text-slate-400 hover:text-white hover:border-slate-700'
              }`}
            >
              {genre}
            </button>
          ))}
        </div>
      </section>

      {/* Show Selection Carousel Grid */}
      <section id="trending" className="my-8">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <span>🔥 Trending Series Selection</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {filteredShows.map(show => (
            <div
              key={show.id}
              onClick={() => setActiveShow(show)}
              className={`group relative rounded-2xl overflow-hidden cursor-pointer border transition-all duration-300 ${
                activeShow.id === show.id
                  ? 'border-violet-500 ring-2 ring-violet-500/40 shadow-2xl shadow-violet-950 scale-[1.02]'
                  : 'border-slate-800/80 bg-slate-900/40 hover:border-slate-700 hover:scale-[1.01]'
              }`}
            >
              <div className="aspect-[16/9] w-full overflow-hidden relative">
                <img
                  src={show.bannerImage}
                  alt={show.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B0D17] via-[#0B0D17]/40 to-transparent" />
                <div className="absolute top-3 left-3 bg-rose-600/90 text-white font-bold text-[10px] px-2 py-0.5 rounded">
                  RANK #{show.trendingRank || 1}
                </div>
                <div className="absolute bottom-3 right-3 bg-black/70 backdrop-blur-md px-2 py-1 rounded text-amber-300 font-bold text-xs flex items-center gap-1">
                  <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                  {show.rating}
                </div>
              </div>

              <div className="p-4">
                <h3 className="font-bold text-base text-white group-hover:text-violet-300 transition line-clamp-1">
                  {show.title}
                </h3>
                <p className="text-xs text-slate-400 line-clamp-2 mt-1">
                  {show.synopsis}
                </p>
                <div className="flex items-center justify-between mt-3 text-xs text-slate-400">
                  <span className="text-violet-400 font-medium">{show.genre.join(', ')}</span>
                  <span>{show.episodesCount} Eps</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Episode List & Cast Tabs */}
      <section id="episodes" className="my-10 bg-slate-900/50 border border-slate-800/80 rounded-2xl p-6">
        <div className="flex items-center space-x-6 border-b border-slate-800 pb-4 mb-6">
          <button
            onClick={() => setActiveTab('episodes')}
            className={`font-bold text-sm transition pb-2 relative ${
              activeTab === 'episodes' ? 'text-violet-400 border-b-2 border-violet-500' : 'text-slate-400 hover:text-white'
            }`}
          >
            Episodes ({activeShow.episodes?.length || 0})
          </button>
          <button
            onClick={() => setActiveTab('cast')}
            className={`font-bold text-sm transition pb-2 relative ${
              activeTab === 'cast' ? 'text-violet-400 border-b-2 border-violet-500' : 'text-slate-400 hover:text-white'
            }`}
          >
            Star Cast ({activeShow.cast.length})
          </button>
        </div>

        {activeTab === 'episodes' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {(activeShow.episodes || []).map(ep => (
              <div
                key={ep.number}
                className="flex items-center gap-4 bg-slate-950/60 p-3 rounded-xl border border-slate-800/80 hover:border-violet-600/50 transition group cursor-pointer"
                onClick={() => onSelectShow?.(activeShow)}
              >
                <div className="relative w-28 h-18 rounded-lg overflow-hidden shrink-0">
                  <img src={ep.thumbnail} alt={ep.title} referrerPolicy="no-referrer" className="w-full h-full object-cover group-hover:scale-105 transition" />
                  <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                    <Play className="w-6 h-6 text-white opacity-80 group-hover:opacity-100 group-hover:scale-110 transition" />
                  </div>
                  <span className="absolute bottom-1 right-1 bg-black/80 text-[10px] text-slate-200 px-1 rounded flex items-center gap-0.5">
                    <Clock className="w-2.5 h-2.5" /> {ep.duration}
                  </span>
                </div>

                <div className="flex-1 min-w-0">
                  <span className="text-violet-400 text-xs font-bold uppercase tracking-wider">Episode {ep.number}</span>
                  <h4 className="text-white font-semibold text-sm truncate mt-0.5 group-hover:text-violet-300">{ep.title}</h4>
                  <p className="text-slate-400 text-xs line-clamp-2 mt-1">{ep.summary}</p>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'cast' && (
          <div id="cast" className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            {activeShow.cast.map((actor, idx) => (
              <div key={idx} className="flex items-center gap-3 bg-slate-950/60 p-3 rounded-xl border border-slate-800">
                <img src={actor.avatar} alt={actor.name} referrerPolicy="no-referrer" className="w-12 h-12 rounded-full object-cover border border-violet-500/40" />
                <div>
                  <h4 className="text-white font-bold text-xs">{actor.name}</h4>
                  <p className="text-violet-400 text-[11px]">{actor.role}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};
