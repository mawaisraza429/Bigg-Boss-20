import React from 'react';
import { X, Sliders, Moon, Sun, Layout, Sparkles, RefreshCw } from 'lucide-react';
import { CustomizerSettings } from '../types';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  settings: CustomizerSettings;
  onChangeSettings: (newSettings: CustomizerSettings) => void;
  onReset: () => void;
}

export const DesignCustomizer: React.FC<Props> = ({
  isOpen,
  onClose,
  settings,
  onChangeSettings,
  onReset
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex justify-end">
      <div className="w-full max-w-sm bg-slate-950 border-l border-slate-800 h-full p-6 space-y-6 overflow-y-auto text-slate-200 font-sans shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <div className="flex items-center space-x-2">
            <Sliders className="w-5 h-5 text-violet-400" />
            <h2 className="font-bold text-lg text-white">Design Customizer</h2>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-900 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Layout Density */}
        <div className="space-y-2">
          <label className="text-xs font-bold uppercase tracking-wider text-slate-400 block">
            Layout Spacing Density
          </label>
          <div className="grid grid-cols-3 gap-2">
            {(['compact', 'comfortable', 'spacious'] as const).map(d => (
              <button
                key={d}
                onClick={() => onChangeSettings({ ...settings, layoutDensity: d })}
                className={`py-2 px-3 rounded-xl text-xs font-semibold capitalize border transition ${
                  settings.layoutDensity === d
                    ? 'bg-violet-600 border-violet-500 text-white'
                    : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white'
                }`}
              >
                {d}
              </button>
            ))}
          </div>
        </div>

        {/* Corner Border Radius */}
        <div className="space-y-2">
          <label className="text-xs font-bold uppercase tracking-wider text-slate-400 block">
            Corner Border Radius
          </label>
          <div className="grid grid-cols-3 gap-2">
            {(['none', 'md', 'lg'] as const).map(r => (
              <button
                key={r}
                onClick={() => onChangeSettings({ ...settings, borderRadius: r })}
                className={`py-2 px-3 rounded-xl text-xs font-semibold capitalize border transition ${
                  settings.borderRadius === r
                    ? 'bg-violet-600 border-violet-500 text-white'
                    : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white'
                }`}
              >
                {r === 'none' ? 'Sharp (0px)' : r === 'md' ? 'Rounded (8px)' : 'Pill (16px)'}
              </button>
            ))}
          </div>
        </div>

        {/* Font Theme */}
        <div className="space-y-2">
          <label className="text-xs font-bold uppercase tracking-wider text-slate-400 block">
            Typography Style Pair
          </label>
          <div className="grid grid-cols-2 gap-2">
            {(['modern', 'editorial', 'classic', 'bold'] as const).map(ft => (
              <button
                key={ft}
                onClick={() => onChangeSettings({ ...settings, fontTheme: ft })}
                className={`py-2 px-3 rounded-xl text-xs font-semibold capitalize border transition ${
                  settings.fontTheme === ft
                    ? 'bg-violet-600 border-violet-500 text-white'
                    : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white'
                }`}
              >
                {ft}
              </button>
            ))}
          </div>
        </div>

        {/* Reset Button */}
        <div className="pt-6 border-t border-slate-800">
          <button
            onClick={onReset}
            className="w-full py-2.5 rounded-xl border border-slate-800 bg-slate-900 hover:bg-slate-800 text-slate-300 text-xs font-bold transition flex items-center justify-center gap-2"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Reset to Default System</span>
          </button>
        </div>
      </div>
    </div>
  );
};
