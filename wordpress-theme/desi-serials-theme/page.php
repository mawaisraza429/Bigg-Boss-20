<?php
/**
 * Standard Page Template
 *
 * @package DesiSerials
 * @version 1.0.0
 */

get_header(); ?>

<div class="container main-content-container page-wrap">
    <div class="desi-layout-grid with-sidebar">
        <div class="primary-content-area">
            <?php while ( have_posts() ) : the_post(); ?>
                <article id="post-<?php the_ID(); ?>" <?php post_class( 'single-page-card' ); ?>>
                    <header class="page-header-box">
                        <h1 class="page-title"><?php the_title(); ?></h1>
                    </header>

                    <div class="page-entry-content">
                        <?php the_content(); ?>
                    </div>
                </article>
            <?php endwhile; ?>
        </div>

        <aside class="sidebar-area">
            <?php get_sidebar(); ?>
        </aside>
    </div>
</div>

<?php get_footer(); ?>
