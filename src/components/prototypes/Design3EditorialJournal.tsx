import React, { useState } from 'react';
import { Eye, EyeOff, Star, MessageSquare, Bookmark, Share2, ThumbsUp, Sparkles, Filter, ChevronRight } from 'lucide-react';
import { REVIEW_ARTICLES } from '../../data/dramaData';
import { CustomizerSettings, ReviewArticle } from '../../types';

interface Props {
  settings: CustomizerSettings;
}

export const Design3EditorialJournal: React.FC<Props> = ({ settings }) => {
  const [activeArticle, setActiveArticle] = useState<ReviewArticle>(REVIEW_ARTICLES[0]);
  const [showSpoilers, setShowSpoilers] = useState(false);
  const [liked, setLiked] = useState(false);
  const [bookmarks, setBookmarks] = useState(false);
  const [commentsCount, setCommentsCount] = useState(142);

  return (
    <div className="min-h-screen bg-[#FAFAFA] text-zinc-900 font-sans selection:bg-orange-200">
      {/* Editorial Header */}
      <header className="border-b border-zinc-200 bg-white sticky top-0 z-30 px-6 py-4">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <span className="bg-zinc-950 text-white font-serif font-black text-xl px-2.5 py-1 tracking-tight">
              SCENE
            </span>
            <span className="font-serif italic text-lg text-zinc-700 hidden sm:inline">
              & Script Journal
            </span>
            <span className="text-[10px] uppercase font-bold tracking-widest text-orange-700 bg-orange-100 px-2 py-0.5 rounded ml-2">
              VOL. 18 CRITIC EDITION
            </span>
          </div>

          <div className="flex items-center space-x-4">
            <button
              onClick={() => setShowSpoilers(!showSpoilers)}
              className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-full text-xs font-semibold transition border ${
                showSpoilers
                  ? 'bg-rose-50 border-rose-300 text-rose-700'
                  : 'bg-zinc-100 border-zinc-200 text-zinc-700 hover:bg-zinc-200'
              }`}
            >
              {showSpoilers ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
              <span>{showSpoilers ? 'Spoilers Exposed' : 'Spoilers Hidden'}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Magazine Layout */}
      <main className="max-w-5xl mx-auto px-4 md:px-8 py-10 space-y-12">
        {/* Article Header */}
        <article className="space-y-6">
          <div className="space-y-3">
            <div className="flex items-center space-x-3 text-xs text-orange-700 font-bold uppercase tracking-widest">
              <span>CRITIC REVIEW</span>
              <span>•</span>
              <span>{activeArticle.showTitle}</span>
              <span>•</span>
              <span className="text-zinc-500">{activeArticle.date}</span>
            </div>

            <h1 className="text-3xl md:text-5xl font-serif font-bold text-zinc-950 leading-tight">
              {activeArticle.title}
            </h1>

            {/* Author Byline */}
            <div className="flex items-center justify-between border-y border-zinc-200 py-4 my-6">
              <div className="flex items-center space-x-3">
                <img
                  src={activeArticle.author.avatar}
                  alt={activeArticle.author.name}
                  referrerPolicy="no-referrer"
                  className="w-11 h-11 rounded-full object-cover border border-zinc-300"
                />
                <div>
                  <p className="font-bold text-sm text-zinc-900">{activeArticle.author.name}</p>
                  <p className="text-xs text-zinc-500">{activeArticle.author.role} • {activeArticle.readTime}</p>
                </div>
              </div>

              {/* Score Badge */}
              <div className="flex items-center space-x-2 bg-orange-600 text-white font-mono font-bold text-xl px-4 py-2 rounded-lg shadow-sm">
                <Star className="w-5 h-5 fill-white" />
                <span>{activeArticle.score} / 10</span>
              </div>
            </div>
          </div>

          {/* Hero Cover Image */}
          <div className="relative rounded-2xl overflow-hidden border border-zinc-200 shadow-xl">
            <img
              src={activeArticle.coverImage}
              alt={activeArticle.title}
              referrerPolicy="no-referrer"
              className="w-full h-[400px] md:h-[480px] object-cover"
            />
            <div className="absolute bottom-4 right-4 bg-black/80 backdrop-blur-md text-white text-xs px-3 py-1.5 rounded-md font-mono">
              CAPTION: Key scene from Episode 4 (Cinematography by Park Min-Soo)
            </div>
          </div>

          {/* Key Takeaways Grid */}
          <div className="bg-orange-50/70 border-l-4 border-orange-600 p-6 rounded-r-xl my-8 space-y-3">
            <h3 className="font-serif font-bold text-orange-950 text-lg flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-orange-600" />
              <span>Critic Key Takeaways</span>
            </h3>
            <ul className="space-y-2 text-sm text-orange-950/90 font-medium list-disc list-inside">
              {activeArticle.keyTakeaways.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
          </div>

          {/* Body Paragraphs */}
          <div className="space-y-6 text-zinc-800 text-base md:text-lg leading-relaxed font-serif">
            {activeArticle.contentParagraphs.map((para, i) => (
              <p key={i}>{para}</p>
            ))}

            {/* Spoiler Shielded Paragraph */}
            <div className={`p-6 rounded-xl border transition-all ${
              showSpoilers ? 'bg-zinc-100 border-zinc-300' : 'bg-zinc-200/80 border-zinc-300 backdrop-blur-md'
            }`}>
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold uppercase tracking-wider text-rose-700">
                  ⚠️ Major Episode Plot Twist Analysis
                </span>
                <button
                  onClick={() => setShowSpoilers(!showSpoilers)}
                  className="text-xs underline text-zinc-700 font-sans"
                >
                  {showSpoilers ? 'Hide Spoiler' : 'Reveal Spoiler'}
                </button>
              </div>

              <p className={`text-sm font-sans transition ${showSpoilers ? 'blur-0 text-zinc-900' : 'blur-sm select-none text-transparent'}`}>
                In the climactic sequence of Episode 6, the court physician reveals that she knew the exiled prince's true identity all along, orchestrating the poisoned tea as a decoy to stage his fake execution and facilitate his escape beyond the border.
              </p>
            </div>
          </div>

          {/* Article Engagement Bar */}
          <div className="flex items-center justify-between border-t border-zinc-200 pt-6">
            <div className="flex items-center space-x-4">
              <button
                onClick={() => setLiked(!liked)}
                className={`flex items-center space-x-2 px-4 py-2 rounded-full border text-xs font-bold transition ${
                  liked ? 'bg-orange-600 border-orange-600 text-white' : 'border-zinc-300 text-zinc-700 hover:bg-zinc-100'
                }`}
              >
                <ThumbsUp className="w-4 h-4" />
                <span>{liked ? 'Liked (1.4k)' : 'Like Review (1.4k)'}</span>
              </button>

              <button
                onClick={() => setBookmarks(!bookmarks)}
                className={`p-2.5 rounded-full border text-xs transition ${
                  bookmarks ? 'bg-zinc-900 text-white border-zinc-900' : 'border-zinc-300 text-zinc-700 hover:bg-zinc-100'
                }`}
              >
                <Bookmark className="w-4 h-4" />
              </button>
            </div>

            <div className="flex items-center space-x-2 text-xs font-semibold text-zinc-600">
              <MessageSquare className="w-4 h-4 text-orange-600" />
              <span>{commentsCount} Discussion Comments</span>
            </div>
          </div>
        </article>

        {/* Other Review Articles Selector */}
        <section className="border-t border-zinc-200 pt-8">
          <h3 className="font-serif text-xl font-bold text-zinc-900 mb-6">
            More Critic Reviews
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {REVIEW_ARTICLES.map(art => (
              <div
                key={art.id}
                onClick={() => setActiveArticle(art)}
                className={`p-5 rounded-2xl border transition cursor-pointer ${
                  activeArticle.id === art.id
                    ? 'border-orange-600 bg-orange-50/40 ring-1 ring-orange-600'
                    : 'border-zinc-200 bg-white hover:border-zinc-300'
                }`}
              >
                <span className="text-[11px] font-bold text-orange-700 uppercase tracking-widest">{art.showTitle}</span>
                <h4 className="font-serif font-bold text-lg text-zinc-900 mt-1 line-clamp-2">{art.title}</h4>
                <p className="text-xs text-zinc-600 mt-2 line-clamp-2">{art.excerpt}</p>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
};
