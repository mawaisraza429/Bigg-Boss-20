<?php
/**
 * Template part for displaying the Featured Hero Banner on the homepage
 * Supports dynamic auto-fetching for specific Trending Dramas, custom background images,
 * and category customization via WordPress Customizer or Elementor.
 *
 * @package DesiSerials
 * @version 1.1.0
 */

// 1. Fetch Customizer Settings
$hero_mode         = get_theme_mod( 'desi_hero_mode', 'trending_serial' );
$category_id       = get_theme_mod( 'desi_hero_trending_serial_id', '0' );
$category_slug     = get_theme_mod( 'desi_hero_channel_slug', '' );
$custom_bg_image   = get_theme_mod( 'desi_hero_custom_bg_image', '' );
$badge_text        = get_theme_mod( 'desi_hero_badge_text', 'TOP RATED INDIAN TV SHOW' );
$quality_text      = get_theme_mod( 'desi_hero_quality_text', '1080p Full HD' );
$button_text       = get_theme_mod( 'desi_hero_button_text', 'Watch Episode' );
$show_preview_card = get_theme_mod( 'desi_hero_show_preview_card', '1' );

// 2. Build Query Arguments to automatically fetch latest post (episode)
$query_args = array(
    'post_type'      => 'post',
    'posts_per_page' => 1,
    'post_status'    => 'publish',
    'orderby'        => 'date',
    'order'          => 'DESC',
);

// If specific category is selected, auto-fetch its newest published episode
if ( ! empty( $category_id ) && absint( $category_id ) > 0 ) {
    $query_args['cat'] = absint( $category_id );
} elseif ( ! empty( $category_slug ) ) {
    $query_args['category_name'] = sanitize_text_field( $category_slug );
}

$featured_query = new WP_Query( $query_args );

// Fallback defaults
$feat_title       = 'Bigg Boss 20 Live 10th August 2026 Video Episode 23';
$feat_link        = home_url( '/' );
$feat_serial_name = 'BIGG BOSS SEASON 20';
$feat_duration    = '45:30';
$feat_image       = ! empty( $custom_bg_image ) ? $custom_bg_image : 'https://images.unsplash.com/photo-1578632767115-351597cf2477?q=80&w=1600&auto=format&fit=crop';
$feat_thumb       = $feat_image;

if ( $featured_query->have_posts() ) {
    while ( $featured_query->have_posts() ) {
        $featured_query->the_post();
        $feat_title = get_the_title();
        $feat_link  = get_permalink();

        $categories = get_the_category( get_the_ID() );
        if ( ! empty( $categories ) ) {
            $feat_serial_name = strtoupper( $categories[0]->name );
        }

        $duration_meta = get_post_meta( get_the_ID(), '_desi_duration', true );
        if ( $duration_meta ) {
            $feat_duration = $duration_meta;
        }

        $thumb = get_the_post_thumbnail_url( get_the_ID(), 'hero-banner' );
        if ( $thumb ) {
            $feat_thumb = $thumb;
            // Use post featured image if no manual custom background was uploaded in Customizer
            if ( empty( $custom_bg_image ) ) {
                $feat_image = $thumb;
            }
        }
    }
    wp_reset_postdata();
}
?>

<section class="desi-hero-banner-section">
    <!-- Customizable Background Image with Vignette Overlay -->
    <div class="desi-hero-backdrop" style="background-image: url('<?php echo esc_url( $feat_image ); ?>');"></div>
    <div class="desi-hero-gradient-overlay"></div>

    <div class="container desi-hero-container">
        <div class="desi-hero-grid-layout">
            <!-- Left Side: Trending Drama Badge, Title, Quality & Solid Red Watch Button -->
            <div class="desi-hero-left">
                <!-- Flame Pill Badge -->
                <div class="hero-flame-pill-badge">
                    <svg class="flame-icon" width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 3z"/></svg>
                    <span><?php echo esc_html( $badge_text ); ?></span>
                </div>

                <!-- Big Episode Title -->
                <h1 class="desi-hero-title"><?php echo esc_html( $feat_title ); ?></h1>

                <!-- Quality Label -->
                <div class="desi-hero-quality"><?php echo esc_html( $quality_text ); ?></div>

                <!-- Solid Red Watch Episode Pill Button -->
                <div class="hero-actions-row">
                    <a href="<?php echo esc_url( $feat_link ); ?>" class="btn-watch-episode-red btn-hero-pill">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><polygon points="5 3 19 12 5 21 5 3"></polygon></svg>
                        <span><?php echo esc_html( $button_text ); ?></span>
                    </a>
                </div>
            </div>

            <!-- Right Side: Floating Video Preview Card with Play Button & Timestamp -->
            <?php if ( $show_preview_card ) : ?>
            <div class="desi-hero-right">
                <a href="<?php echo esc_url( $feat_link ); ?>" class="hero-preview-card-box" title="<?php echo esc_attr( $feat_title ); ?>">
                    <div class="hero-preview-thumb-wrap">
                        <img src="<?php echo esc_url( $feat_thumb ); ?>" alt="<?php echo esc_attr( $feat_title ); ?>" class="hero-preview-img" />
                        <div class="hero-preview-overlay">
                            <div class="hero-preview-play-btn">
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><polygon points="5 3 19 12 5 21 5 3"></polygon></svg>
                            </div>
                            <div class="hero-preview-title-tag"><?php echo esc_html( $feat_serial_name ); ?></div>
                            <span class="hero-preview-duration"><?php echo esc_html( $feat_duration ); ?></span>
                        </div>
                    </div>
                </a>
            </div>
            <?php endif; ?>
        </div>
    </div>
</section>
