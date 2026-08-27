import React from 'react';
import { Tv, ShieldCheck, Heart, Radio, ExternalLink } from 'lucide-react';
import { CHANNELS } from '../data/desiSerialsData';
import { ChannelId } from '../types';

interface FooterProps {
  onSelectChannel: (channelId: ChannelId) => void;
}

export const Footer: React.FC<FooterProps> = ({ onSelectChannel }) => {
  return (
    <footer className="bg-slate-950 border-t border-slate-800 text-slate-400 text-xs mt-12 py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand Info */}
          <div className="space-y-3 md:col-span-1">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-red-600 to-amber-500 p-0.5">
                <div className="w-full h-full bg-slate-950 rounded-md flex items-center justify-center">
                  <Tv className="w-4 h-4 text-rose-500" />
                </div>
              </div>
              <span className="text-lg font-black text-white tracking-tight">DESI SERIALS.RU</span>
            </div>
            <p className="text-slate-400 leading-relaxed text-[11px]">
              Watch Indian TV Shows, Serials, Dramas & Reality TV Episodes online in HD with multi-server mirror links and daily written updates.
            </p>
            <div className="flex items-center gap-2 text-emerald-400 text-[11px]">
              <ShieldCheck className="w-4 h-4" /> Fast 1080p Mirror Links Online
            </div>
          </div>

          {/* Channels Links */}
          <div className="space-y-2">
            <h4 className="text-xs uppercase font-extrabold text-white tracking-wider">Top Indian Channels</h4>
            <ul className="space-y-1.5 text-slate-400">
              {CHANNELS.filter(c => c.id !== 'all').map(ch => (
                <li key={ch.id}>
                  <button
                    onClick={() => onSelectChannel(ch.id)}
                    className="hover:text-rose-400 transition-colors"
                  >
                    {ch.name} Serials
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Popular Serials */}
          <div className="space-y-2">
            <h4 className="text-xs uppercase font-extrabold text-white tracking-wider">Popular Daily Serials</h4>
            <ul className="space-y-1.5 text-slate-400">
              <li>Anupamaa Today Full Episode</li>
              <li>Yeh Rishta Kya Kehlata Hai</li>
              <li>Taarak Mehta Ka Ooltah Chashmah</li>
              <li>Bigg Boss 18 Weekend Ka Vaar</li>
              <li>CID 2.0 Crime Cases</li>
            </ul>
          </div>

          {/* Legal / Disclaimer */}
          <div className="space-y-2">
            <h4 className="text-xs uppercase font-extrabold text-white tracking-wider">Disclaimer & Info</h4>
            <p className="text-[11px] leading-relaxed text-slate-500">
              DesiSerials.ru does not host or store video files on its servers. All videos are embedded from third-party media platforms (VK, DailyMotion, OK.ru, YouTube).
            </p>
          </div>
        </div>

        <div className="pt-6 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between text-[11px] text-slate-500 gap-4">
          <p>© 2026 DesiSerials Portal. All rights reserved.</p>
          <div className="flex items-center gap-1">
            Made with <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500 inline" /> for Desi TV Serial Fans Worldwide
          </div>
        </div>
      </div>
    </footer>
  );
};
