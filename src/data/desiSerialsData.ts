import { ChannelInfo, SerialShow, Episode } from '../types';
import biggBossHeroImage from '../assets/images/bigg_boss_salman_wide_banner_1786351767816.jpg';

export const CHANNELS: ChannelInfo[] = [
  {
    id: 'star-plus',
    name: 'Star Plus',
    logoText: 'STAR+',
    brandColor: '#E50914',
    bgGradient: 'from-red-600 via-rose-600 to-red-800',
    activeCount: 12
  },
  {
    id: 'colors-tv',
    name: 'Colors TV',
    logoText: 'COLORS',
    brandColor: '#9333EA',
    bgGradient: 'from-purple-600 via-fuchsia-600 to-pink-600',
    activeCount: 10
  },
  {
    id: 'zee-tv',
    name: 'Zee TV',
    logoText: 'ZEE TV',
    brandColor: '#0284C7',
    bgGradient: 'from-cyan-600 via-sky-600 to-blue-700',
    activeCount: 8
  },
  {
    id: 'sony-tv',
    name: 'Sony TV',
    logoText: 'SONY',
    brandColor: '#2563EB',
    bgGradient: 'from-blue-600 via-indigo-600 to-slate-900',
    activeCount: 6
  },
  {
    id: 'sab-tv',
    name: 'SAB TV',
    logoText: 'SAB',
    brandColor: '#D97706',
    bgGradient: 'from-amber-500 via-orange-600 to-yellow-600',
    activeCount: 4
  },
  {
    id: 'star-bharat',
    name: 'Star Bharat',
    logoText: 'BHARAT',
    brandColor: '#0D9488',
    bgGradient: 'from-teal-600 via-emerald-600 to-teal-800',
    activeCount: 3
  },
  {
    id: 'and-tv',
    name: 'And TV',
    logoText: '&TV',
    brandColor: '#DB2777',
    bgGradient: 'from-pink-600 via-rose-600 to-fuchsia-700',
    activeCount: 4
  },
  {
    id: 'ott-web',
    name: 'Web & OTT',
    logoText: 'OTT',
    brandColor: '#10B981',
    bgGradient: 'from-emerald-600 via-teal-600 to-emerald-900',
    activeCount: 5
  }
];

export const SERIAL_SHOWS: SerialShow[] = [
  {
    id: 'anupamaa',
    title: 'Anupamaa',
    hindiTitle: 'अनुपमा',
    channelId: 'star-plus',
    channelName: 'Star Plus',
    posterImage: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=600&auto=format&fit=crop',
    bannerImage: 'https://images.unsplash.com/photo-1578632767115-351597cf2477?q=80&w=1600&auto=format&fit=crop',
    airTime: 'Mon - Sun @ 10:00 PM IST',
    synopsis: 'Anupamaa sacrifices her ambitions to care for her joint family, only to face betrayal from her husband Vanraj. Rising above heartbreak, she rebuilds her career and identity as an independent woman.',
    rating: 4.9,
    totalEpisodes: 1480,
    status: 'Airing',
    genre: ['Family Drama', 'Romance', 'Empowerment'],
    isPopular: true,
    cast: [
      { name: 'Rupali Ganguly', character: 'Anupamaa Anuj Kapadia', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200&auto=format&fit=crop' },
      { name: 'Gaurav Khanna', character: 'Anuj Kapadia', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop' },
      { name: 'Sudhanshu Pandey', character: 'Vanraj Shah', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=200&auto=format&fit=crop' }
    ]
  },
  {
    id: 'yrkkh',
    title: 'Yeh Rishta Kya Kehlata Hai',
    hindiTitle: 'ये रिश्ता क्या कहलाता है',
    channelId: 'star-plus',
    channelName: 'Star Plus',
    posterImage: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=600&auto=format&fit=crop',
    bannerImage: 'https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?q=80&w=1600&auto=format&fit=crop',
    airTime: 'Mon - Sun @ 09:30 PM IST',
    synopsis: 'Spanning four generations, this iconic drama follows the trials, traditional celebrations, and modern dilemmas of love, sacrifice, and family bonds in Udaipur.',
    rating: 4.8,
    totalEpisodes: 4520,
    status: 'Airing',
    genre: ['Romance', 'Family', 'Tradition'],
    isPopular: true,
    cast: [
      { name: 'Samridhii Shukla', character: 'Abhira Poddar', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200&auto=format&fit=crop' },
      { name: 'Rohit Purohit', character: 'Armaan Poddar', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop' }
    ]
  },
  {
    id: 'taarak-mehta',
    title: 'Taarak Mehta Ka Ooltah Chashmah',
    hindiTitle: 'तारक मेहता का उल्टा चश्मा',
    channelId: 'sab-tv',
    channelName: 'SAB TV',
    posterImage: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?q=80&w=600&auto=format&fit=crop',
    bannerImage: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?q=80&w=1600&auto=format&fit=crop',
    airTime: 'Mon - Fri @ 08:30 PM IST',
    synopsis: 'Set in Gokuldham Cooperative Society, residents of diverse cultural backgrounds navigate comical day-to-day crises with neighborly love, unity, and hilarious solutions.',
    rating: 4.95,
    totalEpisodes: 4180,
    status: 'Airing',
    genre: ['Comedy', 'Slice of Life', 'Family'],
    isPopular: true,
    cast: [
      { name: 'Dilip Joshi', character: 'Jethalal Champaklal Gada', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=200&auto=format&fit=crop' },
      { name: 'Mandhar Chandwadkar', character: 'Atmaram Tukaram Bhide', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop' }
    ]
  },
  {
    id: 'bigg-boss',
    title: 'Bigg Boss 20',
    hindiTitle: 'बिग बॉस 20',
    channelId: 'colors-tv',
    channelName: 'Colors TV',
    posterImage: biggBossHeroImage,
    bannerImage: biggBossHeroImage,
    airTime: 'Mon - Sun @ 10:00 PM IST',
    synopsis: 'Host Salman Khan launches Bigg Boss Season 20! Celebrity housemates enter the grand futuristic house for 24/7 surveillance, high-stakes tasks, secret room twists, and intense Weekend Ka Vaar episodes.',
    rating: 4.95,
    totalEpisodes: 120,
    status: 'Airing',
    genre: ['Reality TV', 'Competition', 'Drama'],
    isPopular: true,
    cast: [
      { name: 'Salman Khan', character: 'Host', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop' }
    ]
  },
  {
    id: 'kumkum-bhagya',
    title: 'Kumkum Bhagya',
    hindiTitle: 'कुमकुम भाग्य',
    channelId: 'zee-tv',
    channelName: 'Zee TV',
    posterImage: 'https://images.unsplash.com/photo-1465847899084-d164df4dedc6?q=80&w=600&auto=format&fit=crop',
    bannerImage: 'https://images.unsplash.com/photo-1507676184212-d03ab07a01bf?q=80&w=1600&auto=format&fit=crop',
    airTime: 'Mon - Sun @ 09:00 PM IST',
    synopsis: 'The intertwining fates of sisters and their descendants through passion, misunderstandings, and ultimate reconciliations in modern Mumbai.',
    rating: 4.75,
    totalEpisodes: 2950,
    status: 'Airing',
    genre: ['Romance', 'Melodrama'],
    isPopular: true,
    cast: [
      { name: 'Rachi Sharma', character: 'Purvi', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200&auto=format&fit=crop' },
      { name: 'Abrar Qazi', character: 'RV', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=200&auto=format&fit=crop' }
    ]
  },
  {
    id: 'cid-season-2',
    title: 'CID 2.0: Crime Investigation Department',
    hindiTitle: 'सीआईडी',
    channelId: 'sony-tv',
    channelName: 'Sony TV',
    posterImage: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?q=80&w=600&auto=format&fit=crop',
    bannerImage: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=1600&auto=format&fit=crop',
    airTime: 'Sat - Sun @ 10:00 PM IST',
    synopsis: 'ACP Pradyuman, Senior Inspector Daya, and Abhijeet return to crack complex high-tech criminal cases with forensic precision, intense chases, and iconic dialogues.',
    rating: 4.9,
    totalEpisodes: 180,
    status: 'Airing',
    genre: ['Crime', 'Thriller', 'Mystery'],
    isPopular: true,
    cast: [
      { name: 'Shivaji Satam', character: 'ACP Pradyuman', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop' },
      { name: 'Dayanand Shetty', character: 'Inspector Daya', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=200&auto=format&fit=crop' },
      { name: 'Aditya Srivastava', character: 'Inspector Abhijeet', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop' }
    ]
  },
  {
    id: 'ghum-hai',
    title: 'Ghum Hai Kisikey Pyaar Meiin',
    hindiTitle: 'गुम है किसी के प्यार में',
    channelId: 'star-plus',
    channelName: 'Star Plus',
    posterImage: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?q=80&w=600&auto=format&fit=crop',
    bannerImage: 'https://images.unsplash.com/photo-1578632767115-351597cf2477?q=80&w=1600&auto=format&fit=crop',
    airTime: 'Mon - Sun @ 08:00 PM IST',
    synopsis: 'A heartfelt tale of an IPS officer torn between a solemn promise to a dying mentor and his deep affection for his childhood love.',
    rating: 4.7,
    totalEpisodes: 1240,
    status: 'Airing',
    genre: ['Romance', 'Drama', 'Family'],
    isPopular: false,
    cast: [
      { name: 'Bhavika Sharma', character: 'Savi', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200&auto=format&fit=crop' }
    ]
  },
  {
    id: 'khatron-ke-khiladi',
    title: 'Khatron Ke Khiladi 14',
    hindiTitle: 'खतरों के खिलाड़ी 14',
    channelId: 'colors-tv',
    channelName: 'Colors TV',
    posterImage: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?q=80&w=600&auto=format&fit=crop',
    bannerImage: 'https://images.unsplash.com/photo-1508739773434-c26b3d09e071?q=80&w=1600&auto=format&fit=crop',
    airTime: 'Sat - Sun @ 09:30 PM IST',
    synopsis: 'Rohit Shetty tests celebrity stunt performers with terrifying height challenges, underwater escapes, and fear-factor tasks in exotic locations.',
    rating: 4.88,
    totalEpisodes: 26,
    status: 'Airing',
    genre: ['Adventure', 'Action', 'Reality TV'],
    isPopular: true,
    cast: [
      { name: 'Rohit Shetty', character: 'Host & Action Director', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop' }
    ]
  }
];

export const RECENT_EPISODES: Episode[] = [
  {
    id: 'ep-bigg-boss-20-01',
    serialId: 'bigg-boss',
    serialTitle: 'Bigg Boss 20 Live 10th August 2026 Video Episode 23',
    channelId: 'colors-tv',
    channelName: 'Colors TV',
    episodeNumber: 23,
    airDate: '10th August 2026',
    isoDate: '2026-08-10',
    thumbnail: biggBossHeroImage,
    duration: '45:30',
    quality: '1080p Full HD',
    isTrending: true,
    isToday: true,
    viewsCount: 298400,
    servers: [
      { id: 'srv-bb1', name: 'Server 1 (DramaVideo HD Stream)', url: 'https://dramavideo.se/watch?v=69373', quality: '1080p', type: 'vk', recommended: true },
      { id: 'srv-bb2', name: 'Server 2 (DesiStream Ultra)', url: 'https://dramavideo.se/watch?v=69373', quality: '720p', type: 'dailymotion' }
    ],
    writtenUpdate: {
      headline: 'Salman Khan Unveils The Golden House & Welcomes 18 Celebrity Housemates in Season 20 Grand Premiere',
      highlights: [
        'Salman Khan makes a grand entry amidst fireworks and unveils the gold-themed Bigg Boss 20 house.',
        'High voltage drama starts on Day 1 during bed allocation task between top contestants.',
        'Bigg Boss announces secret room voting twist for the first time in premiere history.',
        'Precap: First nominations task announced with captaincy power on the line.'
      ],
      fullRecapParagraphs: [
        'The monumental 20th season of Bigg Boss opened with an electrifying performance by host Salman Khan. Dressed in a sleek black suit, Salman welcomed millions of viewers to the brand-new golden theme house equipped with futuristic AI surveillance.',
        'Eighteen high-profile celebrity contestants entered one by one, performing on stage before stepping into the house. Alliances and subtle rivalries sparked immediately during the bedroom assignment argument.',
        'As night fell, Bigg Boss made the first shocking announcement of Season 20: three housemates were sent straight to the Secret Room based on real-time audience voting, setting the stage for an explosive week.'
      ]
    }
  },
  {
    id: 'ep-anupamaa-1480',
    serialId: 'anupamaa',
    serialTitle: 'Anupamaa 9th August 2026 Episode 1480',
    channelId: 'star-plus',
    channelName: 'Star Plus',
    episodeNumber: 1480,
    airDate: '9th August 2026',
    isoDate: '2026-08-09',
    thumbnail: 'https://images.unsplash.com/photo-1578632767115-351597cf2477?q=80&w=800&auto=format&fit=crop',
    duration: '22:15',
    quality: '1080p Full HD',
    isTrending: true,
    isToday: true,
    viewsCount: 142500,
    servers: [
      { id: 'srv-1', name: 'Server 1 (VK HD Primary)', url: 'https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=0', quality: '1080p', type: 'vk', recommended: true },
      { id: 'srv-2', name: 'Server 2 (DailyMotion Fast)', url: 'https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=0', quality: '720p', type: 'dailymotion' }
    ],
    writtenUpdate: {
      headline: 'Anupamaa Confronts Paritosh Over The Restaurant Accounts; Anuj Stands By Her Side',
      highlights: [
        'Anupamaa catches Paritosh attempting to hide financial audit reports at Spice & Chutney.',
        'Anuj assures the board that Anupamaa’s culinary vision remains untarnished.',
        'Vanraj receives a mysterious phone call regarding Toshu’s offshore investments.',
        'Precap: Baa insists on hosting a special Puja at Shah House, bringing unexpected guests together.'
      ],
      fullRecapParagraphs: [
        'The episode begins with Anupamaa entering the restaurant office late at night. She notices light leaking under Toshu’s door and finds him frantically stuffing receipt files into his briefcase. When questioned, Paritosh stammers and blames an external bookkeeping error.',
        'Meanwhile at Kapadia Mansion, Anuj discusses the international expansion plans with Romil. Anuj expresses full confidence in Anupamaa’s integrity, reminding everyone how she built the business from scratch without compromising on ethics.',
        'In the dramatic climax, Anupamaa snatches the balance sheet and realizes a major deficit. She sternly tells Paritosh that family relations will not shield dishonesty in business. Toshu storms out threatening to leave Shah House forever.'
      ]
    }
  },
  {
    id: 'ep-yrkkh-4520',
    serialId: 'yrkkh',
    serialTitle: 'Yeh Rishta Kya Kehlata Hai 9th August 2026 Episode 4520',
    channelId: 'star-plus',
    channelName: 'Star Plus',
    episodeNumber: 4520,
    airDate: '9th August 2026',
    isoDate: '2026-08-09',
    thumbnail: 'https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?q=80&w=800&auto=format&fit=crop',
    duration: '21:40',
    quality: '1080p Full HD',
    isTrending: true,
    isToday: true,
    viewsCount: 98400,
    servers: [
      { id: 'srv-1', name: 'Server 1 (VK HD Primary)', url: 'https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=0', quality: '1080p', type: 'vk', recommended: true },
      { id: 'srv-2', name: 'Server 2 (DailyMotion Fast)', url: 'https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=0', quality: '720p', type: 'dailymotion' }
    ],
    writtenUpdate: {
      headline: 'Abhira Fights For Client Rights In Court; Armaan Defends Poddar Family Trust',
      highlights: [
        'Abhira presents crucial CCTV footage in the courtroom.',
        'Kaveri Poddar watches nervously from the public gallery.',
        'Armaan offers a legal compromise to protect both parties.'
      ],
      fullRecapParagraphs: [
        'Today’s episode opens inside the court building where Abhira prepares her arguments for the land dispute case. Kaveri Poddar warns her against compromising the family reputation.',
        'Armaan takes the stand and eloquently presents corporate documentation, creating an intense intellectual showdown between husband and wife in their professional attire.'
      ]
    }
  },
  {
    id: 'ep-taarak-4180',
    serialId: 'taarak-mehta',
    serialTitle: 'Taarak Mehta Ka Ooltah Chashmah 9th August 2026 Episode 4180',
    channelId: 'sab-tv',
    channelName: 'SAB TV',
    episodeNumber: 4180,
    airDate: '9th August 2026',
    isoDate: '2026-08-09',
    thumbnail: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?q=80&w=800&auto=format&fit=crop',
    duration: '20:10',
    quality: '720p HD',
    isTrending: true,
    isToday: true,
    viewsCount: 185000,
    servers: [
      { id: 'srv-1', name: 'Server 1 (SAB HD Direct)', url: 'https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=0', quality: '720p', type: 'youtube', recommended: true },
      { id: 'srv-2', name: 'Server 2 (VK Backup)', url: 'https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=0', quality: '720p', type: 'vk' }
    ],
    writtenUpdate: {
      headline: 'Jethalal Forgets Shop Keys At Abdul’s Soda Shop; Sundar’s Unexpected Surprise Visit',
      highlights: [
        'Jethalal panics when Bagha calls about an urgent client order.',
        'Bhide conducts an emergency society meeting over parking discipline.',
        'Sundar Lal arrives from Ahmedabad with a mysterious wooden crate.'
      ],
      fullRecapParagraphs: [
        'Jethalal sits at Abdul’s shop drinking special lemonade while complaining to Taarak Mehta about Natu Kaka’s new inventory demands. While rushing to Gada Electronics, he leaves his keychain on the wooden counter.',
        'Sundar Lal suddenly steps out of a taxi carrying a giant wrapped box, claiming it contains a revolutionary business idea for his brother-in-law Jetha.'
      ]
    }
  },
  {
    id: 'ep-bigg-boss-110',
    serialId: 'bigg-boss',
    serialTitle: 'Bigg Boss Season 18 9th August 2026 Episode 110',
    channelId: 'colors-tv',
    channelName: 'Colors TV',
    episodeNumber: 110,
    airDate: '9th August 2026',
    isoDate: '2026-08-09',
    thumbnail: 'https://images.unsplash.com/photo-1508739773434-c26b3d09e071?q=80&w=800&auto=format&fit=crop',
    duration: '44:30',
    quality: '1080p Full HD',
    isTrending: true,
    isToday: true,
    viewsCount: 240000,
    servers: [
      { id: 'srv-1', name: 'Server 1 (Colors HD Max)', url: 'https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=0', quality: '1080p', type: 'vk', recommended: true },
      { id: 'srv-2', name: 'Server 2 (DailyMotion HD)', url: 'https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=0', quality: '720p', type: 'dailymotion' }
    ],
    writtenUpdate: {
      headline: 'Weekend Ka Vaar: Salman Khan Takes Housemates To Task Over Captaincy Betrayal',
      highlights: [
        'Salman exposes secret alliances formed during the torture task.',
        'Wildcard entrant receives immunity for the upcoming eviction round.',
        'High tension argument breaks out during the ranking activity.'
      ],
      fullRecapParagraphs: [
        'Host Salman Khan makes a grand entry on stage and addresses the housemates through the TV screen. He plays video clips highlighting backstabbing during Tuesday’s captaincy nomination.',
        'Two housemates face grilling in the katghara regarding food distribution complaints, leading to a fiery exchange before the double elimination announcement.'
      ]
    }
  },
  {
    id: 'ep-kumkum-2950',
    serialId: 'kumkum-bhagya',
    serialTitle: 'Kumkum Bhagya 8th August 2026 Episode 2950',
    channelId: 'zee-tv',
    channelName: 'Zee TV',
    episodeNumber: 2950,
    airDate: '8th August 2026',
    isoDate: '2026-08-08',
    thumbnail: 'https://images.unsplash.com/photo-1465847899084-d164df4dedc6?q=80&w=800&auto=format&fit=crop',
    duration: '21:10',
    quality: '720p HD',
    isTrending: false,
    isToday: false,
    viewsCount: 72000,
    servers: [
      { id: 'srv-1', name: 'Server 1 (Zee HD)', url: 'https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=0', quality: '720p', type: 'vk', recommended: true }
    ],
    writtenUpdate: {
      headline: 'Purvi Uncovers Monisha’s Secret Plan At The Engagement Venue',
      highlights: [
        'Purvi overhears Monisha talking to the caterer about forged papers.',
        'RV defends Purvi in front of the family elders.'
      ],
      fullRecapParagraphs: [
        'Purvi wanders into the storage wing of the banquet hall looking for extra floral garlands and discovers Monisha holding hidden property deeds.',
        'RV steps in when family members question Purvi’s presence, declaring that he trusts her intentions completely.'
      ]
    }
  },
  {
    id: 'ep-cid-180',
    serialId: 'cid-season-2',
    serialTitle: 'CID 2.0 8th August 2026 Episode 180',
    channelId: 'sony-tv',
    channelName: 'Sony TV',
    episodeNumber: 180,
    airDate: '8th August 2026',
    isoDate: '2026-08-08',
    thumbnail: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?q=80&w=800&auto=format&fit=crop',
    duration: '42:10',
    quality: '1080p Full HD',
    isTrending: true,
    isToday: false,
    viewsCount: 165000,
    servers: [
      { id: 'srv-1', name: 'Server 1 (Sony Liv HD)', url: 'https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=0', quality: '1080p', type: 'vk', recommended: true },
      { id: 'srv-2', name: 'Server 2 (DailyMotion)', url: 'https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=0', quality: '720p', type: 'dailymotion' }
    ],
    writtenUpdate: {
      headline: 'Case #180: The Secret Code Inside The Bank Vault',
      highlights: [
        'Daya breaks open a reinforced iron door at the robbery site.',
        'Dr. Salunkhe isolates a unique chemical element on the ransom note.',
        'ACP Pradyuman delivers his iconic line: "Daya, pata karo ye kiska kaam hai!"'
      ],
      fullRecapParagraphs: [
        'The CID team investigates a midnight break-in at a high-security vault where no physical lock was broken. Forensic analysis reveals laser bypass frequency tools.',
        'ACP Pradyuman connects the crime scene evidence to a notorious cyber syndicate operating from the container port.'
      ]
    }
  }
];
