import React from 'react';
import { Tv, Drama, BookOpen, Skull, Mic, Sparkles, Layers, Sliders, Eye } from 'lucide-react';
import { DESIGN_ARCHETYPES } from '../data/dramaData';
import { DesignId, ViewMode } from '../types';

interface Props {
  activeDesignId: DesignId;
  onSelectDesign: (id: DesignId) => void;
  viewMode: ViewMode;
  onChangeViewMode: (mode: ViewMode) => void;
  onOpenCustomizer: () => void;
  onOpenAIAdvisor: () => void;
}

export const DesignSelectorBar: React.FC<Props> = ({
  activeDesignId,
  onSelectDesign,
  viewMode,
  onChangeViewMode,
  onOpenCustomizer,
  onOpenAIAdvisor
}) => {
  const getIcon = (id: DesignId) => {
    switch (id) {
      case 'kdrama-stream': return <Tv className="w-4 h-4 text-violet-400" />;
      case 'theater-stage': return <Drama className="w-4 h-4 text-rose-400" />;
      case 'editorial-journal': return <BookOpen className="w-4 h-4 text-amber-400" />;
      case 'noir-mystery': return <Skull className="w-4 h-4 text-red-500" />;
      case 'audio-serial': return <Mic className="w-4 h-4 text-cyan-400" />;
    }
  };

  return (
    <div className="bg-slate-950 border-b border-slate-800 sticky top-0 z-50 shadow-2xl">
      {/* Top Banner Studio Bar */}
      <div className="max-w-7xl mx-auto px-4 py-3 flex flex-wrap items-center justify-between gap-4">
        {/* App Title */}
        <div className="flex items-center space-x-3">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-violet-600 via-rose-500 to-amber-400 p-[2px]">
            <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center">
              <Drama className="w-5 h-5 text-violet-400" />
            </div>
          </div>
          <div>
            <h1 className="text-base font-black tracking-tight text-white flex items-center gap-2">
              TOP 5 DRAMA WEBSITE DESIGNS
              <span className="text-[10px] bg-violet-500/20 text-violet-300 border border-violet-500/30 font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">
                Live Studio
              </span>
            </h1>
            <p className="text-[11px] text-slate-400 hidden sm:block">
              Explore 5 distinct, fully interactive website layouts tailored for drama & entertainment
            </p>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex items-center space-x-2">
          {/* View Mode Toggle */}
          <div className="bg-slate-900 border border-slate-800 p-1 rounded-xl flex items-center space-x-1">
            <button
              onClick={() => onChangeViewMode('prototype')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition ${
                viewMode === 'prototype'
                  ? 'bg-violet-600 text-white shadow'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Eye className="w-3.5 h-3.5" />
              <span>Interactive Site</span>
            </button>

            <button
              onClick={() => onChangeViewMode('inspector')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition ${
                viewMode === 'inspector'
                  ? 'bg-violet-600 text-white shadow'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              <span>Design Tokens & Specs</span>
            </button>
          </div>

          {/* AI Advisor Button */}
          <button
            onClick={onOpenAIAdvisor}
            className="bg-gradient-to-r from-amber-500 to-rose-500 hover:from-amber-400 hover:to-rose-400 text-slate-950 font-bold text-xs px-3.5 py-2 rounded-xl transition shadow-lg flex items-center gap-1.5 cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5 fill-slate-950" />
            <span className="hidden sm:inline">AI Layout Advisor</span>
          </button>

          {/* Customizer Panel Button */}
          <button
            onClick={onOpenCustomizer}
            className="bg-slate-900 border border-slate-800 hover:bg-slate-800 text-slate-200 text-xs font-semibold p-2 rounded-xl transition"
            title="Design System Customizer"
          >
            <Sliders className="w-4 h-4 text-violet-400" />
          </button>
        </div>
      </div>

      {/* 5 Designs Tab Switcher Bar */}
      <div className="bg-slate-900/90 border-t border-slate-800/80 px-4 py-2 overflow-x-auto scrollbar-none">
        <div className="max-w-7xl mx-auto flex items-center space-x-2">
          {DESIGN_ARCHETYPES.map((design, index) => {
            const isActive = activeDesignId === design.id;
            return (
              <button
                key={design.id}
                onClick={() => onSelectDesign(design.id)}
                className={`flex items-center space-x-2.5 px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition border cursor-pointer ${
                  isActive
                    ? 'bg-gradient-to-r from-slate-800 to-slate-900 border-violet-500 text-white shadow-lg ring-1 ring-violet-500/30'
                    : 'bg-slate-950/60 border-slate-800/80 text-slate-400 hover:text-slate-200 hover:border-slate-700'
                }`}
              >
                <div className={`p-1 rounded-lg ${isActive ? 'bg-violet-600/30' : 'bg-slate-800/50'}`}>
                  {getIcon(design.id)}
                </div>
                <div className="text-left">
                  <div className="flex items-center gap-1.5">
                    <span className="text-[10px] text-violet-400 font-mono font-bold">#0{index + 1}</span>
                    <span className="font-bold">{design.title.split(':')[0]}</span>
                  </div>
                  <p className="text-[10px] text-slate-500 font-normal leading-none mt-0.5">
                    {design.archetype}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
