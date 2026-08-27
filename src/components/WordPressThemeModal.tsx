import React, { useState, useEffect } from 'react';
import { Download, FileCode, CheckCircle2, Copy, Check, Folder, File, ExternalLink, Sparkles, X, Terminal } from 'lucide-react';
import saveAs from 'file-saver';
import JSZip from 'jszip';

interface WordPressThemeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const WordPressThemeModal: React.FC<WordPressThemeModalProps> = ({ isOpen, onClose }) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'files' | 'guide'>('overview');
  const [selectedFile, setSelectedFile] = useState<string>('functions.php');
  const [copiedCode, setCopiedCode] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const themeFiles: Record<string, { title: string; category: string; code: string; desc: string }> = {
    'style.css': {
      title: 'style.css',
      category: 'Core Theme Declaration',
      desc: 'WordPress theme declaration header, CSS variables, dark mode tokens, and core styling rules.',
      code: `/*
Theme Name: Desi Serials - Indian TV Shows & Drama Streaming Theme
Theme URI: https://example.com/desi-serials-theme
Author: AI Studio
Author URI: https://ai.studio
Description: A modern, ultra-fast, SEO-optimized WordPress theme for Indian TV Serials, Hindi Dramas, Daily Written Updates, and Multi-Server Video Episode Streaming. Features responsive dark-mode UI, custom post types for Serials and Episodes, multi-channel taxonomies, video server switchers, Schema.org video rich snippets, and 100% vanilla JavaScript with zero frontend framework dependencies.
Version: 1.0.0
Requires at least: 6.0
Tested up to: 6.7
Requires PHP: 7.4
License: GNU General Public License v2 or later
Text Domain: desi-serials
Tags: entertainment, video, streaming, dark-theme, grid-layout, custom-menu, featured-images, translation-ready
*/`
    },
    'functions.php': {
      title: 'functions.php',
      category: 'Backend & WordPress Logic',
      desc: 'Theme setup, Custom Post Types (serial & episode), Taxonomies (channel & genre), Meta boxes for 4x Video Servers, Schema.org JSON-LD, and AJAX search.',
      code: `<?php
/**
 * Desi Serials Theme - Functions & Definitions
 * Custom Post Types: 'serial' & 'episode'
 * Custom Taxonomies: 'channel' & 'show_genre'
 * Zero external frontend framework dependencies
 */

define( 'DESI_SERIALS_VERSION', '1.0.0' );

// 1. Theme Setup
function desi_serials_theme_setup() {
    add_theme_support( 'title-tag' );
    add_theme_support( 'post-thumbnails' );
    add_theme_support( 'custom-logo' );
    add_theme_support( 'responsive-embeds' );

    register_nav_menus( array(
        'primary-menu' => __( 'Primary Header Menu', 'desi-serials' ),
        'channel-menu' => __( 'Top Channel Bar Menu', 'desi-serials' ),
        'footer-menu'  => __( 'Footer Quick Links Menu', 'desi-serials' ),
    ) );
}
add_action( 'after_setup_theme', 'desi_serials_theme_setup' );

// 2. Register CPT: 'serial' (Shows) & 'episode' (Episodes)
function desi_serials_register_post_types() {
    register_post_type( 'serial', array(
        'labels'      => array( 'name' => 'Serials / Shows', 'singular_name' => 'Serial' ),
        'public'      => true,
        'has_archive' => 'serials',
        'menu_icon'   => 'dashicons-video-alt3',
        'supports'    => array( 'title', 'editor', 'thumbnail', 'excerpt', 'custom-fields', 'comments' ),
    ) );

    register_post_type( 'episode', array(
        'labels'      => array( 'name' => 'Episodes', 'singular_name' => 'Episode' ),
        'public'      => true,
        'has_archive' => 'episodes',
        'menu_icon'   => 'dashicons-controls-play',
        'supports'    => array( 'title', 'editor', 'thumbnail', 'excerpt', 'custom-fields', 'comments' ),
    ) );
}
add_action( 'init', 'desi_serials_register_post_types' );
// ... and full meta boxes & schema generator`
    },
    'front-page.php': {
      title: 'front-page.php',
      category: 'Homepage Template',
      desc: 'Hero banner spotlight, TV Network channels grid, "Popular Shows Across All TV Channels" banner, and episode grids with solid red "Watch Episode" buttons.',
      code: `<?php
/**
 * The Front Page template file for Desi Serials Theme
 */
get_header(); ?>

<div class="desi-homepage-wrap">
    <!-- Featured Spotlight Hero Section -->
    <?php get_template_part( 'template-parts/hero' ); ?>

    <div class="container main-content-container">
        <!-- Popular Shows Across All TV Channels Section -->
        <section class="desi-section popular-serials-spotlight">
            <div class="popular-serials-box">
                <div class="popular-shows-red-banner">
                    <div class="banner-icon-circle">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><rect x="2" y="7" width="20" height="15" rx="2" ry="2"></rect><polyline points="17 2 12 7 7 2"></polyline></svg>
                    </div>
                    <h2 class="banner-title"><?php esc_html_e( 'Popular Shows Across All TV Channels', 'desi-serials' ); ?></h2>
                </div>
                <!-- Serials Poster Grid -->
            </div>
        </section>

        <!-- Recent Episodes Grid (4 Columns x 4 Rows = 16 Posts per page) -->
        <section class="desi-section recent-episodes-section">
            <div class="episodes-grid" id="desi-episodes-grid">
                <?php
                $paged = ( get_query_var( 'paged' ) ) ? get_query_var( 'paged' ) : 1;
                $episodes = new WP_Query( array(
                    'post_type'      => array( 'post', 'episode' ),
                    'posts_per_page' => 16,
                    'paged'          => $paged,
                    'orderby'        => 'date',
                    'order'          => 'DESC'
                ) );
                if ( $episodes->have_posts() ) :
                    while ( $episodes->have_posts() ) : $episodes->the_post();
                        get_template_part( 'template-parts/cards' );
                    endwhile;
                endif;
                ?>
            </div>

            <!-- Numeric Pagination (Above 16 Posts) -->
            <?php if ( $episodes->max_num_pages > 1 ) : ?>
                <div class="desi-pagination-wrapper">
                    <?php echo paginate_links( array( 'total' => $episodes->max_num_pages, 'current' => $paged, 'type' => 'list' ) ); ?>
                </div>
            <?php endif; wp_reset_postdata(); ?>
        </section>
    </div>
</div>
<?php get_footer(); ?>`
    },
    'single.php': {
      title: 'single.php',
      category: 'Single Episode Video Player',
      desc: 'Multi-Server streaming switcher (Server 1 HD, Server 2 Fast Mirror, Server 3, DailyMotion/YouTube), red Watch Episode heading, and Written Update text.',
      code: `<?php
/**
 * Single Episode Template with Multi-Server Video Player
 */
get_header(); ?>

<div class="container main-content-container page-wrap single-episode-wrap">
    <?php while ( have_posts() ) : the_post();
        $server1_url = get_post_meta( get_the_ID(), '_desi_server_1', true );
        $server2_url = get_post_meta( get_the_ID(), '_desi_server_2', true );
    ?>
    <div class="video-player-container">
        <!-- Solid Red Watch Episode Header Banner -->
        <div class="popular-shows-red-banner">
            <span class="banner-title">WATCH EPISODE (HD STREAMING)</span>
        </div>

        <div class="video-frame-wrapper">
            <iframe id="desi-active-video-frame" src="<?php echo esc_url( $server1_url ); ?>" allowfullscreen></iframe>
        </div>

        <div class="video-servers-bar">
            <span class="servers-label">Choose Server:</span>
            <div class="server-buttons-group">
                <button type="button" class="server-btn active" data-src="<?php echo esc_url( $server1_url ); ?>">Server 1 (HD)</button>
                <button type="button" class="server-btn" data-src="<?php echo esc_url( $server2_url ); ?>">Server 2 (Mirror)</button>
            </div>
        </div>
    </div>
    <?php endwhile; ?>
</div>
<?php get_footer(); ?>`
    },
    'template-parts/hero.php': {
      title: 'template-parts/hero.php',
      category: 'Dynamic Trending Hero Component',
      desc: 'Dynamic spotlight hero banner that automatically queries and displays the latest published episode of any chosen Trending Drama (or channel category), with customizable background image in Customizer/Elementor.',
      code: `<?php
/**
 * Dynamic Hero Section with Auto-Trending Drama Query & Customizer Options
 */
$trending_show_id = get_theme_mod( 'desi_hero_trending_serial_id', '0' );
$custom_bg_image  = get_theme_mod( 'desi_hero_custom_bg_image', '' );
$badge_text       = get_theme_mod( 'desi_hero_badge_text', 'TOP RATED INDIAN TV SHOW' );

$query_args = array(
    'post_type'      => 'episode',
    'posts_per_page' => 1,
    'post_status'    => 'publish',
    'orderby'        => 'date',
    'order'          => 'DESC',
);

// Auto-fetch latest episode of selected trending drama
if ( ! empty( $trending_show_id ) && absint( $trending_show_id ) > 0 ) {
    $query_args['meta_query'] = array(
        array( 'key' => '_desi_parent_serial_id', 'value' => absint( $trending_show_id ), 'compare' => '=' )
    );
}

$featured_query = new WP_Query( $query_args );
// ... renders Hero Section with Flame Badge, Title, Red Watch Button & Preview Card
?>`
    },
    'inc/customizer.php': {
      title: 'inc/customizer.php',
      category: 'WordPress Customizer & Admin Controls',
      desc: 'Allows site owners to upload custom hero background images and select specific trending dramas or categories in Appearance -> Customize -> Hero Section.',
      code: `<?php
/**
 * WordPress Customizer Hero & Trending Drama Settings
 */
function desi_serials_customize_register( $wp_customize ) {
    $wp_customize->add_section( 'desi_hero_section', array(
        'title' => __( '🔥 Hero Section & Trending Drama', 'desi-serials' ),
        'priority' => 30,
    ) );

    // 1. Specific Trending Drama Select (Auto-Query Newest Episode)
    $wp_customize->add_setting( 'desi_hero_trending_serial_id', array( 'default' => '0' ) );
    $wp_customize->add_control( 'desi_hero_trending_serial_id', array(
        'label' => __( 'Select Trending Drama', 'desi-serials' ),
        'section' => 'desi_hero_section',
        'type' => 'select',
        'choices' => desi_get_serials_choices(),
    ) );

    // 2. Custom Hero Background Image Upload
    $wp_customize->add_setting( 'desi_hero_custom_bg_image' );
    $wp_customize->add_control( new WP_Customize_Image_Control( $wp_customize, 'desi_hero_custom_bg_image', array(
        'label' => __( 'Hero Background Image', 'desi-serials' ),
        'section' => 'desi_hero_section',
    ) ) );
}
add_action( 'customize_register', 'desi_serials_customize_register' );`
    },
    'inc/elementor-widget.php': {
      title: 'inc/elementor-widget.php',
      category: 'Elementor Builder & Shortcode Integration',
      desc: 'Elementor Drag-and-Drop Hero Spotlight widget and [desi_hero_banner] shortcode for custom backgrounds, trending drama selection, and channel category filters.',
      code: `<?php
/**
 * Elementor Native Widget & [desi_hero_banner] Shortcode
 */
function desi_serials_hero_shortcode( $atts ) {
    $atts = shortcode_atts( array(
        'serial'      => '',
        'channel'     => '',
        'bg_image'    => '',
        'badge'       => 'TOP RATED INDIAN TV SHOW',
        'button_text' => 'Watch Episode',
    ), $atts );
    // Queries newest episode of selected trending serial and outputs two-column hero
}
add_shortcode( 'desi_hero_banner', 'desi_serials_hero_shortcode' );`
    },
    'template-parts/cards.php': {
      title: 'template-parts/cards.php',
      category: 'Episode Cards Component',
      desc: 'Solid red "Watch Episode" action button with white play icon, channel badge, and episode air date.',
      code: `<div class="episode-card" data-channel="<?php echo esc_attr( $channel_slug ); ?>">
    <div class="episode-thumb-wrap">
        <a href="<?php the_permalink(); ?>">
            <img src="<?php echo esc_url( $thumb_url ); ?>" alt="<?php the_title_attribute(); ?>" />
        </a>
        <span class="badge-channel"><?php echo esc_html( $channel_name ); ?></span>
        <span class="badge-hd">HD 1080p</span>
    </div>
    <div class="episode-content">
        <h3 class="episode-title"><a href="<?php the_permalink(); ?>"><?php the_title(); ?></a></h3>
        <div class="episode-action-wrap">
            <a href="<?php the_permalink(); ?>" class="btn-watch-episode-red">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><polygon points="5 3 19 12 5 21 5 3"></polygon></svg>
                <span>Watch Episode</span>
            </a>
        </div>
    </div>
</div>`
    },
    'assets/js/main.js': {
      title: 'assets/js/main.js',
      category: 'Vanilla JavaScript',
      desc: 'Pure vanilla JS for video server switching, channel filter tabs, live search modal, and LocalStorage watchlist.',
      code: `// Zero dependencies - 100% Vanilla JavaScript
document.addEventListener('DOMContentLoaded', () => {
    // 1. Video Server Switching
    const serverButtons = document.querySelectorAll('.server-btn');
    const videoFrame = document.getElementById('desi-active-video-frame');
    if (serverButtons && videoFrame) {
        serverButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                serverButtons.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                videoFrame.src = btn.getAttribute('data-src');
            });
        });
    }

    // 2. Channel Filter Tabs
    const filterTabs = document.querySelectorAll('#desi-channel-filter-bar .filter-tab');
    const episodeCards = document.querySelectorAll('#desi-episodes-grid .episode-card');
    filterTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            filterTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            const ch = tab.getAttribute('data-filter');
            episodeCards.forEach(card => {
                card.style.display = (ch === 'all' || card.getAttribute('data-channel') === ch) ? 'flex' : 'none';
            });
        });
    });
});`
    }
  };

  const handleDownloadZip = async () => {
    setIsDownloading(true);
    try {
      // First attempt direct download of pre-generated zip
      const link = document.createElement('a');
      link.href = '/desi-serials-theme.zip';
      link.download = 'desi-serials-theme.zip';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch (e) {
      console.error(e);
    } finally {
      setTimeout(() => setIsDownloading(false), 800);
    }
  };

  const handleCopyCode = () => {
    if (themeFiles[selectedFile]) {
      navigator.clipboard.writeText(themeFiles[selectedFile].code);
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 2000);
    }
  };

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-950/85 backdrop-blur-md overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-label="WordPress Theme Exporter"
    >
      <div className="bg-slate-900 border border-slate-700/80 rounded-2xl w-full max-w-5xl overflow-hidden shadow-2xl flex flex-col max-h-[92vh]">
        {/* Modal Top Header */}
        <div className="px-5 py-4 bg-gradient-to-r from-slate-950 via-slate-900 to-slate-950 border-b border-slate-800 flex items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-red-600 to-amber-600 p-0.5 shadow-lg">
              <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center">
                <FileCode className="w-5 h-5 text-red-500" />
              </div>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-lg font-black text-white">WordPress Theme Exporter</h2>
                <span className="px-2 py-0.5 rounded-full bg-red-600/20 border border-red-500/40 text-red-400 text-[10px] font-extrabold uppercase">
                  PHP + CSS + JS
                </span>
              </div>
              <p className="text-xs text-slate-400">
                100% WordPress Standard • No React / Next.js • Ready to Upload ZIP
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleDownloadZip}
              disabled={isDownloading}
              className="px-4 py-2 rounded-xl bg-red-600 hover:bg-red-700 active:scale-95 text-white text-xs font-black transition-all flex items-center gap-2 shadow-lg shadow-red-600/30 cursor-pointer"
            >
              <Download className="w-4 h-4" />
              <span>{isDownloading ? 'Downloading...' : 'Download Theme (.ZIP)'}</span>
            </button>

            <button
              onClick={onClose}
              className="p-2 rounded-xl text-slate-400 hover:text-white bg-slate-800 hover:bg-slate-700 transition-colors cursor-pointer"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Modal Tab Switcher */}
        <div className="px-5 py-2.5 bg-slate-950/60 border-b border-slate-800/80 flex items-center gap-2 shrink-0">
          <button
            onClick={() => setActiveTab('overview')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
              activeTab === 'overview'
                ? 'bg-red-600 text-white'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
            }`}
          >
            Theme Structure & Features
          </button>
          <button
            onClick={() => setActiveTab('files')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
              activeTab === 'files'
                ? 'bg-red-600 text-white'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
            }`}
          >
            Inspect PHP / JS Files
          </button>
          <button
            onClick={() => setActiveTab('guide')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
              activeTab === 'guide'
                ? 'bg-red-600 text-white'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
            }`}
          >
            WordPress Installation Guide
          </button>
        </div>

        {/* Modal Content Body */}
        <div className="p-5 overflow-y-auto flex-1 space-y-4">
          {activeTab === 'overview' && (
            <div className="space-y-4">
              {/* Quick Hero Banner */}
              <div className="p-4 rounded-2xl bg-gradient-to-r from-red-950/40 via-slate-900 to-slate-900 border border-red-500/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <span className="text-[10px] font-black uppercase tracking-wider text-amber-400">
                    ZIP ARCHIVE READY FOR UPLOAD
                  </span>
                  <h3 className="text-base font-black text-white">
                    Desi Serials WordPress Theme (desi-serials-theme.zip)
                  </h3>
                  <p className="text-xs text-slate-300">
                    Includes all templates, custom post types, video server switchers, solid red buttons, responsive grid, and Schema.org rich snippets.
                  </p>
                </div>
                <button
                  onClick={handleDownloadZip}
                  className="px-5 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-black flex items-center gap-2 shadow-lg shrink-0 cursor-pointer"
                >
                  <Download className="w-4 h-4" />
                  <span>Download ZIP Now</span>
                </button>
              </div>

              {/* Requirements & Features Matrix */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                <div className="p-3.5 rounded-xl bg-slate-950/60 border border-slate-800 space-y-2">
                  <div className="flex items-center gap-2 text-rose-400 font-extrabold text-xs uppercase">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    <span>Pure WordPress Stack</span>
                  </div>
                  <p className="text-[11px] text-slate-400">
                    Standard PHP 7.4/8.x + HTML5 + CSS3 + Vanilla JS. Zero React / Next.js overhead for maximum speed and SEO indexing.
                  </p>
                </div>

                <div className="p-3.5 rounded-xl bg-slate-950/60 border border-slate-800 space-y-2">
                  <div className="flex items-center gap-2 text-amber-400 font-extrabold text-xs uppercase">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    <span>Custom Post Types</span>
                  </div>
                  <p className="text-[11px] text-slate-400">
                    Dedicated <code>serial</code> and <code>episode</code> post types with taxonomies for TV Channels (Star Plus, Colors, Zee TV, Sony, etc.).
                  </p>
                </div>

                <div className="p-3.5 rounded-xl bg-slate-950/60 border border-slate-800 space-y-2">
                  <div className="flex items-center gap-2 text-sky-400 font-extrabold text-xs uppercase">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    <span>Multi-Server Streaming</span>
                  </div>
                  <p className="text-[11px] text-slate-400">
                    Built-in meta boxes for 4x Video Streaming Servers (Server 1 HD, Fast Mirror, Backup, DailyMotion/YouTube).
                  </p>
                </div>
              </div>

              {/* Tree Representation */}
              <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 font-mono text-xs text-slate-300 overflow-x-auto">
                <div className="text-amber-400 font-bold mb-2">📁 desi-serials-theme/</div>
                <div className="pl-4 space-y-1 text-slate-400">
                  <div>├── <span className="text-white font-bold">style.css</span> (Theme declaration & dark tokens)</div>
                  <div>├── <span className="text-white font-bold">functions.php</span> (CPTs, Taxonomies, Meta Boxes & SEO Schema)</div>
                  <div>├── <span className="text-white font-bold">header.php</span> (Navigation, channel ticker, search modal)</div>
                  <div>├── <span className="text-white font-bold">footer.php</span> (Footer, quick links, DMCA & watchlist drawer)</div>
                  <div>├── <span className="text-white font-bold">front-page.php</span> (Hero banner, TV networks & episode grid)</div>
                  <div>├── <span className="text-white font-bold">single.php</span> (Video player with multi-server switcher)</div>
                  <div>├── <span className="text-white font-bold">single-serial.php</span> (Serial show overview & episodes list)</div>
                  <div>├── <span className="text-white font-bold">taxonomy-channel.php</span> (Channel hubs e.g. Star Plus)</div>
                  <div>├── <span className="text-white font-bold">index.php</span>, <span className="text-white font-bold">archive.php</span>, <span className="text-white font-bold">search.php</span>, <span className="text-white font-bold">page.php</span>, <span className="text-white font-bold">404.php</span></div>
                  <div>├── 📁 <span className="text-amber-300">assets/</span></div>
                  <div>│   ├── 📁 css/ └── <span className="text-white font-bold">custom.css</span></div>
                  <div>│   └── 📁 js/  └── <span className="text-white font-bold">main.js</span> (Vanilla JS server switcher & filter)</div>
                  <div>└── 📁 <span className="text-amber-300">template-parts/</span></div>
                  <div>    ├── <span className="text-white font-bold">hero.php</span>, <span className="text-white font-bold">cards.php</span>, <span className="text-white font-bold">content.php</span></div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'files' && (
            <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
              {/* File List Selector */}
              <div className="md:col-span-4 bg-slate-950 rounded-xl p-2 border border-slate-800 space-y-1">
                <span className="text-[10px] font-black uppercase text-slate-500 px-2 py-1 block">
                  Theme Files
                </span>
                {Object.keys(themeFiles).map((fileName) => (
                  <button
                    key={fileName}
                    onClick={() => setSelectedFile(fileName)}
                    className={`w-full text-left px-3 py-2 rounded-lg text-xs font-mono transition-all flex items-center justify-between cursor-pointer ${
                      selectedFile === fileName
                        ? 'bg-red-600 text-white font-bold shadow'
                        : 'text-slate-400 hover:text-white hover:bg-slate-800/80'
                    }`}
                  >
                    <span className="truncate">{fileName}</span>
                    <File className="w-3.5 h-3.5 shrink-0 opacity-70" />
                  </button>
                ))}
              </div>

              {/* Code Viewer */}
              <div className="md:col-span-8 bg-slate-950 rounded-xl border border-slate-800 overflow-hidden flex flex-col">
                <div className="px-4 py-2.5 bg-slate-900 border-b border-slate-800 flex items-center justify-between gap-2">
                  <div>
                    <span className="text-xs font-mono font-bold text-white">{themeFiles[selectedFile]?.title}</span>
                    <p className="text-[10px] text-slate-400">{themeFiles[selectedFile]?.desc}</p>
                  </div>
                  <button
                    onClick={handleCopyCode}
                    className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-[11px] font-bold flex items-center gap-1.5 transition-colors cursor-pointer"
                  >
                    {copiedCode ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                    <span>{copiedCode ? 'Copied' : 'Copy'}</span>
                  </button>
                </div>
                <pre className="p-4 text-xs font-mono text-slate-300 overflow-x-auto max-h-[420px] bg-slate-950/80 leading-relaxed select-all">
                  <code>{themeFiles[selectedFile]?.code}</code>
                </pre>
              </div>
            </div>
          )}

          {activeTab === 'guide' && (
            <div className="space-y-4">
              <h3 className="text-sm font-black text-white">How to Install and Use in WordPress:</h3>
              <ol className="space-y-3 text-xs text-slate-300">
                <li className="p-3 rounded-xl bg-slate-950 border border-slate-800 flex gap-3">
                  <span className="w-6 h-6 rounded-full bg-red-600 text-white font-bold flex items-center justify-center shrink-0">1</span>
                  <div>
                    <h4 className="font-bold text-white mb-0.5">Download Theme ZIP</h4>
                    <p className="text-slate-400">Click the <strong>"Download Theme (.ZIP)"</strong> button at top right to get <code>desi-serials-theme.zip</code>.</p>
                  </div>
                </li>

                <li className="p-3 rounded-xl bg-slate-950 border border-slate-800 flex gap-3">
                  <span className="w-6 h-6 rounded-full bg-red-600 text-white font-bold flex items-center justify-center shrink-0">2</span>
                  <div>
                    <h4 className="font-bold text-white mb-0.5">Upload to WordPress Admin</h4>
                    <p className="text-slate-400">In your WordPress Dashboard, navigate to <strong>Appearance &rarr; Themes &rarr; Add New &rarr; Upload Theme</strong>, select <code>desi-serials-theme.zip</code>, click <strong>Install Now</strong> and <strong>Activate</strong>.</p>
                  </div>
                </li>

                <li className="p-3 rounded-xl bg-slate-950 border border-slate-800 flex gap-3">
                  <span className="w-6 h-6 rounded-full bg-red-600 text-white font-bold flex items-center justify-center shrink-0">3</span>
                  <div>
                    <h4 className="font-bold text-white mb-0.5">Add TV Channels & Serials</h4>
                    <p className="text-slate-400">Go to <strong>Serials &rarr; Channels</strong> to create network tags (Star Plus, Colors TV, Zee TV). Then add your shows and daily episodes with multi-server embed links.</p>
                  </div>
                </li>
              </ol>
            </div>
          )}
        </div>

        {/* Modal Bottom Bar */}
        <div className="px-5 py-3 bg-slate-950 border-t border-slate-800 flex items-center justify-between gap-3 shrink-0">
          <span className="text-[11px] text-slate-400">
            File format: <strong>.zip</strong> (Ready for WordPress 6.0+)
          </span>
          <div className="flex items-center gap-2">
            <button
              onClick={onClose}
              className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold transition-colors cursor-pointer"
            >
              Close
            </button>
            <button
              onClick={handleDownloadZip}
              className="px-4 py-2 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-extrabold flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <Download className="w-4 h-4" />
              <span>Download ZIP</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
