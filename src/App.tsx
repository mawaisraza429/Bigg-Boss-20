import React, { useState, useEffect, useCallback } from 'react';
import { ActiveTab, ChannelId, Episode, SerialShow } from './types';
import { CHANNELS, SERIAL_SHOWS, RECENT_EPISODES } from './data/desiSerialsData';
import { Navbar } from './components/Navbar';
import { HeroBanner } from './components/HeroBanner';
import { EpisodeCard } from './components/EpisodeCard';
import { WrittenUpdatesView } from './components/WrittenUpdatesView';
import { SerialsCatalogView } from './components/SerialsCatalogView';
import { BookmarksView } from './components/BookmarksView';
import { SearchModal } from './components/SearchModal';
import { WordPressThemeModal } from './components/WordPressThemeModal';
import { SingleEpisodePostView } from './components/SingleEpisodePostView';
import { Footer } from './components/Footer';
import { SEOHead } from './components/SEOHead';
import { Flame, Clock, Calendar, Sparkles, Filter, ShieldCheck, ChevronRight, Tv, Loader2, Play } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('home');
  const [selectedChannel, setSelectedChannel] = useState<ChannelId>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchModalOpen, setIsSearchModalOpen] = useState(false);
  const [isWordPressModalOpen, setIsWordPressModalOpen] = useState(false);
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [isPageLoading, setIsPageLoading] = useState(false);

  // Video Player / Single Episode Post State
  const [activeEpisode, setActiveEpisode] = useState<Episode>(RECENT_EPISODES[0]);

  // Deep Link URL sync on initial load and popstate
  useEffect(() => {
    const parseUrlParams = () => {
      const params = new URLSearchParams(window.location.search);
      const episodeParam = params.get('episode');
      const tabParam = params.get('tab') as ActiveTab;
      const channelParam = params.get('channel') as ChannelId;
      const searchParam = params.get('search');

      if (episodeParam) {
        const found = RECENT_EPISODES.find(e => e.id === episodeParam || e.serialId === episodeParam);
        if (found) {
          setActiveEpisode(found);
          setActiveTab('single-post');
          return;
        }
      }

      if (tabParam && ['home', 'latest-episodes', 'written-updates', 'serials-directory', 'bookmarks'].includes(tabParam)) {
        setActiveTab(tabParam);
      }

      if (channelParam && CHANNELS.some(c => c.id === channelParam)) {
        setSelectedChannel(channelParam);
      }

      if (searchParam) {
        setSearchQuery(searchParam);
      }
    };

    parseUrlParams();
    window.addEventListener('popstate', parseUrlParams);
    return () => window.removeEventListener('popstate', parseUrlParams);
  }, []);

  // Update browser address URL state without page reload
  const updateUrlState = useCallback((tab: ActiveTab, ep?: Episode, channel?: ChannelId, query?: string) => {
    try {
      const url = new URL(window.location.href);
      url.search = '';
      if (tab === 'single-post' && ep) {
        url.searchParams.set('episode', ep.id);
      } else if (tab !== 'home') {
        url.searchParams.set('tab', tab);
      }
      if (channel && channel !== 'all') {
        url.searchParams.set('channel', channel);
      }
      if (query && query.trim()) {
        url.searchParams.set('search', query.trim());
      }
      window.history.pushState({}, '', url.toString());
    } catch (e) {
      console.warn('URL pushState error:', e);
    }
  }, []);

  const handleOpenEpisode = (ep: Episode) => {
    setActiveEpisode(ep);
    setActiveTab('single-post');
    updateUrlState('single-post', ep, selectedChannel);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigateHome = () => {
    setIsPageLoading(true);
    setActiveTab('home');
    setSelectedChannel('all');
    setSearchQuery('');
    updateUrlState('home', undefined, 'all');
    setTimeout(() => {
      setIsPageLoading(false);
    }, 400);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Watchlist / Bookmarks Persistence
  const [bookmarkedIds, setBookmarkedIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('desiserials_bookmarks');
      return saved ? JSON.parse(saved) : ['anupamaa', 'bigg-boss', 'taarak-mehta'];
    } catch {
      return ['anupamaa', 'bigg-boss', 'taarak-mehta'];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('desiserials_bookmarks', JSON.stringify(bookmarkedIds));
    } catch (e) {
      console.error('Failed to persist bookmarks:', e);
    }
  }, [bookmarkedIds]);

  const toggleBookmark = (serialId: string) => {
    setBookmarkedIds(prev =>
      prev.includes(serialId)
        ? prev.filter(id => id !== serialId)
        : [...prev, serialId]
    );
  };

  const toggleTheme = () => {
    setTheme(prev => (prev === 'dark' ? 'light' : 'dark'));
  };

  // Filter episodes based on channel selection & search
  const filteredEpisodes = RECENT_EPISODES.filter(ep => {
    const matchesChannel = selectedChannel === 'all' || ep.channelId === selectedChannel;
    const matchesSearch = searchQuery === '' || 
      ep.serialTitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ep.channelName.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesChannel && matchesSearch;
  });

  const featuredEpisode = RECENT_EPISODES[0];
  const featuredShow = SERIAL_SHOWS.find(s => s.id === featuredEpisode.serialId) || SERIAL_SHOWS[0];
  const activeShow = SERIAL_SHOWS.find(s => s.id === activeEpisode.serialId) || SERIAL_SHOWS[0];

  const bookmarkedSerials = SERIAL_SHOWS.filter(s => bookmarkedIds.includes(s.id));

  return (
    <div className={`min-h-screen font-sans selection:bg-rose-500 selection:text-white transition-colors duration-300 ${
      theme === 'dark' ? 'bg-[#060A13] text-slate-100' : 'bg-slate-50 text-slate-900'
    }`}>
      {/* Dynamic Technical SEO Head & JSON-LD Structured Data */}
      <SEOHead
        activeTab={activeTab}
        activeEpisode={activeEpisode}
        activeShow={activeShow}
        selectedChannel={selectedChannel}
        searchQuery={searchQuery}
      />

      {/* 1. Global Header Navigation */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={(tab) => {
          setActiveTab(tab);
          updateUrlState(tab, undefined, selectedChannel);
        }}
        selectedChannel={selectedChannel}
        setSelectedChannel={(ch) => {
          setSelectedChannel(ch);
          if (activeTab === 'single-post') {
            setActiveTab('home');
          }
          updateUrlState(activeTab === 'single-post' ? 'home' : activeTab, undefined, ch);
        }}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        openSearchModal={() => setIsSearchModalOpen(true)}
        theme={theme}
        toggleTheme={toggleTheme}
        bookmarkedCount={bookmarkedIds.length}
        onNavigateHome={handleNavigateHome}
      />

      {/* Loading Transition State */}
      {isPageLoading ? (
        <div className="min-h-[60vh] flex flex-col items-center justify-center gap-3">
          <Loader2 className="w-8 h-8 text-rose-500 animate-spin" />
          <span className="text-xs text-slate-400 font-bold uppercase tracking-wider">Loading Content...</span>
        </div>
      ) : (
        /* Main Content View */
        <main className="min-h-[75vh] py-2 sm:py-4">
          
          {/* =========================================================================
              VIEW 1: SINGLE EPISODE / VIDEO POST VIEW (Exact match to screenshot)
             ========================================================================= */}
          {activeTab === 'single-post' && (
            <SingleEpisodePostView
              episode={activeEpisode}
              serialShow={activeShow}
              allEpisodes={RECENT_EPISODES}
              onSelectEpisode={(ep) => handleOpenEpisode(ep)}
              onBackToHome={handleNavigateHome}
              isBookmarked={bookmarkedIds.includes(activeEpisode.serialId)}
              onToggleBookmark={toggleBookmark}
            />
          )}

          {/* =========================================================================
              VIEW 2: MAIN HOME PAGE
             ========================================================================= */}
          {activeTab === 'home' && (
            <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 space-y-8 animate-fadeIn">
              {/* Accessible Semantic H1 for Search Engines (Visually Hidden, Zero Layout Impact) */}
              <h1 className="sr-only">DesiSerials - Watch HD Indian TV Serials, Episodes &amp; Written Updates</h1>
              
              {/* Featured Today Primetime Hero Banner */}
              <HeroBanner
                featuredEpisode={featuredEpisode}
                serialShow={featuredShow}
                onWatchEpisode={(ep) => handleOpenEpisode(ep)}
                onOpenWrittenUpdate={(ep) => handleOpenEpisode(ep)}
              />

              {/* Today's Uploaded Episodes Grid Section */}
              <section className="space-y-4">
                <div className="flex items-center justify-between flex-wrap gap-3 pb-2 border-b border-slate-800/80">
                  <div className="flex items-center gap-2.5">
                    <div className="w-2.5 h-6 bg-red-600 rounded-full" />
                    <h2 className="text-lg sm:text-xl font-black text-white uppercase tracking-tight flex items-center gap-2">
                      <span>Today's Uploaded Episodes</span>
                      <span className="text-xs bg-red-600/20 text-red-400 px-2 py-0.5 rounded-full border border-red-500/30">
                        HD 1080p
                      </span>
                    </h2>
                  </div>

                  <button
                    onClick={() => setActiveTab('latest-episodes')}
                    className="text-xs text-rose-400 hover:text-rose-300 font-bold flex items-center gap-1 transition-colors cursor-pointer"
                  >
                    <span>View All Episodes ({RECENT_EPISODES.length})</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>

                {/* Episodes Cards Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5">
                  {filteredEpisodes.map((ep) => (
                    <EpisodeCard
                      key={ep.id}
                      episode={ep}
                      onWatch={(episode) => handleOpenEpisode(episode)}
                      onReadWrittenUpdate={(episode) => handleOpenEpisode(episode)}
                      isBookmarked={bookmarkedIds.includes(ep.serialId)}
                      onToggleBookmark={toggleBookmark}
                    />
                  ))}
                </div>
              </section>

              {/* Trending Serials Carousel / Grid */}
              <section className="space-y-4 pt-4">
                <div className="flex items-center justify-between pb-2 border-b border-slate-800/80">
                  <div className="flex items-center gap-2.5">
                    <div className="w-2.5 h-6 bg-rose-600 rounded-full" />
                    <h2 className="text-lg sm:text-xl font-black text-white uppercase tracking-tight flex items-center gap-2">
                      <Flame className="w-5 h-5 text-rose-500" />
                      <span>Trending Hindi Serials</span>
                    </h2>
                  </div>

                  <button
                    onClick={() => setActiveTab('serials-directory')}
                    className="text-xs text-rose-400 hover:text-rose-300 font-bold flex items-center gap-1 transition-colors cursor-pointer"
                  >
                    <span>Full Directory</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3 sm:gap-4">
                  {SERIAL_SHOWS.slice(0, 6).map((show) => {
                    const showEp = RECENT_EPISODES.find(e => e.serialId === show.id) || RECENT_EPISODES[0];
                    return (
                      <div
                        key={show.id}
                        onClick={() => handleOpenEpisode(showEp)}
                        className="group cursor-pointer space-y-2 bg-[#0B1120] border border-slate-800 hover:border-rose-500/50 p-2 rounded-2xl transition-all hover:scale-102"
                      >
                        <div className="relative aspect-[3/4] rounded-xl overflow-hidden bg-slate-900">
                          <img
                            src={show.posterImage}
                            alt={show.title}
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-80" />
                          <div className="absolute bottom-2 left-2 right-2">
                            <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded bg-red-600 text-white">
                              {show.channelName}
                            </span>
                          </div>
                        </div>
                        <h4 className="text-xs font-black text-white group-hover:text-rose-400 truncate">
                          {show.title}
                        </h4>
                        <p className="text-[11px] text-slate-400 truncate">
                          {show.airTime}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </section>

            </div>
          )}

          {/* =========================================================================
              VIEW 3: LATEST EPISODES
             ========================================================================= */}
          {activeTab === 'latest-episodes' && (
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 animate-fadeIn">
              <div className="flex items-center justify-between flex-wrap gap-4 pb-4 border-b border-slate-800">
                <h1 className="text-2xl font-black text-white">Latest Serial Episodes</h1>
                <span className="text-xs text-slate-400 font-semibold">{filteredEpisodes.length} Episodes Available</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5">
                {filteredEpisodes.map((ep) => (
                  <EpisodeCard
                    key={ep.id}
                    episode={ep}
                    onWatch={(episode) => handleOpenEpisode(episode)}
                    onReadWrittenUpdate={(episode) => handleOpenEpisode(episode)}
                    isBookmarked={bookmarkedIds.includes(ep.serialId)}
                    onToggleBookmark={toggleBookmark}
                  />
                ))}
              </div>
            </div>
          )}

          {/* =========================================================================
              VIEW 4: WRITTEN UPDATES
             ========================================================================= */}
          {activeTab === 'written-updates' && (
            <WrittenUpdatesView
              episodes={RECENT_EPISODES}
              onOpenEpisode={(ep) => handleOpenEpisode(ep)}
            />
          )}

          {/* =========================================================================
              VIEW 5: SERIALS CATALOG
             ========================================================================= */}
          {activeTab === 'serials-directory' && (
            <SerialsCatalogView
              serials={SERIAL_SHOWS}
              onSelectSerial={(show) => {
                const ep = RECENT_EPISODES.find(e => e.serialId === show.id) || RECENT_EPISODES[0];
                handleOpenEpisode(ep);
              }}
              bookmarkedIds={bookmarkedIds}
              onToggleBookmark={toggleBookmark}
            />
          )}

          {/* =========================================================================
              VIEW 6: WATCHLIST / BOOKMARKS
             ========================================================================= */}
          {activeTab === 'bookmarks' && (
            <BookmarksView
              bookmarkedSerials={bookmarkedSerials}
              episodes={RECENT_EPISODES}
              onOpenEpisode={(ep) => handleOpenEpisode(ep)}
              onRemoveBookmark={toggleBookmark}
              onBrowseAll={() => setActiveTab('serials-directory')}
            />
          )}

        </main>
      )}

      {/* 3. Global Footer (Present on Home, Single Post, and all other pages) */}
      <Footer onSelectChannel={(ch) => {
        setSelectedChannel(ch);
        setActiveTab('home');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }} />

      {/* Search Modal */}
      <SearchModal
        isOpen={isSearchModalOpen}
        onClose={() => setIsSearchModalOpen(false)}
        episodes={RECENT_EPISODES}
        serials={SERIAL_SHOWS}
        onSelectEpisode={(ep) => handleOpenEpisode(ep)}
      />

      {/* WordPress Theme Exporter & Downloader Modal */}
      <WordPressThemeModal
        isOpen={isWordPressModalOpen}
        onClose={() => setIsWordPressModalOpen(false)}
      />
    </div>
  );
}
