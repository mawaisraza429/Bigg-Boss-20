import React, { useState } from 'react';
import { Calendar, Clock, MapPin, Ticket, Star, ChevronRight, UserCheck, ShieldCheck, Check } from 'lucide-react';
import { THEATER_PLAYS } from '../../data/dramaData';
import { CustomizerSettings, TheaterPlay } from '../../types';

interface Props {
  settings: CustomizerSettings;
  onBookTickets?: (play: TheaterPlay) => void;
}

export const Design2TheaterStage: React.FC<Props> = ({ settings, onBookTickets }) => {
  const [activePlay, setActivePlay] = useState<TheaterPlay>(THEATER_PLAYS[0]);
  const [selectedDate, setSelectedDate] = useState<string>('SAT, AUG 15');
  const [selectedTime, setSelectedTime] = useState<string>('7:30 PM');
  const [selectedTier, setSelectedTier] = useState<'Orchestra' | 'Mezzanine' | 'Royal Box'>('Orchestra');
  const [bookedSuccess, setBookedSuccess] = useState(false);

  const seatingTiers = [
    { name: 'Royal Box VIP', price: '$185', desc: 'Private lounge, champagne, front center view', color: 'border-amber-500 bg-amber-950/20' },
    { name: 'Orchestra Front', price: '$120', desc: 'Prime acoustics, direct stage level view', color: 'border-rose-800 bg-rose-950/20' },
    { name: 'Mezzanine Circle', price: '$65', desc: 'Elevated panoramic stage perspective', color: 'border-stone-700 bg-stone-900/40' },
  ];

  return (
    <div className="min-h-screen bg-[#141216] text-[#FDFBF7] font-serif selection:bg-[#D4AF37] selection:text-stone-900">
      {/* Editorial Grand Header */}
      <header className="bg-gradient-to-b from-[#4A0E17] via-[#2D080E] to-[#141216] border-b border-[#D4AF37]/30 px-6 py-8 text-center relative">
        <div className="max-w-4xl mx-auto space-y-2">
          <span className="text-[#D4AF37] uppercase tracking-[0.3em] text-xs font-sans font-semibold">
            ✦ Royal Stage Performing Arts Center ✦
          </span>
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-[#FDFBF7] font-serif">
            THE GRAND PLAYBILL & STAGE
          </h1>
          <p className="text-[#D4AF37]/80 text-sm font-sans max-w-xl mx-auto">
            Experience world-class drama productions, live Shakespearean revivals, and classical theatrical storytelling.
          </p>
        </div>

        {/* Decorative Gold Crest Accent */}
        <div className="w-24 h-[1px] bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent mx-auto mt-6" />
      </header>

      {/* Main Playbill Hero Showcase */}
      <main className="max-w-6xl mx-auto px-4 md:px-8 py-10 space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Poster Card */}
          <div className="lg:col-span-5 relative group">
            <div className="relative rounded-xl overflow-hidden border-2 border-[#D4AF37]/50 shadow-2xl shadow-rose-950/50">
              <img
                src={activePlay.posterImage}
                alt={activePlay.title}
                referrerPolicy="no-referrer"
                className="w-full h-[520px] object-cover object-center filter contrast-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#141216] via-transparent to-transparent" />
              <div className="absolute top-4 left-4 bg-[#4A0E17] text-[#D4AF37] border border-[#D4AF37]/50 px-3 py-1 font-sans text-xs font-bold uppercase tracking-widest rounded-sm">
                NOW PLAYING
              </div>
            </div>

            {/* Quick Play Switcher */}
            <div className="mt-4 flex gap-3 overflow-x-auto pb-2">
              {THEATER_PLAYS.map(play => (
                <button
                  key={play.id}
                  onClick={() => setActivePlay(play)}
                  className={`flex-1 p-2 rounded border font-sans text-xs text-left transition ${
                    activePlay.id === play.id
                      ? 'border-[#D4AF37] bg-[#4A0E17]/60 text-white font-bold'
                      : 'border-stone-800 text-stone-400 hover:text-white'
                  }`}
                >
                  <p className="truncate">{play.title}</p>
                  <p className="text-[10px] text-[#D4AF37]">{play.dates.split('-')[0]}</p>
                </button>
              ))}
            </div>
          </div>

          {/* Playbill Synopsis & Booking Panel */}
          <div className="lg:col-span-7 space-y-6 font-sans">
            <div className="space-y-2">
              <span className="text-[#D4AF37] text-xs uppercase tracking-widest font-semibold flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5" /> {activePlay.venue}
              </span>
              <h2 className="text-3xl md:text-5xl font-serif font-bold text-white leading-tight">
                {activePlay.title}
              </h2>
              <p className="text-stone-400 text-sm">
                Written by <span className="text-[#D4AF37] font-semibold">{activePlay.playwright}</span> • Directed by <span className="text-white">{activePlay.director}</span>
              </p>
            </div>

            {/* Synopsis */}
            <div className="p-5 rounded-lg bg-[#1C1820] border border-[#D4AF37]/20 space-y-3">
              <h3 className="font-serif text-[#D4AF37] text-lg font-semibold">Synopsis & Production Notes</h3>
              <p className="text-stone-300 text-sm leading-relaxed font-serif italic">
                "{activePlay.synopsis}"
              </p>
              <div className="flex flex-wrap items-center gap-4 text-xs text-stone-400 pt-2 border-t border-stone-800">
                <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5 text-[#D4AF37]" /> {activePlay.duration}</span>
                <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5 text-[#D4AF37]" /> {activePlay.dates}</span>
              </div>
            </div>

            {/* Seat Tier Selection Matrix */}
            <div className="space-y-3">
              <h3 className="text-sm font-bold uppercase tracking-wider text-[#D4AF37]">
                1. Select Seating Category
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {seatingTiers.map(tier => (
                  <button
                    key={tier.name}
                    onClick={() => setSelectedTier(tier.name as any)}
                    className={`p-3 rounded-lg border text-left transition ${
                      selectedTier === tier.name
                        ? `${tier.color} border-[#D4AF37] ring-1 ring-[#D4AF37]`
                        : 'border-stone-800 bg-stone-900/30 hover:border-stone-700'
                    }`}
                  >
                    <div className="flex justify-between items-center">
                      <span className="font-bold text-xs text-white">{tier.name}</span>
                      <span className="text-[#D4AF37] font-mono text-xs font-bold">{tier.price}</span>
                    </div>
                    <p className="text-[10px] text-stone-400 mt-1 leading-tight">{tier.desc}</p>
                  </button>
                ))}
              </div>
            </div>

            {/* Date & Showtime Selector */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-bold uppercase tracking-wider text-[#D4AF37] block mb-2">
                  2. Performance Date
                </label>
                <select
                  value={selectedDate}
                  onChange={e => setSelectedDate(e.target.value)}
                  className="w-full bg-[#1C1820] border border-stone-700 rounded-lg p-2.5 text-xs text-white focus:outline-none focus:border-[#D4AF37]"
                >
                  <option>SAT, AUG 15 (Opening Night)</option>
                  <option>SUN, AUG 16 (Matinee)</option>
                  <option>FRI, AUG 21 (Gala Performance)</option>
                </select>
              </div>

              <div>
                <label className="text-xs font-bold uppercase tracking-wider text-[#D4AF37] block mb-2">
                  3. Showtime
                </label>
                <div className="flex gap-2">
                  {activePlay.showtimes.map(st => (
                    <button
                      key={st}
                      onClick={() => setSelectedTime(st)}
                      className={`flex-1 py-2 rounded text-xs font-semibold border transition ${
                        selectedTime === st
                          ? 'bg-[#4A0E17] border-[#D4AF37] text-white'
                          : 'border-stone-800 bg-stone-900/40 text-stone-400'
                      }`}
                    >
                      {st.split(' ')[0]} {st.split(' ')[1]}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Book Tickets CTA */}
            <div className="pt-2">
              <button
                onClick={() => {
                  setBookedSuccess(true);
                  onBookTickets?.(activePlay);
                }}
                className="w-full bg-gradient-to-r from-[#4A0E17] via-[#881337] to-[#4A0E17] hover:brightness-125 border border-[#D4AF37] text-[#FDFBF7] font-bold py-3.5 rounded-lg shadow-xl shadow-rose-950/80 flex items-center justify-center gap-2 tracking-wide uppercase text-sm transition cursor-pointer"
              >
                <Ticket className="w-4 h-4 text-[#D4AF37]" />
                <span>Reserve Tickets • {selectedTier} ({selectedDate})</span>
              </button>

              {bookedSuccess && (
                <div className="mt-3 p-3 bg-emerald-950/80 border border-emerald-500/50 rounded-lg flex items-center gap-2 text-emerald-300 text-xs font-sans">
                  <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Ticket reservation placed! Check your digital playbill pass.</span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Featured Stage Cast Section */}
        <section className="font-sans border-t border-[#D4AF37]/20 pt-10">
          <h3 className="text-2xl font-serif font-bold text-white text-center mb-8">
            Principal Stage Cast & Company
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {activePlay.featuredCast.map((cast, i) => (
              <div key={i} className="flex items-center gap-4 bg-[#1C1820] p-4 rounded-xl border border-stone-800">
                <img src={cast.image} alt={cast.actor} referrerPolicy="no-referrer" className="w-16 h-16 rounded-full object-cover border-2 border-[#D4AF37]" />
                <div>
                  <h4 className="font-bold text-white text-sm">{cast.actor}</h4>
                  <p className="text-[#D4AF37] text-xs italic">as {cast.character}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
};
