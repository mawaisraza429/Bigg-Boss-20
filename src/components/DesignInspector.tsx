import React, { useState } from 'react';
import { Copy, Check, Palette, Type, Sparkles, CheckCircle2, Code, Layout, Star } from 'lucide-react';
import { DESIGN_ARCHETYPES } from '../data/dramaData';
import { DesignId } from '../types';

interface Props {
  activeDesignId: DesignId;
}

export const DesignInspector: React.FC<Props> = ({ activeDesignId }) => {
  const design = DESIGN_ARCHETYPES.find(d => d.id === activeDesignId) || DESIGN_ARCHETYPES[0];
  const [copiedHex, setCopiedHex] = useState<string | null>(null);
  const [copiedCode, setCopiedCode] = useState(false);

  const copyToClipboard = (text: string, isCode = false) => {
    navigator.clipboard.writeText(text);
    if (isCode) {
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 2000);
    } else {
      setCopiedHex(text);
      setTimeout(() => setCopiedHex(null), 2000);
    }
  };

  const sampleTailwindCode = `/* ${design.title} Design Tokens */
:root {
${design.colors.map(c => `  --color-${c.role.toLowerCase().replace(/[^a-z]/g, '-')}: ${c.hex};`).join('\n')}
}

/* Tailwind Key Classes */
.hero-container {
  @apply ${design.colors[0].bgClass} text-slate-100 font-sans;
}
.accent-button {
  @apply ${design.colors[1].bgClass} text-white font-bold rounded-xl shadow-lg;
}`;

  return (
    <div className="max-w-6xl mx-auto px-4 py-10 space-y-10 font-sans text-slate-200">
      {/* Header Banner */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 md:p-8 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="flex items-center space-x-2 mb-2">
              <span className="bg-violet-600 text-white font-mono font-bold text-xs px-2.5 py-1 rounded-md">
                DESIGN SPEC #{DESIGN_ARCHETYPES.findIndex(d => d.id === design.id) + 1}
              </span>
              <span className="text-amber-400 font-bold text-xs flex items-center gap-1">
                <Star className="w-3.5 h-3.5 fill-amber-400" /> {design.rating} UX Score
              </span>
            </div>
            <h1 className="text-3xl md:text-4xl font-black text-white">{design.title}</h1>
            <p className="text-violet-400 font-medium text-sm mt-1">{design.subtitle}</p>
          </div>

          <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-1 text-right">
            <span className="text-[10px] text-slate-500 uppercase font-bold tracking-widest">Primary Archetype</span>
            <p className="text-xs font-bold text-slate-200">{design.archetype}</p>
          </div>
        </div>

        <p className="text-slate-300 text-sm leading-relaxed border-t border-slate-800/80 pt-4">
          {design.tagline}
        </p>
      </div>

      {/* Grid Section: Color Tokens & Typography */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Color Palette Tokens */}
        <div className="bg-slate-950 border border-slate-800 rounded-2xl p-6 space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-lg text-white flex items-center gap-2">
              <Palette className="w-5 h-5 text-violet-400" /> Color Token Palette
            </h3>
            <span className="text-xs text-slate-400">Click swatch to copy HEX</span>
          </div>

          <div className="space-y-3">
            {design.colors.map(color => (
              <div
                key={color.name}
                onClick={() => copyToClipboard(color.hex)}
                className="flex items-center justify-between p-3 rounded-xl bg-slate-900 border border-slate-800 hover:border-violet-500/50 transition cursor-pointer group"
              >
                <div className="flex items-center space-x-3">
                  <div
                    className="w-10 h-10 rounded-xl shadow border border-white/10 shrink-0"
                    style={{ backgroundColor: color.hex }}
                  />
                  <div>
                    <h4 className="font-bold text-sm text-white">{color.name}</h4>
                    <p className="text-xs text-slate-400">{color.role}</p>
                  </div>
                </div>

                <div className="flex items-center space-x-2 font-mono text-xs">
                  <span className="text-slate-300 font-bold">{color.hex}</span>
                  {copiedHex === color.hex ? (
                    <Check className="w-4 h-4 text-emerald-400" />
                  ) : (
                    <Copy className="w-4 h-4 text-slate-500 group-hover:text-violet-400 transition" />
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Typography System */}
        <div className="bg-slate-950 border border-slate-800 rounded-2xl p-6 space-y-6">
          <h3 className="font-bold text-lg text-white flex items-center gap-2">
            <Type className="w-5 h-5 text-amber-400" /> Typography Hierarchy
          </h3>

          <div className="space-y-4">
            {design.typography.map((type, idx) => (
              <div key={idx} className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-2">
                <div className="flex items-center justify-between text-xs text-slate-400">
                  <span className="font-bold text-violet-400">{type.useCase}</span>
                  <span className="font-mono">{type.family} • {type.style}</span>
                </div>
                <div className="p-3 bg-slate-950 rounded-lg text-white text-base md:text-lg font-semibold tracking-wide border border-slate-800">
                  "{type.sampleText}"
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Key UX Features & Target Best Uses */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-slate-950 border border-slate-800 rounded-2xl p-6 space-y-4">
          <h3 className="font-bold text-lg text-white flex items-center gap-2">
            <Layout className="w-5 h-5 text-rose-400" /> Key UX Patterns & Triggers
          </h3>
          <ul className="space-y-2.5 text-sm text-slate-300">
            {design.keyFeatures.map((feat, i) => (
              <li key={i} className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>{feat}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="bg-slate-950 border border-slate-800 rounded-2xl p-6 space-y-4">
          <h3 className="font-bold text-lg text-white flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-cyan-400" /> Ideal Product Use Cases
          </h3>
          <div className="flex flex-wrap gap-2">
            {design.bestFor.map((use, i) => (
              <span key={i} className="bg-slate-900 border border-slate-800 text-slate-200 text-xs font-semibold px-3.5 py-2 rounded-xl">
                ✦ {use}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Code Snippet Token Export */}
      <div className="bg-slate-950 border border-slate-800 rounded-2xl p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="font-bold text-base text-white flex items-center gap-2 font-mono">
            <Code className="w-4 h-4 text-violet-400" /> CSS & Tailwind Design Token Export
          </h3>
          <button
            onClick={() => copyToClipboard(sampleTailwindCode, true)}
            className="flex items-center space-x-1.5 bg-violet-600 hover:bg-violet-500 text-white text-xs font-bold px-3 py-1.5 rounded-lg transition"
          >
            {copiedCode ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copiedCode ? 'Tokens Copied!' : 'Copy Tokens'}</span>
          </button>
        </div>

        <pre className="p-4 bg-slate-900 rounded-xl text-xs font-mono text-slate-300 overflow-x-auto border border-slate-800">
          <code>{sampleTailwindCode}</code>
        </pre>
      </div>
    </div>
  );
};
