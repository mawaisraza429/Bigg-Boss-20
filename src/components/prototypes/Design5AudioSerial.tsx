import React, { useState, useEffect } from 'react';
import { Play, Pause, SkipBack, SkipForward, Volume2, Mic, Headphones, FileText, Download, Sparkles, Radio } from 'lucide-react';
import { AUDIO_EPISODES } from '../../data/dramaData';
import { CustomizerSettings, AudioDramaEpisode } from '../../types';

interface Props {
  settings: CustomizerSettings;
}

export const Design5AudioSerial: React.FC<Props> = ({ settings }) => {
  const [activeEpisode, setActiveEpisode] = useState<AudioDramaEpisode>(AUDIO_EPISODES[0]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [playbackTime, setPlaybackTime] = useState(142); // in seconds (2m 22s)
  const [showScript, setShowScript] = useState(true);
  const [binaural3D, setBinaural3D] = useState(true);

  // Simulated playback timer when playing
  useEffect(() => {
    let interval: any = null;
    if (isPlaying) {
      interval = setInterval(() => {
        setPlaybackTime(prev => prev + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isPlaying]);

  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  return (
    <div className="min-h-screen bg-[#0F172A] text-slate-100 font-sans selection:bg-cyan-500 selection:text-slate-900">
      {/* Top Sonic Header */}
      <header className="border-b border-cyan-900/40 bg-slate-950/80 backdrop-blur-md px-6 py-4 flex items-center justify-between sticky top-0 z-30">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 rounded-full bg-cyan-500/20 border border-cyan-400 flex items-center justify-center">
            <Radio className="w-4 h-4 text-cyan-400 animate-pulse" />
          </div>
          <span className="font-bold text-lg tracking-tight text-white">
            ECHO<span className="text-cyan-400">DRAMAS</span>
          </span>
          <span className="text-[10px] uppercase font-bold tracking-widest text-teal-400 bg-teal-950 px-2 py-0.5 rounded border border-teal-800">
            3D AUDIO SERIAL
          </span>
        </div>

        <button
          onClick={() => setBinaural3D(!binaural3D)}
          className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-full text-xs font-semibold transition border ${
            binaural3D
              ? 'bg-cyan-950 border-cyan-500 text-cyan-300'
              : 'bg-slate-900 border-slate-700 text-slate-400'
          }`}
        >
          <Headphones className="w-3.5 h-3.5" />
          <span>{binaural3D ? '3D Spatial Audio ON' : 'Stereo Mode'}</span>
        </button>
      </header>

      {/* Main Player & Episode Layout */}
      <main className="max-w-5xl mx-auto px-4 md:px-8 py-10 space-y-10">
        {/* Episode Player Studio Unit */}
        <div className="bg-slate-950 border border-cyan-900/50 rounded-3xl p-6 md:p-8 shadow-2xl space-y-8">
          <div className="flex flex-col md:flex-row items-center gap-8">
            {/* Episode Cover Art */}
            <div className="relative w-48 h-48 md:w-56 md:h-56 rounded-2xl overflow-hidden shrink-0 border-2 border-cyan-500/40 shadow-xl shadow-cyan-950">
              <img
                src={activeEpisode.coverImage}
                alt={activeEpisode.episodeTitle}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent" />
              <div className="absolute top-3 left-3 bg-cyan-600 text-white font-bold text-[10px] px-2 py-0.5 rounded uppercase">
                EPISODE #{activeEpisode.episodeNumber}
              </div>
            </div>

            {/* Episode Meta & Play Controls */}
            <div className="flex-1 space-y-4 w-full">
              <div>
                <span className="text-cyan-400 text-xs font-bold uppercase tracking-wider">
                  {activeEpisode.seriesTitle}
                </span>
                <h1 className="text-2xl md:text-4xl font-bold text-white tracking-tight mt-1">
                  {activeEpisode.episodeTitle}
                </h1>
                <p className="text-slate-400 text-xs md:text-sm mt-2 line-clamp-2">
                  {activeEpisode.summary}
                </p>
              </div>

              {/* Voice Cast Chips */}
              <div className="flex flex-wrap items-center gap-2 pt-1">
                <span className="text-xs text-slate-500 font-semibold">Voice Cast:</span>
                {activeEpisode.voiceCast.map((vc, i) => (
                  <span key={i} className="bg-slate-900 border border-slate-800 text-slate-300 text-xs px-2.5 py-1 rounded-full flex items-center gap-1">
                    <Mic className="w-3 h-3 text-cyan-400" />
                    <span>{vc.actorName} <span className="text-slate-500 font-normal">as {vc.character}</span></span>
                  </span>
                ))}
              </div>

              {/* Simulated Animated Waveform Bars */}
              <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 space-y-3">
                <div className="flex items-center justify-between text-xs font-mono text-cyan-400">
                  <span>{formatTime(playbackTime)}</span>
                  <div className="flex items-center gap-1 text-[10px] text-slate-500">
                    <span>24-bit / 96kHz FLAC</span>
                  </div>
                  <span>{activeEpisode.duration}</span>
                </div>

                {/* Animated Bars */}
                <div className="flex items-center justify-between gap-1 h-12 px-2">
                  {Array.from({ length: 48 }).map((_, idx) => {
                    const randomHeight = Math.sin(idx * 0.4 + playbackTime) * 18 + 22;
                    return (
                      <div
                        key={idx}
                        className={`w-1 rounded-full transition-all duration-300 ${
                          idx < 15 ? 'bg-cyan-400' : 'bg-slate-800'
                        }`}
                        style={{
                          height: isPlaying ? `${Math.max(6, randomHeight)}px` : '12px'
                        }}
                      />
                    );
                  })}
                </div>

                {/* Player Buttons */}
                <div className="flex items-center justify-center space-x-6 pt-2">
                  <button
                    onClick={() => setPlaybackTime(Math.max(0, playbackTime - 15))}
                    className="text-slate-400 hover:text-white transition"
                    title="Rewind 15s"
                  >
                    <SkipBack className="w-5 h-5" />
                  </button>

                  <button
                    onClick={() => setIsPlaying(!isPlaying)}
                    className="w-14 h-14 rounded-full bg-gradient-to-tr from-cyan-500 to-teal-400 text-slate-950 font-bold flex items-center justify-center shadow-lg shadow-cyan-950 hover:scale-105 transition transform cursor-pointer"
                  >
                    {isPlaying ? <Pause className="w-6 h-6 fill-slate-950" /> : <Play className="w-6 h-6 fill-slate-950 ml-0.5" />}
                  </button>

                  <button
                    onClick={() => setPlaybackTime(playbackTime + 15)}
                    className="text-slate-400 hover:text-white transition"
                    title="Forward 15s"
                  >
                    <SkipForward className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Script Transcript / Chapter Sync Panel */}
        <section className="bg-slate-950/60 border border-slate-800 rounded-2xl p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <h3 className="font-bold text-white text-base flex items-center gap-2">
              <FileText className="w-4 h-4 text-cyan-400" /> Live Script Transcript Sync
            </h3>
            <span className="text-xs text-slate-400">Chapter 2: The Fog Bell</span>
          </div>

          <div className="space-y-4 font-serif text-sm md:text-base leading-relaxed text-slate-300">
            <p className="bg-cyan-950/30 border-l-2 border-cyan-400 pl-4 py-2 rounded-r">
              <strong className="font-sans text-cyan-400 text-xs block mb-0.5">SEAN VANCE (Voice: David Tennant)</strong>
              "Listen carefully... That isn't mechanical rust hitting the bell clapper. Someone is holding the rope from inside the tower."
            </p>
            <p className="pl-4 py-1 text-slate-400">
              <strong className="font-sans text-slate-500 text-xs block mb-0.5">[SOUND EFFECT: Distant waves crashing, hollow wooden creak]</strong>
            </p>
            <p className="pl-4 py-2">
              <strong className="font-sans text-teal-400 text-xs block mb-0.5">DR. CLARA THORNE (Voice: Gillian Anderson)</strong>
              "Then why did the maritime logs say the lighthouse keeper walked into the tide three decades ago?"
            </p>
          </div>
        </section>

        {/* Episode Queue Selector */}
        <section>
          <h3 className="font-bold text-white text-lg mb-4">Series Episodes</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {AUDIO_EPISODES.map(ep => (
              <div
                key={ep.id}
                onClick={() => {
                  setActiveEpisode(ep);
                  setIsPlaying(true);
                }}
                className={`p-4 rounded-xl border transition cursor-pointer flex items-center gap-4 ${
                  activeEpisode.id === ep.id
                    ? 'border-cyan-500 bg-cyan-950/20'
                    : 'border-slate-800 bg-slate-950 hover:border-slate-700'
                }`}
              >
                <img src={ep.coverImage} alt={ep.episodeTitle} referrerPolicy="no-referrer" className="w-14 h-14 rounded-lg object-cover" />
                <div className="flex-1 min-w-0">
                  <span className="text-cyan-400 text-[10px] font-bold uppercase">EPISODE #{ep.episodeNumber}</span>
                  <h4 className="text-white font-bold text-sm truncate">{ep.episodeTitle}</h4>
                  <p className="text-slate-400 text-xs mt-0.5">{ep.duration} • {ep.releaseDate}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
};
