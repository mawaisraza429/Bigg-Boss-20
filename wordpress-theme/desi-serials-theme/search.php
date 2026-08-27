<?php
/**
 * Search Results Template
 *
 * @package DesiSerials
 * @version 1.0.0
 */

get_header(); ?>

<div class="container main-content-container page-wrap">
    <header class="page-header-box">
        <h1 class="page-title">
            <?php printf( esc_html__( 'Search Results for: "%s"', 'desi-serials' ), '<span>' . esc_html( get_search_query() ) . '</span>' ); ?>
        </h1>
        <p class="page-subtitle"><?php esc_html_e( 'Find your favorite Indian drama serials, episodes, and written updates.', 'desi-serials' ); ?></p>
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
                    <h2><?php esc_html_e( 'No Matches Found', 'desi-serials' ); ?></h2>
                    <p><?php esc_html_e( 'We couldn\'t find anything matching your search term. Try searching with different keywords like "Anupamaa", "Star Plus", or "Bigg Boss".', 'desi-serials' ); ?></p>
                    
                    <div class="popular-search-tags-box" style="margin-top: 20px;">
                        <p style="color: #94a3b8; font-size: 14px; margin-bottom: 8px;"><?php esc_html_e( 'Popular Shows to Search:', 'desi-serials' ); ?></p>
                        <div class="search-tag-pills">
                            <a href="<?php echo esc_url( home_url( '/?s=Anupamaa' ) ); ?>" class="search-tag">Anupamaa</a>
                            <a href="<?php echo esc_url( home_url( '/?s=Yeh+Rishta' ) ); ?>" class="search-tag">Yeh Rishta</a>
                            <a href="<?php echo esc_url( home_url( '/?s=Bigg+Boss' ) ); ?>" class="search-tag">Bigg Boss</a>
                            <a href="<?php echo esc_url( home_url( '/?s=Kundali+Bhagya' ) ); ?>" class="search-tag">Kundali Bhagya</a>
                        </div>
                    </div>
                </div>
            <?php endif; ?>
        </div>

        <aside class="sidebar-area">
            <?php get_sidebar(); ?>
        </aside>
    </div>
</div>

<?php get_footer(); ?>
