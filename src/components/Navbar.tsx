import React, { useState } from 'react';
import { Search, Moon, Sun, Tv, Sparkles, Menu, X, ChevronDown, Layers } from 'lucide-react';
import { ActiveTab, ChannelId } from '../types';
import { CHANNELS } from '../data/desiSerialsData';
import { ChannelLogo } from './ChannelLogos';

interface NavbarProps {
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
  selectedChannel: ChannelId;
  setSelectedChannel: (channel: ChannelId) => void;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  openSearchModal: () => void;
  theme: 'dark' | 'light';
  toggleTheme: () => void;
  bookmarkedCount: number;
  onNavigateHome: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  selectedChannel,
  setSelectedChannel,
  searchQuery,
  setSearchQuery,
  openSearchModal,
  theme,
  toggleTheme,
  bookmarkedCount,
  onNavigateHome,
}) => {
  const [isCategoriesMenuOpen, setIsCategoriesMenuOpen] = useState(false);

  const handleGoHome = () => {
    onNavigateHome();
    setIsCategoriesMenuOpen(false);
  };

  const selectedChannelObj = CHANNELS.find(c => c.id === selectedChannel);
  const currentChannelDisplay = selectedChannel === 'all' 
    ? 'All Categories' 
    : (selectedChannelObj ? selectedChannelObj.name : 'Bigg Boss 20');

  return (
    <header className="sticky top-0 z-40 bg-slate-900/95 dark:bg-slate-950/95 backdrop-blur-md border-b border-slate-800 text-slate-100 shadow-2xl transition-colors">
      {/* Main Top Header Row */}
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-2 sm:py-2.5 flex items-center justify-between gap-2 sm:gap-4">
        {/* Brand Logo */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <button 
            onClick={handleGoHome} 
            className="flex items-center gap-2 sm:gap-2.5 group text-left focus:outline-none cursor-pointer"
          >
            <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-tr from-red-600 via-rose-500 to-amber-500 p-0.5 shadow-lg group-hover:scale-105 transition-transform">
              <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center">
                <Tv className="w-4 h-4 sm:w-5 sm:h-5 text-rose-500 group-hover:text-rose-400 transition-colors" />
              </div>
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-base sm:text-xl font-black tracking-tight bg-gradient-to-r from-red-500 via-rose-400 to-amber-400 bg-clip-text text-transparent">
                  Bigg Boss 20
                </span>
              </div>
              <p className="text-[9px] sm:text-[10px] text-slate-400 tracking-wider uppercase font-medium hidden xs:block">
                Watch Indian Serials
              </p>
            </div>
          </button>
        </div>

        {/* Global Search Bar (Desktop / Tablet view) */}
        <div className="flex-1 max-w-md hidden md:block">
          <div 
            onClick={openSearchModal}
            className="relative cursor-pointer bg-slate-800/80 hover:bg-slate-800 border border-slate-700/80 hover:border-rose-500/50 rounded-xl px-3 py-1.5 flex items-center justify-between text-slate-400 text-xs shadow-inner transition-all group"
          >
            <div className="flex items-center gap-2 truncate">
              <Search className="w-3.5 h-3.5 text-slate-400 group-hover:text-rose-400 transition-colors shrink-0" />
              <span className="truncate">Search Anupamaa, Bigg Boss, YRKKH, CID...</span>
            </div>
            <kbd className="hidden lg:inline-block bg-slate-900 border border-slate-700 text-slate-400 text-[10px] font-mono px-1.5 py-0.5 rounded shrink-0">
              Ctrl + K
            </kbd>
          </div>
        </div>

        {/* Header Right Action Controls */}
        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
          {/* Mobile Search Button (Hidden on tablet md: where input bar is shown) */}
          <button
            onClick={openSearchModal}
            className="md:hidden p-2 text-slate-300 hover:text-white bg-slate-800 hover:bg-slate-700 border border-slate-700/80 rounded-xl transition-colors cursor-pointer"
            title="Search Shows"
          >
            <Search className="w-4 h-4" />
          </button>

          {/* ALL CATEGORIES Button (ONLY in Mobile and Tablet Mode: lg:hidden) - Positioned directly between Search and Light toggle */}
          <button
            onClick={() => setIsCategoriesMenuOpen(!isCategoriesMenuOpen)}
            className={`lg:hidden px-2.5 py-1.5 sm:px-3 sm:py-2 rounded-xl border transition-all flex items-center gap-2 cursor-pointer shadow-md group ${
              isCategoriesMenuOpen
                ? 'bg-gradient-to-r from-red-600 via-rose-600 to-amber-600 text-white border-rose-400 ring-2 ring-rose-400/40'
                : 'bg-slate-900 hover:bg-slate-800 text-slate-100 border-rose-500/40 hover:border-rose-400'
            }`}
          >
            {/* 3-Line Hamburger Icon */}
            <div className={`p-1 rounded-lg transition-colors shrink-0 ${
              isCategoriesMenuOpen ? 'bg-white/20 text-white' : 'bg-rose-500/20 text-rose-400 group-hover:bg-rose-500 group-hover:text-white'
            }`}>
              {isCategoriesMenuOpen ? <X className="w-3.5 h-3.5" /> : <Menu className="w-3.5 h-3.5" />}
            </div>

            <div className="flex flex-col items-start text-left">
              <span className="text-[7px] sm:text-[8px] uppercase font-black tracking-wider text-rose-400 group-hover:text-amber-300 leading-none">
                ALL CATEGORIES
              </span>
              <span className="text-[11px] sm:text-xs font-extrabold text-white flex items-center gap-1 truncate max-w-[90px] sm:max-w-[140px] leading-tight mt-0.5">
                {currentChannelDisplay}
                <ChevronDown className={`w-3 h-3 text-rose-400 transition-transform duration-200 shrink-0 ${isCategoriesMenuOpen ? 'rotate-180' : ''}`} />
              </span>
            </div>
          </button>

          {/* Dark / Light Mode Toggle Button */}
          <button
            onClick={toggleTheme}
            className="p-2 sm:px-3 sm:py-2 text-slate-300 hover:text-white bg-slate-800/90 hover:bg-slate-800 border border-slate-700/90 rounded-xl transition-colors flex items-center gap-1.5 cursor-pointer"
            title={theme === 'dark' ? "Switch to Light Theme" : "Switch to Dark Theme"}
          >
            {theme === 'dark' ? (
              <Sun className="w-4 h-4 text-amber-400" />
            ) : (
              <Moon className="w-4 h-4 text-indigo-400" />
            )}
            <span className="hidden md:inline text-xs font-semibold">
              {theme === 'dark' ? 'Light' : 'Dark'}
            </span>
          </button>
        </div>
      </div>

      {/* DESKTOP ONLY Categories Bar: Displays ALL 9 Categories directly with Icons in a clean grid */}
      <div className="hidden lg:block bg-slate-950/95 border-t border-slate-800/80 px-3 sm:px-6 lg:px-8 py-2.5">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-9 gap-2">
            {/* All Categories Button */}
            <button
              onClick={() => {
                setSelectedChannel('all');
                setActiveTab('home');
              }}
              className={`py-2.5 px-2 rounded-xl text-xs font-black transition-all flex items-center justify-center gap-2 border cursor-pointer shadow-sm ${
                selectedChannel === 'all' && activeTab === 'home'
                  ? 'bg-gradient-to-r from-red-600 via-rose-600 to-amber-500 text-white border-rose-400 ring-2 ring-rose-400/50 shadow-rose-900/40'
                  : 'bg-slate-900/90 hover:bg-slate-800 text-slate-200 border-slate-800 hover:border-slate-700'
              }`}
            >
              <div className="w-5 h-5 rounded-lg bg-rose-500/20 text-rose-400 flex items-center justify-center shrink-0">
                <Sparkles className="w-3.5 h-3.5" />
              </div>
              <span className="truncate font-extrabold text-xs">All Categories</span>
            </button>

            {/* All Channel Network / Category Buttons */}
            {CHANNELS.map((ch) => {
              const isActive = selectedChannel === ch.id && activeTab === 'home';
              return (
                <button
                  key={ch.id}
                  onClick={() => {
                    setSelectedChannel(ch.id);
                    setActiveTab('home');
                  }}
                  className={`py-2.5 px-2 rounded-xl text-xs font-black transition-all flex items-center justify-center gap-2 border cursor-pointer shadow-sm ${
                    isActive
                      ? 'bg-gradient-to-r from-red-600 via-rose-600 to-amber-500 text-white border-rose-400 ring-2 ring-rose-400/50 shadow-rose-900/40'
                      : 'bg-slate-900/90 hover:bg-slate-800 text-slate-200 border-slate-800 hover:border-slate-700'
                  }`}
                >
                  <div className="w-5 h-5 rounded-md bg-white p-0.5 flex items-center justify-center shrink-0 overflow-hidden shadow-sm">
                    <ChannelLogo channelId={ch.id} size="sm" className="w-3.5 h-3.5" />
                  </div>
                  <span className="truncate font-extrabold text-xs">{ch.name}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* MOBILE & TABLET Expandable Categories Drawer Panel (Opens on 3-Line Button Click) */}
      {isCategoriesMenuOpen && (
        <div className="lg:hidden border-t border-slate-800/90 bg-slate-950/98 backdrop-blur-xl px-3 sm:px-6 py-4 shadow-2xl animate-fadeIn">
          <div className="max-w-7xl mx-auto space-y-3">
            <div className="flex items-center justify-between pb-2 border-b border-slate-800">
              <div className="flex items-center gap-2">
                <Layers className="w-4 h-4 text-rose-500" />
                <h3 className="text-xs sm:text-sm font-black text-white uppercase tracking-wider">
                  Select Channel / Network Category:
                </h3>
              </div>
              <button
                onClick={() => setIsCategoriesMenuOpen(false)}
                className="p-1 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Mobile/Tablet Category Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2.5 max-h-[65vh] overflow-y-auto pr-1">
              {/* All Channels Option */}
              <button
                onClick={() => {
                  setSelectedChannel('all');
                  setActiveTab('home');
                  setIsCategoriesMenuOpen(false);
                }}
                className={`p-2.5 sm:p-3 rounded-xl text-xs font-black transition-all flex items-center gap-2.5 border cursor-pointer ${
                  selectedChannel === 'all'
                    ? 'bg-gradient-to-r from-red-600 via-rose-600 to-amber-500 text-white shadow-lg border-rose-400 ring-2 ring-rose-400/50'
                    : 'bg-slate-900/90 hover:bg-slate-800 text-slate-200 border-slate-800 hover:border-slate-700'
                }`}
              >
                <div className="w-7 h-7 rounded-lg bg-rose-500/20 text-rose-400 flex items-center justify-center shrink-0">
                  <Sparkles className="w-4 h-4" />
                </div>
                <div className="text-left truncate">
                  <p className="truncate font-black">All Networks</p>
                  <p className="text-[10px] text-slate-400 font-normal">All Indian Serials</p>
                </div>
              </button>

              {/* Individual TV Network Channels */}
              {CHANNELS.map((ch) => {
                const isActive = selectedChannel === ch.id && activeTab === 'home';
                return (
                  <button
                    key={ch.id}
                    onClick={() => {
                      setSelectedChannel(ch.id);
                      setActiveTab('home');
                      setIsCategoriesMenuOpen(false);
                    }}
                    className={`p-2.5 sm:p-3 rounded-xl text-xs font-black transition-all flex items-center gap-2.5 border cursor-pointer ${
                      isActive
                        ? 'bg-gradient-to-r from-red-600 via-rose-600 to-amber-500 text-white shadow-lg border-rose-400 ring-2 ring-rose-400/50'
                        : 'bg-slate-900/90 hover:bg-slate-800 text-slate-200 border-slate-800 hover:border-slate-700'
                    }`}
                  >
                    <div className="w-7 h-7 rounded-lg bg-white p-0.5 flex items-center justify-center shrink-0 shadow-md overflow-hidden">
                      <ChannelLogo channelId={ch.id} size="md" className="w-5 h-5" />
                    </div>
                    <div className="text-left truncate">
                      <p className="truncate font-black">{ch.name}</p>
                      <p className="text-[10px] text-slate-400 font-normal">{ch.activeCount} Active Shows</p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
