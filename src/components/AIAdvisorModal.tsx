import React, { useState } from 'react';
import { X, Sparkles, Send, CheckCircle2, ArrowRight, Palette, Layers, Tv } from 'lucide-react';
import { DESIGN_ARCHETYPES } from '../data/dramaData';
import { DesignId } from '../types';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  onApplyDesign: (id: DesignId) => void;
}

export const AIAdvisorModal: React.FC<Props> = ({ isOpen, onClose, onApplyDesign }) => {
  const [projectPrompt, setProjectPrompt] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [recommendation, setRecommendation] = useState<{
    recommendedId: DesignId;
    reasoning: string;
    paletteAdvice: string[];
    suggestedFeatures: string[];
  } | null>(null);

  if (!isOpen) return null;

  const handleGenerate = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!projectPrompt.trim()) return;

    setIsGenerating(true);

    setTimeout(() => {
      const promptLower = projectPrompt.toLowerCase();
      let recommendedId: DesignId = 'kdrama-stream';
      let reasoning = 'A high-impact streaming portal layout is ideal for engaging audiences with episode previews and cast highlights.';
      let paletteAdvice = ['#0B0D17 (Deep Dark Night)', '#8B5CF6 (Vibrant Violet Accent)', '#F43F5E (Trending Badge Red)'];
      let suggestedFeatures = ['Episode autoplay carousel', 'Match Score percentage', 'Actor filmography drawer'];

      if (promptLower.includes('theater') || promptLower.includes('play') || promptLower.includes('stage') || promptLower.includes('opera') || promptLower.includes('broadway')) {
        recommendedId = 'theater-stage';
        reasoning = 'The Velvet & Brass Grand Stage layout brings classic elegance, seat map reservation matrices, and classical playbill storytelling.';
        paletteAdvice = ['#4A0E17 (Imperial Velvet Burgundy)', '#D4AF37 (Antique Brass Gold)', '#FDFBF7 (Warm Cream Parchment)'];
        suggestedFeatures = ['Interactive seat tier map', 'Playbill synopsis accordion', 'Matinee & Evening showtime selector'];
      } else if (promptLower.includes('review') || promptLower.includes('blog') || promptLower.includes('critic') || promptLower.includes('journal') || promptLower.includes('analysis')) {
        recommendedId = 'editorial-journal';
        reasoning = 'The Swiss Magazine Editorial layout emphasizes high contrast typography, spoiler-safe masking, and deep multi-metric critic ratings.';
        paletteAdvice = ['#FAFAFA (Journal Snow White)', '#09090B (Deep Onyx Ink)', '#C2410C (Rust Ochre Accent)'];
        suggestedFeatures = ['Spoiler blur shield toggle', 'Spider rating matrix', 'Rich inline quote callouts'];
      } else if (promptLower.includes('mystery') || promptLower.includes('crime') || promptLower.includes('noir') || promptLower.includes('thriller') || promptLower.includes('suspect')) {
        recommendedId = 'noir-mystery';
        reasoning = 'The Gritty Noir Thriller layout creates suspense with evidence boards, suspect dossier cards, and interactive timeline decryption.';
        paletteAdvice = ['#090A0F (Charcoal Abyss)', '#DC2626 (Crime Scene Red)', '#F59E0B (Neon Amber Clue)'];
        suggestedFeatures = ['Interactive evidence board', 'Decryptable passcode file', 'Crime scene timestamp timeline'];
      } else if (promptLower.includes('audio') || promptLower.includes('podcast') || promptLower.includes('voice') || promptLower.includes('radio') || promptLower.includes('sound')) {
        recommendedId = 'audio-serial';
        reasoning = 'The Sonic Cyan Echo Serial layout is engineered for voice dramas with animated waveform visualizers and live script sync.';
        paletteAdvice = ['#0F172A (Midnight Wave Blue)', '#06B6D4 (Sonic Cyan)', '#14B8A6 (Electric Teal)'];
        suggestedFeatures = ['Animated audio waveform player', 'Live script transcript scrolling', '3D spatial audio toggle'];
      }

      setRecommendation({
        recommendedId,
        reasoning,
        paletteAdvice,
        suggestedFeatures
      });
      setIsGenerating(false);
    }, 800);
  };

  const presetIdeas = [
    'Historical Joseon Romance K-Drama Series',
    'Off-Broadway Stage Play & Musical Tickets',
    'Deep Episode Critic & Fan Review Magazine',
    'Gritty Noir Crime Thriller Investigation Hub',
    '3D Audio Drama Podcast & Voice Serial'
  ];

  const matchedDesign = recommendation ? DESIGN_ARCHETYPES.find(d => d.id === recommendation.recommendedId) : null;

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
      <div className="w-full max-w-2xl bg-slate-950 border border-slate-800 rounded-3xl p-6 md:p-8 space-y-6 text-slate-200 font-sans shadow-2xl relative max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <div className="flex items-center space-x-2">
            <div className="p-2 bg-gradient-to-tr from-amber-500 to-rose-500 rounded-xl">
              <Sparkles className="w-5 h-5 text-slate-950 fill-slate-950" />
            </div>
            <div>
              <h2 className="font-bold text-lg text-white">AI Drama Website Layout Advisor</h2>
              <p className="text-xs text-slate-400">Describe your drama project to get the optimal design archetype & palette</p>
            </div>
          </div>
          <button onClick={onClose} className="p-1.5 rounded-lg text-slate-400 hover:text-white transition">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Input Form */}
        <form onSubmit={handleGenerate} className="space-y-4">
          <label className="text-xs font-bold uppercase tracking-wider text-slate-400 block">
            Describe Your Drama Concept / Platform Goals
          </label>
          <div className="flex gap-2">
            <input
              type="text"
              placeholder="e.g. A romantic historical fantasy drama streaming site..."
              value={projectPrompt}
              onChange={e => setProjectPrompt(e.target.value)}
              className="flex-1 bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-violet-500"
            />
            <button
              type="submit"
              disabled={isGenerating || !projectPrompt.trim()}
              className="bg-gradient-to-r from-violet-600 to-rose-600 text-white font-bold text-xs px-5 py-3 rounded-xl transition hover:opacity-90 disabled:opacity-50 flex items-center gap-2 cursor-pointer shrink-0"
            >
              {isGenerating ? <Sparkles className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
              <span>{isGenerating ? 'Analyzing...' : 'Recommend'}</span>
            </button>
          </div>

          {/* Preset Chips */}
          <div className="flex flex-wrap gap-2 pt-1">
            <span className="text-xs text-slate-500 font-semibold">Presets:</span>
            {presetIdeas.map((preset, i) => (
              <button
                key={i}
                type="button"
                onClick={() => {
                  setProjectPrompt(preset);
                  setTimeout(() => handleGenerate(), 100);
                }}
                className="bg-slate-900 border border-slate-800 hover:border-violet-500 text-slate-300 text-xs px-2.5 py-1 rounded-lg transition"
              >
                {preset}
              </button>
            ))}
          </div>
        </form>

        {/* Recommendation Output */}
        {recommendation && matchedDesign && (
          <div className="bg-slate-900/90 border border-violet-500/50 rounded-2xl p-6 space-y-4 animate-fadeIn">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <span className="text-xs font-mono font-bold text-violet-400 uppercase tracking-widest flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Optimal Archetype Match
              </span>
              <span className="bg-violet-600 text-white font-bold text-xs px-2.5 py-1 rounded">
                {matchedDesign.title}
              </span>
            </div>

            <p className="text-sm text-slate-200 leading-relaxed font-serif italic">
              "{recommendation.reasoning}"
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs pt-2">
              <div className="bg-slate-950 p-3 rounded-xl border border-slate-800 space-y-1">
                <span className="font-bold text-amber-400 block mb-1">Recommended Palette Tokens:</span>
                {recommendation.paletteAdvice.map((p, i) => (
                  <p key={i} className="text-slate-300">• {p}</p>
                ))}
              </div>

              <div className="bg-slate-950 p-3 rounded-xl border border-slate-800 space-y-1">
                <span className="font-bold text-rose-400 block mb-1">Suggested Features:</span>
                {recommendation.suggestedFeatures.map((f, i) => (
                  <p key={i} className="text-slate-300">✓ {f}</p>
                ))}
              </div>
            </div>

            <button
              onClick={() => {
                onApplyDesign(recommendation.recommendedId);
                onClose();
              }}
              className="w-full bg-violet-600 hover:bg-violet-500 text-white font-bold py-3 rounded-xl flex items-center justify-center gap-2 transition text-sm cursor-pointer shadow-lg shadow-violet-950"
            >
              <span>Switch to Prototype Design #{DESIGN_ARCHETYPES.findIndex(d => d.id === recommendation.recommendedId) + 1}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
