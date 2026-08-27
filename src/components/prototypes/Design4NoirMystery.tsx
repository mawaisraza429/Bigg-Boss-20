import React, { useState } from 'react';
import { ShieldAlert, Search, FileText, Lock, Radio, Skull, AlertCircle, Play, Sparkles } from 'lucide-react';
import { CustomizerSettings } from '../../types';

interface Props {
  settings: CustomizerSettings;
}

interface Suspect {
  id: string;
  codeName: string;
  realName: string;
  role: string;
  motive: string;
  alibi: string;
  status: 'Prime Suspect' | 'Person of Interest' | 'Cleared' | 'Missing';
  photo: string;
}

export const Design4NoirMystery: React.FC<Props> = ({ settings }) => {
  const [selectedSuspect, setSelectedSuspect] = useState<string>('s1');
  const [activeTab, setActiveTab] = useState<'evidence' | 'timeline' | 'audioLogs'>('evidence');
  const [unlockedFiles, setUnlockedFiles] = useState<string[]>(['FILE-101']);
  const [passcode, setPasscode] = useState('');
  const [passError, setPassError] = useState(false);

  const suspects: Suspect[] = [
    {
      id: 's1',
      codeName: 'SUBJECT ALPHA',
      realName: 'Captain Victor Mercer',
      role: 'Chief Harbor Commissioner',
      motive: 'Discovered illegally embezzling port tariffs through shell companies.',
      alibi: 'Claims to have been at the Officer Club at 22:00 hours.',
      status: 'Prime Suspect',
      photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400&auto=format&fit=crop'
    },
    {
      id: 's2',
      codeName: 'SUBJECT BETA',
      realName: 'Dr. Evelyn Vance',
      role: 'Forensic Chemist',
      motive: 'Falsified poison reports for the municipal coroner.',
      alibi: 'In the laboratory working on toxicological chromatography.',
      status: 'Person of Interest',
      photo: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=400&auto=format&fit=crop'
    },
    {
      id: 's3',
      codeName: 'SUBJECT GAMMA',
      realName: 'Julian "The Shadow" Cross',
      role: 'Underground Informant',
      motive: 'Disappeared 2 hours before the midnight explosion.',
      alibi: 'Unknown / Unverified.',
      status: 'Missing',
      photo: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=400&auto=format&fit=crop'
    }
  ];

  const currentSuspect = suspects.find(s => s.id === selectedSuspect) || suspects[0];

  const handleUnlock = (e: React.FormEvent) => {
    e.preventDefault();
    if (passcode.trim() === '7709' || passcode.trim() === '102') {
      setUnlockedFiles(prev => [...prev, 'FILE-102']);
      setPassError(false);
      setPasscode('');
    } else {
      setPassError(true);
    }
  };

  return (
    <div className="min-h-screen bg-[#090A0F] text-slate-200 font-mono selection:bg-red-900 selection:text-white">
      {/* Top Classified Header */}
      <header className="border-b border-red-900/40 bg-black/90 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="w-3 h-3 bg-red-600 rounded-full animate-pulse" />
          <span className="text-red-500 font-bold text-sm tracking-widest uppercase">
            CLASSIFIED // CASE FILE #8042-NOIR
          </span>
        </div>

        <div className="flex items-center space-x-4 text-xs text-slate-400">
          <span className="hidden sm:inline">STATUS: INVESTIGATION ACTIVE</span>
          <span className="bg-red-950/80 text-red-400 border border-red-800 px-2.5 py-1 rounded">
            LEVEL 5 CLEARANCE
          </span>
        </div>
      </header>

      {/* Main Investigation Workspace */}
      <main className="max-w-6xl mx-auto px-4 md:px-8 py-8 space-y-8">
        {/* Banner Trailer & Synopsis */}
        <section className="relative rounded-2xl overflow-hidden border border-red-900/50 bg-black shadow-2xl">
          <div className="relative h-[320px] md:h-[400px]">
            <img
              src="https://images.unsplash.com/photo-1509198397868-475647b2a1e5?q=80&w=1600&auto=format&fit=crop"
              alt="Noir Mystery Background"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover filter contrast-125 brightness-50"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#090A0F] via-[#090A0F]/70 to-transparent" />

            <div className="absolute bottom-6 left-6 right-6 space-y-3">
              <div className="inline-flex items-center gap-2 bg-red-600/30 border border-red-500/50 text-red-400 text-xs px-3 py-1 rounded">
                <ShieldAlert className="w-3.5 h-3.5" /> CRIME THRILLER DRAMA
              </div>
              <h1 className="text-3xl md:text-5xl font-sans font-black text-white tracking-tight">
                THE MIDNIGHT PHANTOM: CASE #8042
              </h1>
              <p className="text-slate-300 text-xs md:text-sm font-sans max-w-2xl line-clamp-2">
                A rain-drenched docks homicide triggers a chain reaction across the city's political elite. Every suspect has a motive, but only one left the crimson pocketwatch.
              </p>
            </div>
          </div>
        </section>

        {/* Workspace Navigation */}
        <div className="flex border-b border-slate-800 space-x-6 text-xs font-bold">
          <button
            onClick={() => setActiveTab('evidence')}
            className={`pb-3 transition border-b-2 ${
              activeTab === 'evidence' ? 'border-red-600 text-red-500' : 'border-transparent text-slate-500 hover:text-slate-300'
            }`}
          >
            [01] EVIDENCE BOARD & SUSPECTS
          </button>
          <button
            onClick={() => setActiveTab('timeline')}
            className={`pb-3 transition border-b-2 ${
              activeTab === 'timeline' ? 'border-red-600 text-red-500' : 'border-transparent text-slate-500 hover:text-slate-300'
            }`}
          >
            [02] CRIME SCENE TIMELINE
          </button>
        </div>

        {/* Tab 1: Evidence Board & Suspect Dossier */}
        {activeTab === 'evidence' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Suspect Selector List */}
            <div className="lg:col-span-5 space-y-4">
              <h3 className="text-xs font-bold text-red-400 uppercase tracking-widest flex items-center gap-2">
                <Search className="w-4 h-4" /> Suspect Roster
              </h3>

              <div className="space-y-3">
                {suspects.map(s => (
                  <div
                    key={s.id}
                    onClick={() => setSelectedSuspect(s.id)}
                    className={`p-4 rounded-xl border transition cursor-pointer flex items-center gap-4 ${
                      selectedSuspect === s.id
                        ? 'border-red-600 bg-red-950/20 ring-1 ring-red-600'
                        : 'border-slate-800 bg-slate-950 hover:border-slate-700'
                    }`}
                  >
                    <img src={s.photo} alt={s.codeName} referrerPolicy="no-referrer" className="w-14 h-14 rounded-lg object-cover border border-red-900" />
                    <div className="flex-1 min-w-0 font-sans">
                      <div className="flex justify-between items-center">
                        <span className="text-red-400 font-mono text-xs font-bold">{s.codeName}</span>
                        <span className={`text-[10px] px-2 py-0.5 rounded font-mono ${
                          s.status === 'Prime Suspect' ? 'bg-red-900/80 text-red-200' : 'bg-slate-800 text-slate-300'
                        }`}>
                          {s.status}
                        </span>
                      </div>
                      <h4 className="text-white font-bold text-sm truncate mt-0.5">{s.realName}</h4>
                      <p className="text-slate-400 text-xs">{s.role}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Selected Suspect Deep Dossier */}
            <div className="lg:col-span-7 bg-slate-950 p-6 rounded-2xl border border-red-900/40 space-y-6">
              <div className="flex items-start justify-between border-b border-slate-800 pb-4">
                <div>
                  <span className="text-xs text-red-500 font-bold tracking-widest">{currentSuspect.codeName} DOSSIER</span>
                  <h3 className="text-2xl font-sans font-bold text-white mt-1">{currentSuspect.realName}</h3>
                  <p className="text-xs text-slate-400 font-sans">{currentSuspect.role}</p>
                </div>
                <span className="bg-red-950 text-red-400 border border-red-800 text-xs font-bold px-3 py-1 rounded">
                  {currentSuspect.status}
                </span>
              </div>

              <div className="space-y-4 font-sans text-xs">
                <div className="bg-slate-900 p-4 rounded-xl border border-slate-800 space-y-1">
                  <span className="text-red-400 font-mono font-bold uppercase text-[10px]">INFERRED MOTIVE</span>
                  <p className="text-slate-200 leading-relaxed">{currentSuspect.motive}</p>
                </div>

                <div className="bg-slate-900 p-4 rounded-xl border border-slate-800 space-y-1">
                  <span className="text-amber-400 font-mono font-bold uppercase text-[10px]">ALIBI STATEMENT</span>
                  <p className="text-slate-200 leading-relaxed">{currentSuspect.alibi}</p>
                </div>
              </div>

              {/* Unlock Decrypted File Interactive Prompt */}
              <div className="border-t border-slate-800 pt-4 font-sans">
                <h4 className="text-xs font-mono text-red-400 font-bold mb-2 flex items-center gap-1.5">
                  <Lock className="w-3.5 h-3.5" /> DECRYPT RESTRICTED EVIDENCE FILE (Passcode: 7709)
                </h4>

                {unlockedFiles.includes('FILE-102') ? (
                  <div className="p-3 bg-emerald-950/60 border border-emerald-500/50 rounded-lg text-emerald-300 text-xs">
                    ✓ DECRYPTED FILE #102: Fingerprint forensics match the brass harbor key recovered from Mercer’s briefcase.
                  </div>
                ) : (
                  <form onSubmit={handleUnlock} className="flex gap-2">
                    <input
                      type="text"
                      placeholder="Enter 4-digit code..."
                      value={passcode}
                      onChange={e => setPasscode(e.target.value)}
                      className="bg-slate-900 border border-slate-700 rounded px-3 py-1.5 text-xs text-white focus:outline-none focus:border-red-500 font-mono w-48"
                    />
                    <button type="submit" className="bg-red-600 hover:bg-red-500 text-white font-bold text-xs px-4 py-1.5 rounded transition">
                      Decrypt
                    </button>
                  </form>
                )}
                {passError && <p className="text-red-400 text-[11px] mt-1 font-mono">Access Denied. Try '7709'.</p>}
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: Crime Scene Timeline */}
        {activeTab === 'timeline' && (
          <div className="bg-slate-950 p-6 rounded-2xl border border-slate-800 font-sans space-y-6">
            <h3 className="text-red-400 font-mono font-bold text-sm">CHRONOLOGICAL EVENTS OF AUGUST 04</h3>

            <div className="relative border-l-2 border-red-900 ml-4 space-y-6 pl-6">
              <div className="relative">
                <div className="absolute -left-[31px] top-1 w-3.5 h-3.5 bg-red-600 rounded-full border-2 border-black" />
                <span className="font-mono text-xs text-red-400 font-bold">21:30 HOURS</span>
                <h4 className="text-white font-bold text-sm">Suspicious Call at Harbor Terminal 4</h4>
                <p className="text-slate-400 text-xs mt-1">Witnesses recall seeing a cloaked figure leaving a leather briefcase near cargo bay B.</p>
              </div>

              <div className="relative">
                <div className="absolute -left-[31px] top-1 w-3.5 h-3.5 bg-amber-500 rounded-full border-2 border-black" />
                <span className="font-mono text-xs text-amber-400 font-bold">22:15 HOURS</span>
                <h4 className="text-white font-bold text-sm">Power Grid Cut at Sector 7</h4>
                <p className="text-slate-400 text-xs mt-1">Main security cameras disabled for 14 consecutive minutes.</p>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};
