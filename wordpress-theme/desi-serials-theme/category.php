<?php
/**
 * Category Archive Template (Channels & Shows)
 *
 * @package DesiSerials
 * @version 1.1.0
 */

get_header(); 
$current_cat = get_queried_object();
$cat_name = $current_cat->name;
$cat_slug = $current_cat->slug;
?>

<div class="container main-content-container page-wrap">
    <!-- Channel / Show Header Banner -->
    <div class="channel-hub-header channel-bg-<?php echo esc_attr( $cat_slug ); ?>">
        <div class="channel-hub-content">
            <span class="hub-tag"><?php esc_html_e( 'DESI SERIALS HUB', 'desi-serials' ); ?></span>
            <h1 class="hub-title"><?php echo esc_html( $cat_name ); ?> <?php esc_html_e( 'Episodes & Serials', 'desi-serials' ); ?></h1>
            <p class="hub-desc"><?php printf( esc_html__( 'Watch all daily drama serials, reality TV shows, and full episodes from %s in high definition 1080p.', 'desi-serials' ), esc_html( $cat_name ) ); ?></p>
        </div>
    </div>

    <!-- Red Banner -->
    <div class="popular-shows-red-banner" style="margin: 25px 0 20px;">
        <div class="banner-icon-circle">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><polygon points="5 3 19 12 5 21 5 3"></polygon></svg>
        </div>
        <h2 class="banner-title"><?php printf( esc_html__( 'Latest %s Episodes', 'desi-serials' ), esc_html( $cat_name ) ); ?></h2>
    </div>

    <div class="desi-layout-grid with-sidebar">
        <div class="primary-content-area">
            <?php if ( have_posts() ) : ?>
                <div class="episodes-grid">
                    <?php
                    while ( have_posts() ) : the_post();
                        get_template_part( 'template-parts/cards' );
                    endwhile;
                    ?>
                </div>

                <div class="desi-pagination">
                    <?php
                    the_posts_pagination( array(
                        'prev_text' => '&larr; ' . __( 'Previous', 'desi-serials' ),
                        'next_text' => __( 'Next', 'desi-serials' ) . ' &rarr;',
                    ) );
                    ?>
                </div>
            <?php else : ?>
                <div class="no-results-box">
                    <h2><?php esc_html_e( 'No Episodes Available Yet', 'desi-serials' ); ?></h2>
                    <p><?php esc_html_e( 'Episodes for this category will appear here as soon as you add posts in WordPress admin.', 'desi-serials' ); ?></p>
                </div>
            <?php endif; ?>
        </div>

        <aside class="sidebar-area">
            <?php get_sidebar(); ?>
        </aside>
    </div>
</div>

<?php get_footer(); ?>
