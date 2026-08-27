import { DesignArchetype, DramaShow, TheaterPlay, ReviewArticle, AudioDramaEpisode } from '../types';

export const DESIGN_ARCHETYPES: DesignArchetype[] = [
  {
    id: 'kdrama-stream',
    title: 'CineVerse Asian & K-Drama Portal',
    subtitle: 'High-Impact Streaming & OTT Discovery Platform',
    tagline: 'Immersive Dark Neon UI engineered for binging, episode previews, and cast engagement.',
    archetype: 'Modern OTT & Streaming Platform',
    targetAudience: 'Global K-Drama, J-Drama, & Asian Cinema Fans',
    keyFeatures: [
      'Ultra-wide Hero Carousel with Instant Preview',
      'Episode Selection Drawer with Timestamp Highlights',
      'Mood & Genre Filter Chips with Match Score',
      'Actor & Director Filmography Drawer',
      'Interactive Next Episode Auto-queue'
    ],
    colors: [
      { name: 'Midnight Obsidian', hex: '#0B0D17', role: 'Main Background', bgClass: 'bg-[#0B0D17]', textClass: 'text-[#0B0D17]' },
      { name: 'Neon Violet', hex: '#8B5CF6', role: 'Primary Brand Accent', bgClass: 'bg-violet-600', textClass: 'text-violet-400' },
      { name: 'Crimson Rose', hex: '#F43F5E', role: 'Live/Trending Badge', bgClass: 'bg-rose-500', textClass: 'text-rose-400' },
      { name: 'Starlight Gold', hex: '#FBBF24', role: 'Star Rating & Badges', bgClass: 'bg-amber-400', textClass: 'text-amber-400' },
      { name: 'Glass Card', hex: '#1E1B4B', role: 'Card & Hover Surface', bgClass: 'bg-indigo-950/60', textClass: 'text-indigo-200' },
    ],
    typography: [
      { family: 'Plus Jakarta Sans', style: 'Bold (700)', useCase: 'Show Titles & Headlines', sampleText: 'MOONLIGHT IN SEOUL' },
      { family: 'Inter / System', style: 'Medium (500)', useCase: 'Episode Summaries & Tags', sampleText: 'Episode 8: The Hidden Truth Unveiled' },
    ],
    uxHighlights: [
      'Hover-to-preview video motion effect',
      'Instant bookmark & watchlist synchronization',
      'Seamless mobile navigation bar with quick search'
    ],
    bestFor: ['Video Streaming Services', 'K-Drama Fan Portals', 'Cinema Recommendation Engine'],
    rating: 4.9,
  },
  {
    id: 'theater-stage',
    title: 'The Grand Stage & Live Theater Hub',
    subtitle: 'Classic Velvet & Brass Cultural Performing Arts Portal',
    tagline: 'Sophisticated editorial elegance designed for playbills, seat reservations, and stage act schedules.',
    archetype: 'Cultural Performing Arts & Live Playbill',
    targetAudience: 'Theater Enthusiasts, Playgoers, & Arts Subscribers',
    keyFeatures: [
      'Interactive Stage Seating & Live Seat Map Preview',
      'Digital Playbill & Director\'s Notes Accordion',
      'Season Pass & VIP Subscriber Perks',
      'Actor Spotlight & Rehearsal Behind-the-Scenes',
      'Calendar Schedule with Matinee/Evening Toggles'
    ],
    colors: [
      { name: 'Imperial Velvet', hex: '#4A0E17', role: 'Brand Core Header', bgClass: 'bg-[#4A0E17]', textClass: 'text-[#4A0E17]' },
      { name: 'Antique Brass Gold', hex: '#D4AF37', role: 'Accent & Borders', bgClass: 'bg-[#D4AF37]', textClass: 'text-[#D4AF37]' },
      { name: 'Warm Cream Parchment', hex: '#FDFBF7', role: 'Light Canvas Surface', bgClass: 'bg-[#FDFBF7]', textClass: 'text-[#FDFBF7]' },
      { name: 'Charcoal Ink', hex: '#1C1917', role: 'Primary Typography', bgClass: 'bg-stone-900', textClass: 'text-stone-900' },
      { name: 'Burgundy Rose', hex: '#881337', role: 'CTA Buttons', bgClass: 'bg-rose-900', textClass: 'text-rose-900' },
    ],
    typography: [
      { family: 'Playfair Display / Serif', style: 'Bold (700)', useCase: 'Stage Play Titles', sampleText: 'HAMLET: THE SHADOW KING' },
      { family: 'Plus Jakarta Sans', style: 'Regular (400)', useCase: 'Cast Bios & Synopses', sampleText: 'Directed by Victoria Vance at The National Stage' },
    ],
    uxHighlights: [
      'Tactile ticket reservation matrix with price tier breakdown',
      'Warm high-contrast typography hierarchy',
      'Downloadable PDF playbill & venue map'
    ],
    bestFor: ['Stage Theaters', 'Broadway & West End Shows', 'Opera & Performing Arts Halls'],
    rating: 4.85,
  },
  {
    id: 'editorial-journal',
    title: 'The Script & Scene Journal',
    subtitle: 'Editorial Review & Deep-Dive Drama Critic Hub',
    tagline: 'High-typography Swiss magazine design for episode analysis, character arcs, and spoiler-safe reviews.',
    archetype: 'Editorial Critic & Community Analysis',
    targetAudience: 'Drama Reviewers, Film Students, & Analytical Viewers',
    keyFeatures: [
      'Spoiler Shield Filter with Blur Masking',
      'Multi-Category Rating Matrix (Plot, Acting, Score, Cinematography)',
      'Interactive Scene Breakdowns with Frame Annotations',
      'Episode-by-Episode Debate Threads',
      'Curated Staff Picks & Seasonal Awards'
    ],
    colors: [
      { name: 'Journal Snow', hex: '#FAFAFA', role: 'Background Canvas', bgClass: 'bg-stone-50', textClass: 'text-stone-50' },
      { name: 'Deep Onyx Ink', hex: '#09090B', role: 'Primary Headlines', bgClass: 'bg-zinc-950', textClass: 'text-zinc-950' },
      { name: 'Rust Ochre', hex: '#C2410C', role: 'Critic Pick Highlight', bgClass: 'bg-orange-700', textClass: 'text-orange-700' },
      { name: 'Slate Neutral', hex: '#475569', role: 'Body Copy & Specs', bgClass: 'bg-slate-600', textClass: 'text-slate-600' },
      { name: 'Muted Border Gray', hex: '#E2E8F0', role: 'Structural Lines', bgClass: 'bg-slate-200', textClass: 'text-slate-200' },
    ],
    typography: [
      { family: 'Cinzel / Georgia Serif', style: 'Display SemiBold', useCase: 'Article Titles', sampleText: 'Why Episode 6 Redefined Korean Historical Television' },
      { family: 'System Sans', style: 'Regular (400)', useCase: 'Analysis Copy', sampleText: 'The subtext in the final monologue reveals the protagonist’s tragic conflict.' },
    ],
    uxHighlights: [
      'Interactive rating spider chart',
      'One-tap spoiler toggle filter',
      'Clean multi-column responsive layout with rich inline quotes'
    ],
    bestFor: ['Drama Review Blogs', 'Entertainment Magazines', 'Award Show Outlets'],
    rating: 4.92,
  },
  {
    id: 'noir-mystery',
    title: 'Noir File: Suspense & Mystery Hub',
    subtitle: 'Atmospheric Thriller & Crime Drama Showcase',
    tagline: 'Gritty charcoal dark mode featuring case evidence files, clue timelines, and interactive teasers.',
    archetype: 'Dark Atmosphere Thriller & Mystery Showcase',
    targetAudience: 'Crime Drama, Thriller, & Mystery Series Fans',
    keyFeatures: [
      'Evidence Board / Character Relation Network',
      'Interactive Clue Timeline for Suspects',
      'Redactable Secret Documents & Teasers',
      'Atmospheric Ambient Soundscape Toggle',
      'Episode Investigation Files'
    ],
    colors: [
      { name: 'Charcoal Abyss', hex: '#090A0F', role: 'Dark Night Canvas', bgClass: 'bg-[#090A0F]', textClass: 'text-[#090A0F]' },
      { name: 'Crime Scene Red', hex: '#DC2626', role: 'Alerts & Suspect Markers', bgClass: 'bg-red-600', textClass: 'text-red-500' },
      { name: 'Neon Amber Clue', hex: '#F59E0B', role: 'Investigation Highlights', bgClass: 'bg-amber-500', textClass: 'text-amber-400' },
      { name: 'Steel Gray', hex: '#334155', role: 'Evidence Card Borders', bgClass: 'bg-slate-700', textClass: 'text-slate-300' },
      { name: 'Phosphor Green', hex: '#10B981', role: 'Decoded File Indicator', bgClass: 'bg-emerald-500', textClass: 'text-emerald-400' },
    ],
    typography: [
      { family: 'Monospace / Courier', style: 'Medium', useCase: 'Case File Labels', sampleText: 'CASE #8042: THE MIDNIGHT PHANTOM' },
      { family: 'Plus Jakarta Sans', style: 'Bold (700)', useCase: 'Suspense Headlines', sampleText: 'EVERYONE HAS A SECRET TO HIDE' },
    ],
    uxHighlights: [
      'Dynamic character web visualization',
      'Tape deck style audio log preview',
      'High impact dark contrast with neon red focus accents'
    ],
    bestFor: ['Crime & Thriller Miniseries', 'Interactive Mystery Promos', 'Escape Room & Game Promos'],
    rating: 4.88,
  },
  {
    id: 'audio-serial',
    title: 'Echo Dramas: Voice & Audio Serials',
    subtitle: 'Immersive Audio Drama & Radio Play Experience',
    tagline: 'Soundwave-centric UI built for voice serials, binaural audio drama, and full-cast soundscapes.',
    archetype: 'Audio Drama & Radio Serial Platform',
    targetAudience: 'Audiobook Listeners, Radio Play Fans, & Voice Acting Enthusiasts',
    keyFeatures: [
      'Interactive Audio Waveform Player with Chapter Markers',
      'Spatial / 3D Audio Headphone Sound Mode Toggle',
      'Voice Cast Character Selector with Sample Snippets',
      'Script Follow-Along Mode with Live Highlighting',
      'Episode Download for Offline Listening'
    ],
    colors: [
      { name: 'Midnight Wave', hex: '#0F172A', role: 'Background Canvas', bgClass: 'bg-slate-900', textClass: 'text-slate-900' },
      { name: 'Sonic Cyan', hex: '#06B6D4', role: 'Audio Waveform & Active Bar', bgClass: 'bg-cyan-500', textClass: 'text-cyan-400' },
      { name: 'Electric Teal', hex: '#14B8A6', role: 'Play Button Accent', bgClass: 'bg-teal-500', textClass: 'text-teal-400' },
      { name: 'Muted Indigo', hex: '#312E81', role: 'Soundboard Surface', bgClass: 'bg-indigo-900', textClass: 'text-indigo-300' },
      { name: 'Acoustic Amber', hex: '#F59E0B', role: 'Sound FX Trigger', bgClass: 'bg-amber-500', textClass: 'text-amber-400' },
    ],
    typography: [
      { family: 'Plus Jakarta Sans', style: 'SemiBold (600)', useCase: 'Series Titles', sampleText: 'THE CHRONICLES OF ELDON' },
      { family: 'System Monospace', style: 'Regular', useCase: 'Timestamp & Frequency', sampleText: '00:14:32 / 00:45:00 [FLAC 24-bit]' },
    ],
    uxHighlights: [
      'Dynamic audio waveform visualizer animation',
      'Synchronized script text scrolling during playback',
      'Sound effect isolate toggles (Dialogue / BGM / FX)'
    ],
    bestFor: ['Audio Drama Podcasts', 'Voice Acting Showcases', 'Radio Plays & Audiobooks'],
    rating: 4.95,
  }
];

export const DRAMA_SHOWS: DramaShow[] = [
  {
    id: 'show-1',
    title: 'Moonlight Over the Palace',
    koreanTitle: '달빛 아래의 궁전',
    genre: ['Historical Drama', 'Romance', 'Mystery'],
    rating: 4.9,
    year: 2025,
    episodesCount: 16,
    bannerImage: 'https://images.unsplash.com/photo-1578632767115-351597cf2477?q=80&w=1600&auto=format&fit=crop',
    posterImage: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?q=80&w=600&auto=format&fit=crop',
    synopsis: 'During the Joseon Dynasty, an undercover royal investigator discovers a secret alliance between court scholars and an exiled prince, while falling in love with a female physician who holds the key to the king’s illness.',
    trendingRank: 1,
    matchScore: 98,
    cast: [
      { name: 'Lee Dong-Wook', role: 'Prince Yi Sun', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop' },
      { name: 'Han So-Hee', role: 'Lady Chae-Won', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200&auto=format&fit=crop' },
      { name: 'Park Bo-Gum', role: 'Scholar Min', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=200&auto=format&fit=crop' }
    ],
    tags: ['Must Watch', 'Joseon Era', 'High Production', 'Original Sound Track'],
    episodes: [
      { number: 1, title: 'The Royal Decree', duration: '64m', thumbnail: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=400&auto=format&fit=crop', summary: 'The unexpected illness of the Crown Prince sparks power struggles inside the palace.' },
      { number: 2, title: 'Physician of the Shadows', duration: '68m', thumbnail: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?q=80&w=400&auto=format&fit=crop', summary: 'Chae-Won sneaks into the inner sanctum with a rare herbal remedy.' },
      { number: 3, title: 'Whispers at Midnight', duration: '62m', thumbnail: 'https://images.unsplash.com/photo-1514539079130-25950c84af65?q=80&w=400&auto=format&fit=crop', summary: 'A secret message intercepted at the gate ties the minister to the rebel forces.' },
      { number: 4, title: 'The Masked Banquet', duration: '71m', thumbnail: 'https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?q=80&w=400&auto=format&fit=crop', summary: 'An assassin strikes during the Lantern Festival, exposing hidden allegiances.' }
    ]
  },
  {
    id: 'show-2',
    title: 'Cyberpunk District 9: Seoul 2099',
    koreanTitle: '네온 서울 2099',
    genre: ['Sci-Fi', 'Cyberpunk', 'Action Thriller'],
    rating: 4.8,
    year: 2026,
    episodesCount: 12,
    bannerImage: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=1600&auto=format&fit=crop',
    posterImage: 'https://images.unsplash.com/photo-1508739773434-c26b3d09e071?q=80&w=600&auto=format&fit=crop',
    synopsis: 'In a futuristic flooded Seoul ruled by megacorporations, a memory detective recovers deleted emotional experiences for clients, only to find his own childhood memories were fabricated.',
    trendingRank: 2,
    matchScore: 95,
    cast: [
      { name: 'Gong Yoo', role: 'Detective Jin-Woo', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=200&auto=format&fit=crop' },
      { name: 'Kim Tae-Ri', role: 'Hacker Zero', avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=200&auto=format&fit=crop' }
    ],
    tags: ['Mind-Bending', 'Neon Aesthetic', 'Synthwave Score'],
    episodes: [
      { number: 1, title: 'Memory Corruption', duration: '58m', thumbnail: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=400&auto=format&fit=crop', summary: 'A corrupted neural drive holds evidence of an artificial soul.' }
    ]
  },
  {
    id: 'show-3',
    title: 'Love in 3/4 Time',
    koreanTitle: '3/4 박자의 사랑',
    genre: ['Romance', 'Musical', 'Slice of Life'],
    rating: 4.95,
    year: 2025,
    episodesCount: 12,
    bannerImage: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?q=80&w=1600&auto=format&fit=crop',
    posterImage: 'https://images.unsplash.com/photo-1465847899084-d164df4dedc6?q=80&w=600&auto=format&fit=crop',
    synopsis: 'A prodigy pianist who lost her hearing in one ear meets an eccentric cello repairman in a coastal village, learning that harmony comes from accepting life’s unexpected rests.',
    trendingRank: 3,
    matchScore: 99,
    cast: [
      { name: 'IU (Lee Ji-Eun)', role: 'Yoon Ha-Eun', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200&auto=format&fit=crop' },
      { name: 'Park Seo-Joon', role: 'Kang Do-Hyun', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop' }
    ],
    tags: ['Heartwarming', 'Acoustic OST', 'Cozy Vibe'],
    episodes: [
      { number: 1, title: 'The Broken Sonata', duration: '60m', thumbnail: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?q=80&w=400&auto=format&fit=crop', summary: 'Ha-Eun quits the Seoul Symphony and flees to her grandmother’s seaside town.' }
    ]
  }
];

export const THEATER_PLAYS: TheaterPlay[] = [
  {
    id: 'play-1',
    title: 'The Echo of Glass & Steel',
    playwright: 'Evelyn St. Claire',
    venue: 'The Grand Royal Theater - Main Stage',
    dates: 'AUG 12 - SEP 30, 2026',
    bannerImage: 'https://images.unsplash.com/photo-1507676184212-d03ab07a01bf?q=80&w=1600&auto=format&fit=crop',
    posterImage: 'https://images.unsplash.com/photo-1460723237483-7a6dc9d0b212?q=80&w=600&auto=format&fit=crop',
    synopsis: 'An intense 3-act theatrical tour de force exploring three generations of an architectural dynasty battling over the design of a cathedral in post-war Berlin.',
    director: 'Marcus Vance',
    duration: '2 Hours 45 Mins (1 Intermission)',
    priceRange: '$45 - $185',
    showtimes: ['7:30 PM (Tue-Sat)', '2:00 PM (Sat Matinee)', '3:00 PM (Sun Matinee)'],
    featuredCast: [
      { actor: 'Sir Jonathan Sterling', character: 'Arthur Von Berg', image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=200&auto=format&fit=crop' },
      { actor: 'Claire Montgomery', character: 'Elena Von Berg', image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200&auto=format&fit=crop' }
    ]
  },
  {
    id: 'play-2',
    title: 'A Midsummer Night’s Reimagining',
    playwright: 'William Shakespeare / Adapted by Kai Thorne',
    venue: 'The Globe Garden Pavilion',
    dates: 'SEP 01 - OCT 15, 2026',
    bannerImage: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?q=80&w=1600&auto=format&fit=crop',
    posterImage: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?q=80&w=600&auto=format&fit=crop',
    synopsis: 'A whimsical, candlelit outdoor performance featuring live harp arrangements and acrobatic choreography under the autumn stars.',
    director: 'Aria Chen',
    duration: '2 Hours 10 Mins',
    priceRange: '$35 - $120',
    showtimes: ['8:00 PM (Wed-Sun)'],
    featuredCast: [
      { actor: 'Julian Cross', character: 'Puck', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop' }
    ]
  }
];

export const REVIEW_ARTICLES: ReviewArticle[] = [
  {
    id: 'review-1',
    title: 'Why "Moonlight Over the Palace" Sets a New High Watermark for Asian Historical TV',
    showTitle: 'Moonlight Over the Palace',
    author: { name: 'Elena Rostova', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200&auto=format&fit=crop', role: 'Senior Drama Critic' },
    date: 'August 05, 2026',
    score: 9.6,
    readTime: '6 min read',
    excerpt: 'Director Park Chul-Min’s lighting design isn’t merely beautiful—it acts as an active character in this masterclass of emotional restraint.',
    contentParagraphs: [
      'Television drama has rarely achieved the subtle acoustic and visual symmetry witnessed in Episode 4 of "Moonlight Over the Palace". Rather than relying on bombastic cliffhangers, the narrative builds tension through unspoken glances, shadow play across paper screens, and quiet tea ceremonies.',
      'The chemistry between Lee Dong-Wook and Han So-Hee anchors the series in genuine emotional stakes. In a genre frequently overburdened by court politics, this production preserves human vulnerability at its core.'
    ],
    spoilerAlert: false,
    coverImage: 'https://images.unsplash.com/photo-1578632767115-351597cf2477?q=80&w=1200&auto=format&fit=crop',
    keyTakeaways: [
      'Breathtaking natural lighting and traditional hanbok costume craft',
      'Career-defining performance by Han So-Hee as Physician Chae-Won',
      'Orchestral score featuring traditional gayageum and cello dialogues'
    ]
  },
  {
    id: 'review-2',
    title: 'Deconstructing the Cyberpunk Aesthetic in "Seoul 2099": Neon vs. Substance',
    showTitle: 'Cyberpunk District 9: Seoul 2099',
    author: { name: 'Marcus Sterling', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop', role: 'Sci-Fi Film Scholar' },
    date: 'August 02, 2026',
    score: 8.9,
    readTime: '8 min read',
    excerpt: 'Behind the rain-soaked holographic billboards lies a surprisingly poignant inquiry into human memory preservation.',
    contentParagraphs: [
      'Sci-fi dramas often fall into the trap of style over substance. However, "Seoul 2099" uses its futuristic backdrop to interrogate modern anxieties regarding artificial identity and digital immortality.'
    ],
    spoilerAlert: true,
    coverImage: 'https://images.unsplash.com/photo-1508739773434-c26b3d09e071?q=80&w=1200&auto=format&fit=crop',
    keyTakeaways: [
      'Visually inventive holographic UI effects',
      'Gong Yoo delivers a gritty, understated lead performance'
    ]
  }
];

export const AUDIO_EPISODES: AudioDramaEpisode[] = [
  {
    id: 'audio-1',
    seriesTitle: 'The Midnight Bureau: Case #42',
    episodeNumber: 1,
    episodeTitle: 'The Whispering Lighthouse',
    duration: '38:14',
    releaseDate: 'Aug 01, 2026',
    summary: 'When a fogbound island lighthouse transmits Morse code signals after being abandoned for 30 years, investigator Sean Vance navigates the tide to investigate.',
    voiceCast: [
      { actorName: 'David Tennant', character: 'Investigator Sean Vance' },
      { actorName: 'Gillian Anderson', character: 'Dr. Clara Thorne' }
    ],
    coverImage: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?q=80&w=600&auto=format&fit=crop'
  },
  {
    id: 'audio-2',
    seriesTitle: 'The Midnight Bureau: Case #42',
    episodeNumber: 2,
    episodeTitle: 'Voices from the Salt Marsh',
    duration: '42:05',
    releaseDate: 'Aug 08, 2026',
    summary: 'Trapped by the rising tide, Vance discovers a hidden radio room beneath the lighthouse floorboards.',
    voiceCast: [
      { actorName: 'David Tennant', character: 'Investigator Sean Vance' }
    ],
    coverImage: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=600&auto=format&fit=crop'
  }
];
