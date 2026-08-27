export type ChannelId = 'all' | 'star-plus' | 'colors-tv' | 'zee-tv' | 'sony-tv' | 'sab-tv' | 'star-bharat' | 'and-tv' | 'ott-web';

export interface ChannelInfo {
  id: ChannelId;
  name: string;
  logoText: string;
  brandColor: string; // e.g. '#E50914'
  bgGradient: string;
  activeCount: number;
}

export interface CastMember {
  name: string;
  character: string;
  avatar: string;
}

export interface SerialShow {
  id: string;
  title: string;
  hindiTitle?: string;
  channelId: ChannelId;
  channelName: string;
  posterImage: string;
  bannerImage: string;
  airTime: string; // e.g. "Mon-Sun @ 10:00 PM"
  synopsis: string;
  rating: number;
  totalEpisodes: number;
  status: 'Airing' | 'Completed';
  genre: string[];
  cast: CastMember[];
  isPopular?: boolean;
}

export interface VideoServer {
  id: string;
  name: string;
  url: string; // Embed or video stream URL
  quality: string;
  type: 'vk' | 'dailymotion' | 'youtube' | 'okru' | 'desihost';
  recommended?: boolean;
}

export interface WrittenUpdate {
  headline: string;
  highlights: string[];
  fullRecapParagraphs: string[];
}

export interface Episode {
  id: string;
  serialId: string;
  serialTitle: string;
  channelId: ChannelId;
  channelName: string;
  episodeNumber: number;
  airDate: string; // e.g. "9th August 2026"
  isoDate: string; // "2026-08-09"
  thumbnail: string;
  duration: string;
  quality: '1080p Full HD' | '720p HD' | '480p SD';
  servers: VideoServer[];
  writtenUpdate: WrittenUpdate;
  isTrending?: boolean;
  isToday?: boolean;
  viewsCount?: number;
}

export type ActiveTab = 'home' | 'latest-episodes' | 'serials-directory' | 'channels' | 'written-updates' | 'bookmarks' | 'single-post';

export interface UserPreferences {
  theme: 'dark' | 'light';
  defaultServer: string;
  theaterMode: boolean;
  autostartNext: boolean;
}

// Legacy compatibility types for prototypes
export type DesignId = 'kdrama-stream' | 'theater-stage' | 'editorial-journal' | 'noir-mystery' | 'audio-serial' | 'desi-serials';
export type ViewMode = 'prototype' | 'inspector';

export interface CustomizerSettings {
  accentColor: string;
  layoutDensity: 'compact' | 'comfortable' | 'spacious';
  borderRadius: 'none' | 'sm' | 'lg' | 'full';
  fontTheme: 'modern' | 'serif' | 'mono';
  darkTheme: boolean;
}

export interface DramaShow {
  id: string;
  title: string;
  koreanTitle?: string;
  posterUrl?: string;
  posterImage?: string;
  bannerUrl?: string;
  bannerImage?: string;
  trendingRank?: number;
  synopsis?: string;
  rating: number;
  matchScore?: number;
  episodesCount: number;
  currentEpisode?: number;
  genre: string[];
  description?: string;
  year: number;
  network?: string;
  isTrending?: boolean;
  isNew?: boolean;
  cast?: any;
  tags?: string[];
  episodes?: any;
}

export interface TheaterPlay {
  id: string;
  title: string;
  venue: string;
  dates: string;
  imageUrl?: string;
  posterImage?: string;
  bannerImage?: string;
  director: string;
  playwright?: string;
  synopsis: string;
  ticketPrice?: string;
  duration?: string;
  priceRange?: string;
  showtimes?: any;
  featuredCast?: any;
}

export interface ReviewArticle {
  id: string;
  title: string;
  subtitle?: string;
  author: any;
  date: string;
  readTime: string;
  imageUrl?: string;
  category?: string;
  showTitle?: string;
  excerpt?: string;
  score?: number;
  contentParagraphs?: string[];
  spoilerAlert?: boolean;
  coverImage?: string;
  keyTakeaways?: any;
}

export interface AudioDramaEpisode {
  id: string;
  title?: string;
  seriesTitle: string;
  duration: string;
  voiceCast: any[];
  coverUrl?: string;
  coverImage?: string;
  episodeTitle?: string;
  episodeNumber?: number;
  releaseDate?: string;
  summary: string;
}

export interface DesignArchetype {
  id: DesignId;
  name?: string;
  title?: string;
  subtitle?: string;
  archetype?: string;
  tagline: string;
  description?: string;
  primaryColor?: string;
  targetAudience: string;
  keyFeatures: string[];
  uxHighlights?: string[];
  rating?: number;
  colors?: any;
  typography?: any;
  bestFor?: string[];
}

