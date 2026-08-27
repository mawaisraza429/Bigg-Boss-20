<?php
/**
 * The Header for Desi Serials Theme
 * 
 * @package DesiSerials
 * @version 1.0.0
 */
?><!DOCTYPE html>
<html <?php language_attributes(); ?>>
<head>
    <meta charset="<?php bloginfo( 'charset' ); ?>">
    <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=5.0">
    <meta name="theme-color" content="#030712">
    <link rel="profile" href="https://gmpg.org/xfn/11">
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <?php wp_head(); ?>
</head>

<body <?php body_class( 'desi-dark-theme' ); ?>>
<?php wp_body_open(); ?>

<a class="skip-link screen-reader-text" href="#main-content"><?php esc_html_e( 'Skip to content', 'desi-serials' ); ?></a>

<!-- Top Network & Categories Quick Bar -->
<div class="desi-channel-bar">
    <div class="container desi-channel-bar-inner">
        <div class="channel-bar-title">
            <span class="live-pulse"></span>
            <span><?php esc_html_e( 'CATEGORIES & NETWORKS:', 'desi-serials' ); ?></span>
        </div>
        <div class="channel-ticker">
            <a href="<?php echo esc_url( home_url( '/serials' ) ); ?>" class="channel-pill all-channels">✨ All Categories</a>
            <a href="<?php echo esc_url( home_url( '/channel/star-plus' ) ); ?>" class="channel-pill star-plus">Star Plus</a>
            <a href="<?php echo esc_url( home_url( '/channel/colors-tv' ) ); ?>" class="channel-pill colors-tv">Colors TV</a>
            <a href="<?php echo esc_url( home_url( '/channel/zee-tv' ) ); ?>" class="channel-pill zee-tv">Zee TV</a>
            <a href="<?php echo esc_url( home_url( '/channel/sony-tv' ) ); ?>" class="channel-pill sony-tv">Sony TV</a>
            <a href="<?php echo esc_url( home_url( '/channel/sab-tv' ) ); ?>" class="channel-pill sab-tv">SAB TV</a>
            <a href="<?php echo esc_url( home_url( '/channel/star-bharat' ) ); ?>" class="channel-pill star-bharat">Star Bharat</a>
            <a href="<?php echo esc_url( home_url( '/channel/and-tv' ) ); ?>" class="channel-pill and-tv">&amp;TV</a>
            <a href="<?php echo esc_url( home_url( '/channel/ott-web' ) ); ?>" class="channel-pill ott-web">Web &amp; OTT</a>
        </div>
    </div>
</div>

<!-- Main Sticky Header Navigation -->
<header id="site-header" class="site-header">
    <div class="container header-container">
        <!-- Logo Section -->
        <div class="site-branding">
            <?php if ( has_custom_logo() ) : ?>
                <?php the_custom_logo(); ?>
            <?php else : ?>
                <a href="<?php echo esc_url( home_url( '/' ) ); ?>" class="site-logo-link" rel="home">
                    <span class="logo-icon">▶</span>
                    <span class="logo-text">Desi<span class="logo-accent">Serials</span></span>
                    <span class="logo-badge">HD</span>
                </a>
            <?php endif; ?>
        </div>

        <!-- Primary Navigation Menu -->
        <nav id="site-navigation" class="main-navigation" aria-label="<?php esc_attr_e( 'Primary Menu', 'desi-serials' ); ?>">
            <?php
            if ( has_nav_menu( 'primary-menu' ) ) {
                wp_nav_menu( array(
                    'theme_location' => 'primary-menu',
                    'menu_id'        => 'primary-menu',
                    'menu_class'     => 'nav-menu-list',
                    'container'      => false,
                    'fallback_cb'    => false,
                ) );
            } else {
                ?>
                <ul class="nav-menu-list">
                    <li class="menu-item current-menu-item"><a href="<?php echo esc_url( home_url( '/' ) ); ?>"><?php esc_html_e( 'Home', 'desi-serials' ); ?></a></li>
                    <li class="menu-item"><a href="<?php echo esc_url( home_url( '/serials' ) ); ?>"><?php esc_html_e( 'All Serials', 'desi-serials' ); ?></a></li>
                    <li class="menu-item"><a href="<?php echo esc_url( home_url( '/episodes' ) ); ?>"><?php esc_html_e( 'Recent Episodes', 'desi-serials' ); ?></a></li>
                    <li class="menu-item"><a href="<?php echo esc_url( home_url( '/category/written-updates' ) ); ?>"><?php esc_html_e( 'Written Updates', 'desi-serials' ); ?></a></li>
                </ul>
                <?php
            }
            ?>
        </nav>

        <!-- Right Header Action Controls -->
        <div class="header-actions">
            <!-- Search Trigger Button -->
            <button type="button" id="desi-search-btn" class="header-action-btn search-trigger" aria-label="<?php esc_attr_e( 'Search Shows and Episodes', 'desi-serials' ); ?>">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
                <span class="btn-text d-none-mobile"><?php esc_html_e( 'Search...', 'desi-serials' ); ?></span>
            </button>

            <!-- Watchlist / Bookmarks Quick Drawer Trigger -->
            <button type="button" id="desi-watchlist-btn" class="header-action-btn watchlist-trigger" aria-label="<?php esc_attr_e( 'My Watchlist', 'desi-serials' ); ?>">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"></path></svg>
                <span id="watchlist-counter" class="badge-count">0</span>
            </button>

            <!-- Mobile Menu Toggle Button -->
            <button type="button" id="mobile-menu-toggle" class="mobile-toggle" aria-expanded="false" aria-controls="site-navigation" aria-label="<?php esc_attr_e( 'Toggle Navigation', 'desi-serials' ); ?>">
                <span class="bar"></span>
                <span class="bar"></span>
                <span class="bar"></span>
            </button>
        </div>
    </div>
</header>

<!-- Global Live Search Overlay Modal -->
<div id="desi-search-modal" class="search-modal-overlay" aria-hidden="true" role="dialog">
    <div class="search-modal-content">
        <div class="search-modal-header">
            <form role="search" method="get" class="search-modal-form" action="<?php echo esc_url( home_url( '/' ) ); ?>">
                <svg class="search-input-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
                <input type="search" id="desi-live-search-input" name="s" placeholder="<?php esc_attr_e( 'Type serial name, channel, or episode date...', 'desi-serials' ); ?>" autocomplete="off" />
                <button type="button" id="close-search-modal" class="close-btn" aria-label="<?php esc_attr_e( 'Close Search', 'desi-serials' ); ?>">&times;</button>
            </form>
        </div>
        <div id="desi-search-results" class="search-results-list">
            <div class="search-hints">
                <p><?php esc_html_e( 'Trending Searches:', 'desi-serials' ); ?></p>
                <div class="search-tag-pills">
                    <span class="search-tag" data-query="Anupamaa">Anupamaa</span>
                    <span class="search-tag" data-query="Yeh Rishta">Yeh Rishta Kya Kehlata Hai</span>
                    <span class="search-tag" data-query="Bigg Boss">Bigg Boss 19</span>
                    <span class="search-tag" data-query="Kundali Bhagya">Kundali Bhagya</span>
                    <span class="search-tag" data-query="Taarak Mehta">Taarak Mehta</span>
                </div>
            </div>
        </div>
    </div>
</div>

<main id="main-content" class="site-main">
