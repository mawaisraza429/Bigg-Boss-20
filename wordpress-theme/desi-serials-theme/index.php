<?php
/**
 * Main Index Template File
 *
 * @package DesiSerials
 * @version 1.0.0
 */

get_header(); ?>

<div class="container main-content-container page-wrap">
    <div class="desi-layout-grid with-sidebar">
        <div class="primary-content-area">
            <header class="page-header-box">
                <h1 class="page-title">
                    <?php
                    if ( is_home() && ! is_front_page() ) {
                        single_post_title();
                    } elseif ( is_archive() ) {
                        the_archive_title();
                    } else {
                        esc_html_e( 'Latest TV Serials & Drama Episodes', 'desi-serials' );
                    }
                    ?>
                </h1>
                <p class="page-subtitle"><?php esc_html_e( 'Stream high-definition Indian drama episodes, daily updates, and TV news.', 'desi-serials' ); ?></p>
            </header>

            <?php if ( have_posts() ) : ?>
                <div class="episodes-grid">
                    <?php
                    while ( have_posts() ) : the_post();
                        get_template_part( 'template-parts/content', get_post_type() );
                    endwhile;
                    ?>
                </div>

                <!-- Numbered Pagination -->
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
                    <h2><?php esc_html_e( 'No Content Found', 'desi-serials' ); ?></h2>
                    <p><?php esc_html_e( 'Sorry, no posts or episodes match your current view. Try browsing our top channels.', 'desi-serials' ); ?></p>
                    <a href="<?php echo esc_url( home_url( '/' ) ); ?>" class="btn-watch-episode-red" style="display:inline-flex; width:auto; margin-top:15px;">
                        <?php esc_html_e( 'Return to Homepage', 'desi-serials' ); ?>
                    </a>
                </div>
            <?php endif; ?>
        </div>

        <!-- Sidebar -->
        <aside class="sidebar-area">
            <?php get_sidebar(); ?>
        </aside>
    </div>
</div>

<?php get_footer(); ?>
