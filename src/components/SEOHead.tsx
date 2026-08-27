import React, { useEffect } from 'react';
import { ActiveTab, ChannelId, Episode, SerialShow } from '../types';
import { CHANNELS } from '../data/desiSerialsData';

interface SEOHeadProps {
  activeTab: ActiveTab;
  activeEpisode?: Episode;
  activeShow?: SerialShow;
  selectedChannel: ChannelId;
  searchQuery?: string;
}

export const SEOHead: React.FC<SEOHeadProps> = ({
  activeTab,
  activeEpisode,
  activeShow,
  selectedChannel,
  searchQuery
}) => {
  useEffect(() => {
    // 1. Determine Title, Description, Canonical URL, and OG Type
    let title = 'DesiSerials - Watch HD Indian TV Serials, Episodes & Written Updates';
    let description = 'Watch latest Indian TV serial episodes online in full HD from Star Plus, Colors TV, Zee TV, Sony TV, SAB TV, and Web Series with multi-server mirror links and written updates.';
    let canonicalPath = '/';
    let ogType = 'website';
    let ogImage = 'https://images.unsplash.com/photo-1594909122845-11baa439b7bf?q=80&w=1200&auto=format&fit=crop';
    const siteUrl = window.location.origin;

    const channelObj = CHANNELS.find(c => c.id === selectedChannel);

    if (activeTab === 'single-post' && activeEpisode) {
      title = `${activeEpisode.serialTitle} Full Episode HD | DesiSerials`;
      description = `Watch ${activeEpisode.serialTitle} online in 1080p HD. Multi-server video mirror links, full daily episode, and written update spoiler summary.`;
      canonicalPath = `/?episode=${encodeURIComponent(activeEpisode.id)}`;
      ogType = 'video.episode';
      ogImage = activeEpisode.thumbnail || ogImage;
    } else if (activeTab === 'latest-episodes') {
      title = 'Latest Indian TV Serial Episodes HD - Today\'s Uploads | DesiSerials';
      description = 'Stream all freshly uploaded Hindi TV serial episodes from today. HD 1080p video player with fast server links.';
      canonicalPath = '/?tab=latest-episodes';
    } else if (activeTab === 'written-updates') {
      title = 'Daily Written Updates of Hindi TV Serials & Spoilers | DesiSerials';
      description = 'Read today\'s written episode updates, storylines, dramatic spoilers, and upcoming twists for top Indian television dramas.';
      canonicalPath = '/?tab=written-updates';
    } else if (activeTab === 'serials-directory') {
      title = 'All Indian TV Shows & Serials Directory - Star Plus, Colors TV, Zee TV | DesiSerials';
      description = 'Complete directory and index of Indian television serials, soap operas, reality competitions, and web series.';
      canonicalPath = '/?tab=serials-directory';
    } else if (activeTab === 'bookmarks') {
      title = 'My Watchlist & Favorite Indian Serials | DesiSerials';
      description = 'Your personalized collection of saved Indian TV shows and bookmarks for quick streaming access.';
      canonicalPath = '/?tab=bookmarks';
    } else if (selectedChannel !== 'all' && channelObj) {
      title = `${channelObj.name} Serials & Episodes Watch Online HD | DesiSerials`;
      description = `Watch all latest TV serials and reality shows broadcasted on ${channelObj.name}. HD quality episodes updated daily.`;
      canonicalPath = `/?channel=${encodeURIComponent(selectedChannel)}`;
    }

    if (searchQuery && searchQuery.trim().length > 0) {
      title = `Search results for "${searchQuery}" | DesiSerials`;
    }

    // 2. Set Document Title
    document.title = title;

    // Helper to update or create <meta> tags
    const setMetaTag = (attrName: string, attrVal: string, content: string) => {
      let tag = document.querySelector(`meta[${attrName}="${attrVal}"]`);
      if (!tag) {
        tag = document.createElement('meta');
        tag.setAttribute(attrName, attrVal);
        document.head.appendChild(tag);
      }
      tag.setAttribute('content', content);
    };

    // Helper to update or create <link> tags
    const setLinkTag = (rel: string, href: string) => {
      let link = document.querySelector(`link[rel="${rel}"]`) as HTMLLinkElement;
      if (!link) {
        link = document.createElement('link');
        link.setAttribute('rel', rel);
        document.head.appendChild(link);
      }
      link.setAttribute('href', href);
    };

    // 3. Set Primary SEO Meta Tags
    setMetaTag('name', 'description', description);
    setMetaTag('name', 'robots', 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1');
    setMetaTag('name', 'viewport', 'width=device-width, initial-scale=1.0, maximum-scale=5.0');
    setMetaTag('name', 'author', 'DesiSerials Portal');
    setMetaTag('name', 'keywords', 'Indian Serials, Hindi TV Shows, Bigg Boss 20, Anupamaa, Star Plus, Colors TV, Zee TV, Sony TV, Watch Episodes Online HD, Written Updates');

    // 4. Set Canonical Link
    const fullCanonicalUrl = `${siteUrl}${canonicalPath}`;
    setLinkTag('canonical', fullCanonicalUrl);

    // 5. Set Open Graph (Facebook, WhatsApp, LinkedIn, Telegram)
    setMetaTag('property', 'og:site_name', 'DesiSerials');
    setMetaTag('property', 'og:type', ogType);
    setMetaTag('property', 'og:title', title);
    setMetaTag('property', 'og:description', description);
    setMetaTag('property', 'og:url', fullCanonicalUrl);
    setMetaTag('property', 'og:image', ogImage);
    setMetaTag('property', 'og:locale', 'en_US');

    // 6. Set Twitter Card Tags
    setMetaTag('name', 'twitter:card', 'summary_large_image');
    setMetaTag('name', 'twitter:title', title);
    setMetaTag('name', 'twitter:description', description);
    setMetaTag('name', 'twitter:image', ogImage);

    // 7. Inject Structured Data (Schema.org JSON-LD)
    const structuredDataScripts: object[] = [];

    // Global WebSite & Organization Schema
    structuredDataScripts.push({
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      'name': 'DesiSerials',
      'url': siteUrl,
      'description': 'Watch HD Indian TV Serials, Episodes and Daily Written Updates.',
      'potentialAction': {
        '@type': 'SearchAction',
        'target': `${siteUrl}/?search={search_term_string}`,
        'query-input': 'required name=search_term_string'
      }
    });

    structuredDataScripts.push({
      '@context': 'https://schema.org',
      '@type': 'Organization',
      'name': 'DesiSerials Portal',
      'url': siteUrl,
      'logo': `${siteUrl}/favicon.ico`,
      'sameAs': [
        'https://twitter.com/desiserials',
        'https://facebook.com/desiserials'
      ]
    });

    // BreadcrumbList Schema
    const breadcrumbItems = [
      {
        '@type': 'ListItem',
        'position': 1,
        'name': 'Home',
        'item': siteUrl
      }
    ];

    if (channelObj && selectedChannel !== 'all') {
      breadcrumbItems.push({
        '@type': 'ListItem',
        'position': 2,
        'name': channelObj.name,
        'item': `${siteUrl}/?channel=${selectedChannel}`
      });
    }

    if (activeTab === 'single-post' && activeEpisode) {
      if (breadcrumbItems.length === 1) {
        breadcrumbItems.push({
          '@type': 'ListItem',
          'position': 2,
          'name': activeEpisode.channelName,
          'item': `${siteUrl}/?channel=${activeEpisode.channelId}`
        });
      }
      breadcrumbItems.push({
        '@type': 'ListItem',
        'position': breadcrumbItems.length + 1,
        'name': activeEpisode.serialTitle,
        'item': fullCanonicalUrl
      });
    }

    structuredDataScripts.push({
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      'itemListElement': breadcrumbItems
    });

    // Specific Schemas for Single Episode Video Object & TV Episode
    if (activeTab === 'single-post' && activeEpisode) {
      const embedUrl = activeEpisode.servers && activeEpisode.servers[0] ? activeEpisode.servers[0].url : 'https://dramavideo.se/watch?v=69373';
      
      structuredDataScripts.push({
        '@context': 'https://schema.org',
        '@type': 'TVEpisode',
        'name': activeEpisode.serialTitle,
        'description': description,
        'image': activeEpisode.thumbnail,
        'episodeNumber': activeEpisode.episodeNumber || '1',
        'partOfSeries': {
          '@type': 'TVSeries',
          'name': activeShow?.title || activeEpisode.serialTitle.split('-')[0].trim(),
          'inLanguage': 'hi-IN'
        },
        'publisher': {
          '@type': 'Organization',
          'name': activeEpisode.channelName || 'Indian Television'
        }
      });

      structuredDataScripts.push({
        '@context': 'https://schema.org',
        '@type': 'VideoObject',
        'name': activeEpisode.serialTitle,
        'description': description,
        'thumbnailUrl': [activeEpisode.thumbnail],
        'uploadDate': '2026-08-26T20:00:00+05:30',
        'embedUrl': embedUrl,
        'duration': 'PT45M',
        'inLanguage': 'hi'
      });
    }

    // Schema for Written Updates
    if (activeTab === 'written-updates') {
      structuredDataScripts.push({
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        'name': 'Daily Hindi TV Serials Written Updates & Spoilers',
        'description': 'Latest daily written updates and episode highlights for Indian TV Serials.',
        'url': fullCanonicalUrl
      });
    }

    // Inject all structured data into a single <script id="schema-ld-json"> tag
    let schemaScript = document.getElementById('schema-ld-json') as HTMLScriptElement;
    if (!schemaScript) {
      schemaScript = document.createElement('script');
      schemaScript.id = 'schema-ld-json';
      schemaScript.type = 'application/ld+json';
      document.head.appendChild(schemaScript);
    }
    schemaScript.text = JSON.stringify(structuredDataScripts);

  }, [activeTab, activeEpisode, activeShow, selectedChannel, searchQuery]);

  return null; // Purely head manager
};
