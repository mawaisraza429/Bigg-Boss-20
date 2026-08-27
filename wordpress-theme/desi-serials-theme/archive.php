<?php
/**
 * Archive Template
 *
 * @package DesiSerials
 * @version 1.0.0
 */

get_header(); ?>

<div class="container main-content-container page-wrap">
    <header class="page-header-box">
        <h1 class="page-title"><?php the_archive_title(); ?></h1>
        <div class="page-subtitle"><?php the_archive_description(); ?></div>
    </header>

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
                    <h2><?php esc_html_e( 'No Items Found', 'desi-serials' ); ?></h2>
                    <p><?php esc_html_e( 'No episodes or serials found in this archive.', 'desi-serials' ); ?></p>
                </div>
            <?php endif; ?>
        </div>

        <aside class="sidebar-area">
            <?php get_sidebar(); ?>
        </aside>
    </div>
</div>

<?php get_footer(); ?>
